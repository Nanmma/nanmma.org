// app/api/ramadan-podcasts/route.js
import { NextResponse } from 'next/server';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { mkdir, writeFile, readFile, access } from 'fs/promises';

// Cache settings
const CACHE_FILE = path.join(process.cwd(), 'cache', 'podcasts.json');
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

// Make sure cache directory exists
const ensureCacheDirectory = async () => {
    const cacheDir = path.join(process.cwd(), 'cache');
    try {
        await access(cacheDir);
    } catch (error) {
        await mkdir(cacheDir, { recursive: true });
    }
};

// Read from cache if available and not expired
const getFromCache = async () => {
    try {
        await access(CACHE_FILE);
        const cacheData = JSON.parse(await readFile(CACHE_FILE, 'utf8'));
        const now = Date.now();

        // Check if cache is still valid
        if (now - cacheData.timestamp < CACHE_DURATION) {
            return cacheData.data;
        }
    } catch (error) {
        console.error('Error reading cache:', error);
    }

    return null;
};

// Write data to cache
const writeToCache = async (data) => {
    try {
        await ensureCacheDirectory();
        await writeFile(
            CACHE_FILE,
            JSON.stringify({
                data,
                timestamp: Date.now()
            })
        );
    } catch (error) {
        console.error('Error writing to cache:', error);
    }
};

// GET handler for the API route
export async function GET(request) {
    // Check for force refresh parameter from URL
    const { searchParams } = new URL(request.url);
    const forceRefresh = searchParams.get('refresh') === 'true';

    // Try to get from cache first unless force refresh is requested
    if (!forceRefresh) {
        const cachedData = await getFromCache();
        if (cachedData) {
            return NextResponse.json({ ...cachedData, fromCache: true });
        }
    }

    try {
        // Get credentials from environment variables
        const clientId = process.env.SPOTIFY_CLIENT_ID;
        const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

        if (!clientId || !clientSecret) {
            return NextResponse.json(
                { error: 'Spotify credentials not configured' },
                { status: 500 }
            );
        }

        // Step 1: Get an access token using client credentials flow
        const tokenResponse = await axios({
            method: 'post',
            url: 'https://accounts.spotify.com/api/token',
            params: {
                grant_type: 'client_credentials'
            },
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`
            }
        });

        const accessToken = tokenResponse.data.access_token;

        // Step 2: Get show details
        const showId = '6T9xMV0JIbi4h6haoVNeR0'; // Extracted from your provided URL

        const showResponse = await axios({
            method: 'get',
            url: `https://api.spotify.com/v1/shows/${showId}?market=US`,
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        // Step 3: Get episodes (limit=50 to get all episodes if possible)
        const episodesResponse = await axios({
            method: 'get',
            url: `https://api.spotify.com/v1/shows/${showId}/episodes?market=US&limit=50`,
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        // Helper function to format duration from milliseconds to MM:SS
        const formatDuration = (ms) => {
            const minutes = Math.floor(ms / 60000);
            const seconds = Math.floor((ms % 60000) / 1000);
            return `${minutes}:${seconds.toString().padStart(2, '0')}`;
        };

        // Step 4: Extract and process the episode data
        const episodes = episodesResponse.data.items.map(episode => {
            // Try to determine which Ramadan day this episode is for

            // Method 1: Check for "Day X" pattern in title
            let dayMatch = episode.name.match(/Day\s*(\d+)/i);

            // Method 2: If not found in title, check description
            if (!dayMatch) {
                dayMatch = episode.description.match(/Day\s*(\d+)/i);
            }

            // Method 3: Look for episode number hints
            let day = null;

            if (dayMatch && dayMatch[1]) {
                day = parseInt(dayMatch[1]);
            } else if (episode.name.toLowerCase().includes('introduction') ||
                episode.description.toLowerCase().includes('introduction to ramadan')) {
                day = 0;
            } else {
                // If we can't determine the day, use the index in the list
                // This assumes episodes are published in order of days
                const episodeIndex = episodesResponse.data.items.findIndex(ep => ep.id === episode.id);
                if (episodeIndex !== -1) {
                    day = episodeIndex;
                }
            }

            return {
                id: episode.id,
                day: day,
                title: episode.name,
                description: episode.description,
                url: episode.external_urls.spotify,
                image: episode.images.length > 0 ? episode.images[0].url : showResponse.data.images[0]?.url,
                releaseDate: episode.release_date,
                duration: formatDuration(episode.duration_ms),
                durationMs: episode.duration_ms,
                explicit: episode.explicit,
                // Include show image as fallback if episode has no image
                showImage: showResponse.data.images[0]?.url
            };
        });

        // Step 5: Filter to only episodes with determined day numbers
        // and sort by day number (0, 1, 2, etc.)
        const ramadanEpisodes = episodes
            .filter(ep => ep.day !== null)
            .sort((a, b) => a.day - b.day);

        // Prepare response data
        const responseData = {
            episodes: ramadanEpisodes,
            showDetails: {
                name: showResponse.data.name,
                description: showResponse.data.description,
                publisher: showResponse.data.publisher,
                image: showResponse.data.images[0]?.url,
                url: showResponse.data.external_urls.spotify,
                totalEpisodes: showResponse.data.total_episodes
            },
            lastUpdated: new Date().toISOString()
        };

        // Write to cache for future requests
        await writeToCache(responseData);

        // Step 6: Return the processed data
        return NextResponse.json(responseData);
    } catch (error) {
        console.error('Error fetching Spotify data:', error.response?.data || error.message);

        // If there's an error but we have cached data, use that as a fallback
        const cachedData = await getFromCache();
        if (cachedData) {
            return NextResponse.json({
                ...cachedData,
                fromCache: true,
                cacheUsedDueToError: true
            });
        }

        // Return error response
        return NextResponse.json(
            {
                error: 'Error fetching podcast data',
                details: error.message
            },
            { status: 500 }
        );
    }
}