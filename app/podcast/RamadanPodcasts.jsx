"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import Link from 'next/link';

const RamadanPodcasts = () => {
    const [podcasts, setPodcasts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showDetails, setShowDetails] = useState(null);
    const [activeIndex, setActiveIndex] = useState(null);

    // Fetch podcasts from API
    const fetchPodcasts = async (forceRefresh = false) => {
        try {
            setLoading(true);
            setError(null);

            // Add refresh parameter to force a cache refresh if needed
            const url = forceRefresh
                ? '/api/ramadan-podcasts?refresh=true'
                : '/api/ramadan-podcasts';

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();

            // Update state with fetched data
            if (data.episodes) {
                // Episodes are already sorted in the API, but we'll assign episode numbers here
                const totalEpisodes = data.episodes.length;
                const episodesWithNumbers = data.episodes.map((episode, index) => {
                    // Ensure displayNumber is stored as a number
                    const displayNum = totalEpisodes - index; // Newest episode gets highest number
                    return {
                        ...episode,
                        displayNumber: displayNum
                    };
                });

                console.log('Episodes with display numbers:',
                    episodesWithNumbers.map(ep => ({
                        id: ep.id,
                        title: ep.title,
                        displayNumber: ep.displayNumber
                    }))
                );

                setPodcasts(episodesWithNumbers);
            }

            if (data.showDetails) {
                setShowDetails(data.showDetails);
            }

            setLoading(false);
        } catch (err) {
            console.error("Error fetching podcasts:", err);
            setError("Failed to load podcasts. Please try again later.");
            setLoading(false);
        }
    };

    // Initial fetch on component mount
    useEffect(() => {
        fetchPodcasts();

        // Set up interval to periodically check for new episodes (every 30 minutes)
        const intervalId = setInterval(() => {
            // Use forceRefresh every 2 hours
            const shouldForceRefresh = new Date().getHours() % 2 === 0;
            fetchPodcasts(shouldForceRefresh);
        }, 30 * 60 * 1000);

        return () => clearInterval(intervalId);
    }, []);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 100
            }
        }
    };

    // Share functionality
    const sharePodcast = (podcast) => {
        if (navigator.share) {
            navigator.share({
                title: podcast.title,
                text: `Listen to ${podcast.title} - Episode ${podcast.displayNumber}`,
                url: podcast.url
            })
                .catch(err => console.error('Error sharing:', err));
        } else {
            // Fallback for browsers that don't support Web Share API
            setActiveIndex(podcasts.findIndex(p => p.id === podcast.id));
        }
    };

    // Copy link to clipboard
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
            .then(() => {
                alert('Link copied to clipboard!');
                setActiveIndex(null);
            })
            .catch(err => console.error('Error copying text:', err));
    };

    return (
        <>
            <Navbar />
            <div className="w-full bg-gray-50 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-amigoBold text-5xl text-gray-800 mb-4">
                            <span className="text-primary">Ramadan Reflections</span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Join us for daily spiritual insights throughout the holy month
                        </p>
                    </motion.div>

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                            <span className="ml-3 text-gray-600">Loading podcasts...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center p-8 bg-red-50 rounded-lg">
                            <p className="text-red-600">{error}</p>
                            <button
                                onClick={() => fetchPodcasts(true)}
                                className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : (
                        <>
                            {podcasts.length === 0 ? (
                                <div className="text-center p-12">
                                    <p className="text-gray-500">No episodes available yet. Check back soon!</p>
                                </div>
                            ) : (
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="space-y-8"
                                >
                                    {podcasts.map((podcast, index) => (
                                        <motion.div
                                            key={podcast.id || index}
                                            id={`ep${podcast.displayNumber}`} // Added ID attribute with format #ep1, #ep2, etc.
                                            variants={cardVariants}
                                            whileHover={{
                                                scale: 1.02,
                                                transition: { duration: 0.2 }
                                            }}
                                            className="relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-100"
                                        >
                                            <div className="flex flex-col md:flex-row">
                                                <div className="md:w-1/3 relative">
                                                    <Link href={`/podcast/episode/${podcast.displayNumber}`}>
                                                        <motion.div
                                                            className="absolute inset-0 bg-primary opacity-20 z-10"
                                                            whileHover={{ opacity: 0 }}
                                                            transition={{ duration: 0.3 }}
                                                        />
                                                        <img
                                                            src={podcast.image || '/api/placeholder/800/800'}
                                                            alt={podcast.title}
                                                            className="w-full h-64 md:h-full object-cover"
                                                        />
                                                        <div className="absolute top-4 left-4 z-20">
                                                            <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-amigoBold text-xl shadow-lg">
                                                                {podcast.displayNumber}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                </div>

                                                <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
                                                    <div>
                                                        <Link href={`/podcast/episode/${podcast.displayNumber}`} className="block">
                                                            <motion.h3
                                                                className="font-amigoBold text-2xl text-gray-800 mb-3 hover:text-primary transition-colors"
                                                                initial={{ opacity: 0.7 }}
                                                                whileHover={{ opacity: 1 }}
                                                            >
                                                                {podcast.title}
                                                            </motion.h3>
                                                        </Link>
                                                        <p className="text-gray-600 mb-4 text-sm md:text-base">
                                                            {podcast.description || "Gain spiritual insights and practical wisdom as we journey through Ramadan together."}
                                                        </p>

                                                        <div className="flex items-center text-gray-500 text-sm">
                                                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                            </svg>
                                                            <span>{podcast.duration || "00:00"}</span>

                                                            {podcast.releaseDate && (
                                                                <>
                                                                    <span className="mx-2">•</span>
                                                                    <span>{new Date(podcast.releaseDate).toLocaleDateString()}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mt-6 md:mt-4 flex items-center space-x-4">
                                                        <Link
                                                            href={`/podcast/episode/${podcast.displayNumber}`}
                                                            className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg bg-primary text-white hover:bg-opacity-90 transition-colors duration-200 shadow-md text-base font-medium"
                                                        >
                                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            View Episode
                                                        </Link>

                                                        <a
                                                            href={podcast.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 shadow-md text-base font-medium"
                                                        >
                                                            <svg className="w-5 h-5 mr-2 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                                                                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                                            </svg>
                                                            Spotify
                                                        </a>

                                                        <button
                                                            onClick={() => sharePodcast(podcast)}
                                                            className="inline-flex items-center justify-center p-3 rounded-full border border-gray-300 text-gray-600 hover:text-gray-800 hover:border-gray-500 transition-colors duration-200"
                                                            aria-label="Share"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {podcasts.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.8, duration: 0.5 }}
                                            className="flex justify-center mt-8"
                                        >
                                            <div className="inline-flex bg-gray-100 p-1 rounded-xl shadow-sm">
                                                <span className="px-4 py-2 text-primary text-sm font-medium">
                                                    New episodes coming soon...
                                                </span>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}

                            {/* Refresh button */}
                            <div className="mt-12 text-center">
                                <button
                                    onClick={() => fetchPodcasts(true)}
                                    className="inline-flex items-center text-primary hover:text-primary-dark"
                                >
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    Refresh episodes
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <FooterNew />

            {/* Share Modal */}
            {activeIndex !== null && podcasts[activeIndex] && (
                <motion.div
                    className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setActiveIndex(null)}
                >
                    <motion.div
                        className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-amigoBold text-xl text-gray-800">Share this episode</h3>
                            <button
                                onClick={() => setActiveIndex(null)}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex flex-col space-y-4 mt-2">
                            <button
                                onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(podcasts[activeIndex].url)}`, '_blank')}
                                className="inline-flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Share on Facebook
                            </button>

                            <button
                                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to ${podcasts[activeIndex].title} - Episode ${podcasts[activeIndex].displayNumber}`)}&url=${encodeURIComponent(podcasts[activeIndex].url)}`, '_blank')}
                                className="inline-flex items-center justify-center px-4 py-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors"
                            >
                                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                                Share on Twitter
                            </button>

                            <button
                                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Listening to ${podcasts[activeIndex].title} - Episode ${podcasts[activeIndex].displayNumber} ${podcasts[activeIndex].url}`)}`, '_blank')}
                                className="inline-flex items-center justify-center px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                            >
                                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411" />
                                </svg>
                                Share on WhatsApp
                            </button>

                            <button
                                onClick={() => copyToClipboard(podcasts[activeIndex].url)}
                                className="inline-flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy Link
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </>
    );
};

export default RamadanPodcasts;