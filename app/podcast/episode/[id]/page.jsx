"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import Link from 'next/link';

const PodcastEpisode = () => {
    const { id } = useParams();
    const router = useRouter();
    const [episode, setEpisode] = useState(null);
    const [relatedEpisodes, setRelatedEpisodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEpisode = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch all episodes first
                const response = await fetch('/api/ramadan-podcasts');
                if (!response.ok) {
                    throw new Error(`API error: ${response.status}`);
                }

                const data = await response.json();

                // Convert the id parameter to a number
                const episodeNumber = parseInt(id, 10);

                if (isNaN(episodeNumber)) {
                    throw new Error('Invalid episode number');
                }

                console.log('Looking for episode number:', episodeNumber);
                console.log('Available episodes:', data.episodes.map(ep =>
                    ({ id: ep.id, displayNumber: ep.displayNumber })));

                // Process episodes to ensure displayNumber is set
                const totalEpisodes = data.episodes.length;
                const processedEpisodes = data.episodes.map((episode, index) => ({
                    ...episode,
                    displayNumber: episode.displayNumber || (totalEpisodes - index)
                }));

                // Find the specific episode by display number
                const targetEpisode = processedEpisodes.find(ep =>
                    ep.displayNumber === episodeNumber ||
                    ep.displayNumber === Number(episodeNumber)
                );

                if (!targetEpisode) {
                    console.error('Episode not found for number:', episodeNumber);
                    throw new Error(`Episode ${episodeNumber} not found`);
                }

                console.log('Found episode:', targetEpisode.title);

                // Get related episodes (all except current)
                const related = processedEpisodes
                    .filter(ep => ep.displayNumber !== episodeNumber)
                    .slice(0, 3); // Only take up to 3 related episodes

                setEpisode(targetEpisode);
                setRelatedEpisodes(related);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching episode:", err);
                setError(err.message || "Failed to load episode. Please try again later.");
                setLoading(false);
            }
        };

        if (id) {
            fetchEpisode();
        }
    }, [id]);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: episode.title,
                text: `Listen to ${episode.title}`,
                url: window.location.href
            })
                .catch(err => console.error('Error sharing:', err));
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href)
                .then(() => alert('Link copied to clipboard!'))
                .catch(err => console.error('Error copying text:', err));
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="w-full bg-gray-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center p-12">
                        <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading episode...</p>
                    </div>
                </div>
                <FooterNew />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <div className="w-full bg-gray-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center p-12">
                        <div className="bg-red-50 p-6 rounded-lg">
                            <h2 className="text-red-600 text-xl mb-2">Error</h2>
                            <p className="text-gray-700 mb-4">{error}</p>
                            <div className="flex space-x-4 justify-center">
                                <button
                                    onClick={() => window.location.reload()}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                >
                                    Retry
                                </button>
                                <button
                                    onClick={() => router.push('/podcast')}
                                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all"
                                >
                                    Return to Podcasts
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <FooterNew />
            </>
        );
    }

    if (!episode) return null;

    return (
        <>
            <Navbar />
            <div className="w-full bg-gray-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Breadcrumb */}
                    <nav className="flex mb-8 text-sm text-gray-500">
                        <Link href="/" className="hover:text-primary">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/podcast" className="hover:text-primary">Ramadan Podcasts</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-700">Episode {episode.displayNumber || ''}</span>
                    </nav>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
                    >
                        {/* Episode Header/Hero */}
                        <div className="relative h-64 sm:h-80 md:h-96 bg-gray-100">
                            <img
                                src={episode.image || '/api/placeholder/1200/600'}
                                alt={episode.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                                <div className="p-6 md:p-8 w-full">
                                    <div className="flex items-center space-x-2 mb-3">
                                        <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-bold text-sm">
                                            {episode.displayNumber || '#'}
                                        </span>
                                        <span className="text-white/80 text-sm">
                                            {episode.releaseDate ? new Date(episode.releaseDate).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            }) : 'Ramadan Series'}
                                        </span>
                                    </div>
                                    <h1 className="font-amigoBold text-3xl md:text-4xl text-white mb-2">
                                        {episode.title}
                                    </h1>
                                    <div className="flex items-center text-white/90 text-sm">
                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                        </svg>
                                        <span>{episode.duration || "00:00"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Episode Content */}
                        <div className="p-6 md:p-8">
                            <div className="prose prose-lg max-w-none">
                                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                                    {episode.description || "Gain spiritual insights and practical wisdom as we journey through Ramadan together."}
                                </p>

                                {episode.transcription && (
                                    <div className="mt-8">
                                        <h3 className="font-amigoBold text-xl text-gray-800 mb-4">Episode Transcription</h3>
                                        <div className="bg-gray-50 rounded-lg p-5 text-gray-600">
                                            {episode.transcription}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4 mt-8">
                                <a
                                    href={episode.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg bg-primary text-white hover:bg-opacity-90 transition-colors duration-200 shadow-md text-base font-medium"
                                >
                                    <svg className="w-5 h-5 mr-2 text-white" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                    </svg>
                                    Listen on Spotify
                                </a>

                                <button
                                    onClick={handleShare}
                                    className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 shadow-md text-base font-medium"
                                >
                                    <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                    </svg>
                                    Share Episode
                                </button>

                                <Link
                                    href="/podcast"
                                    className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 shadow-md text-base font-medium"
                                >
                                    <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                                    </svg>
                                    All Episodes
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Related Episodes */}
                    {relatedEpisodes.length > 0 && (
                        <div className="mt-12">
                            <h2 className="font-amigoBold text-2xl text-gray-800 mb-6">More Episodes</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {relatedEpisodes.map((related) => (
                                    <Link
                                        key={related.id}
                                        href={`/podcast/episode/${related.displayNumber}`}
                                        className="block"
                                    >
                                        <motion.div
                                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                        >
                                            <div className="relative h-40 bg-gray-100">
                                                <img
                                                    src={related.image || '/api/placeholder/600/400'}
                                                    alt={related.title}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute top-3 left-3">
                                                    <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-primary text-white font-bold text-xs">
                                                        {related.displayNumber || '#'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <h3 className="font-amigoBold text-lg text-gray-800 mb-1 line-clamp-1">
                                                    {related.title}
                                                </h3>
                                                <p className="text-gray-500 text-sm line-clamp-2">
                                                    {related.description || "Gain spiritual insights as we journey through Ramadan."}
                                                </p>
                                                <div className="flex items-center mt-3 text-xs text-gray-500">
                                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>{related.duration || "00:00"}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <FooterNew />
        </>
    );
};

export default PodcastEpisode;