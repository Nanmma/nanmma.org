// pages/index.js
"use client"

import Head from 'next/head';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { getUpcomingEvents, getPastEvents } from '@/data/events';
import Link from 'next/link';
import { useState } from 'react';

export default function EventsPage() {
    // Get events from the shared data source
    const upcomingEvents = getUpcomingEvents();
    const pastEvents = getPastEvents();

    // State to toggle between upcoming and past events on mobile
    const [activeTab, setActiveTab] = useState('upcoming');

    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    // Format date function
    const formatDate = (dateString) => {
        const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', options);
    };

    // Get time from date
    const getTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    // Check if time is specified (not just a date)
    const hasTime = (dateString) => {
        return dateString.includes('T') || dateString.includes(':');
    };

    // Check if event is virtual
    const isVirtualEvent = (location) => {
        const virtualKeywords = ['virtual', 'online', 'zoom', 'webinar'];
        return virtualKeywords.some(keyword => location.toLowerCase().includes(keyword));
    };

    // Event card renderer
    const renderEventCard = (event, index, isPast = false) => (
        <motion.div
            key={event.id}
            className={`mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-l-4 ${isPast ? 'border-gray-400' : 'border-primary'} ${index === 0 && !isPast ? 'relative' : ''}`}
            variants={fadeInUp}
        >
            {index === 0 && !isPast && (
                <div className="absolute top-4 right-4 bg-primary text-white text-xs px-3 py-1 rounded-full font-medium z-10">
                    LATEST EVENT
                </div>
            )}
            <div className="md:flex md:flex-row">
                <div className="md:w-1/2 relative h-64 md:h-auto">
                    <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-contain"
                    />
                    {isPast && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="bg-gray-800/80 text-white px-4 py-2 rounded-full font-medium transform -rotate-12 text-lg">Past Event</span>
                        </div>
                    )}
                </div>
                <div className="md:w-1/2 p-8 md:p-10">
                    <div className="flex items-center mb-6">
                        <motion.div
                            className={`h-10 w-2 ${isPast ? 'bg-gray-400' : 'bg-primary'} mr-4`}
                            initial={{ height: 0 }}
                            whileInView={{ height: 40 }}
                            viewport={{ once: true }}
                        />
                        <h2 className={`${isPast ? 'text-gray-700' : 'text-primary'} font-amigoBold text-3xl`}>{event.title}</h2>
                    </div>

                    <p className="text-gray-700 mb-6">{event.description}</p>

                    <div className="space-y-4 mb-8">
                        {!event.dateTBA && (
                            <div className="flex items-start">
                                <div className={`${isPast ? 'bg-gray-200' : 'bg-primary/10'} p-2 rounded-full mt-1 mr-4`}>
                                    <svg className={`h-4 w-4 ${isPast ? 'text-gray-500' : 'text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium">{formatDate(event.date)}</p>
                                    {hasTime(event.date) && <p className="text-gray-600 text-sm">{getTime(event.date)}</p>}
                                </div>
                            </div>
                        )}

                        <div className="flex items-start">
                            <div className={`${isPast ? 'bg-gray-200' : 'bg-primary/10'} p-2 rounded-full mt-1 mr-4`}>
                                <svg className={`h-4 w-4 ${isPast ? 'text-gray-500' : 'text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {isVirtualEvent(event.location) ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    ) : (
                                        <>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </>
                                    )}
                                </svg>
                            </div>
                            <div>
                                <p className="font-medium">{event.location}</p>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link
                            href={`/events/${event.id}`}
                            className={`block text-center py-3 px-6 ${isPast
                                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                : 'bg-gradient-to-r from-primary to-primary text-white'} 
                                font-medium rounded-lg shadow-lg transition`}
                        >
                            {isPast ? 'View Details' : 'Register Now'}
                        </Link>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <style jsx global>{`
                /* Basic image styles - no filters */
                .conventionImage, .kidsImage, .ramadanGiftImage, .zakathImage, .triviaImage, .mehendiImage, .embassyImage {
                    object-fit: cover;
                }
            `}</style>
            <Head>
                <title>NANMMA Events</title>
                <meta name="description" content="Upcoming and Past NANMMA Events and Activities" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <Navbar />

            <motion.header
                className="pt-32 md:pt-24 pb-12 px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container mx-auto text-center">
                    <motion.h1
                        className="text-primary font-amigoBold text-4xl md:text-6xl mb-2"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        NANMMA Events
                    </motion.h1>
                    <motion.div
                        className="h-1 w-24 bg-primary mx-auto my-6"
                        initial={{ width: 0 }}
                        animate={{ width: 96 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    />
                    <motion.p
                        className="text-gray-700 text-xl max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Join us for enriching community events and activities
                    </motion.p>
                </div>
            </motion.header>

            <main className="container mx-auto px-6 pb-20">
                {/* Mobile tabs */}
                <div className="md:hidden mb-8">
                    <div className="flex rounded-lg bg-gray-100 p-1">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition ${activeTab === 'upcoming'
                                ? 'bg-primary text-white'
                                : 'text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            Upcoming Events
                        </button>
                        <button
                            onClick={() => setActiveTab('past')}
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition ${activeTab === 'past'
                                ? 'bg-primary text-white'
                                : 'text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            Past Events
                        </button>
                    </div>
                </div>

                {/* Upcoming Events Section */}
                <div className={`${activeTab === 'past' ? 'hidden md:block' : ''}`}>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                        <h2 className="text-3xl font-amigoBold text-primary text-left mb-2 md:mb-0">Upcoming Events</h2>
                        <div className="h-px w-full md:w-auto bg-gray-200 flex-grow mx-4 hidden md:block"></div>
                    </div>

                    <motion.div
                        className="max-w-6xl mx-auto"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        {upcomingEvents.length > 0 ? (
                            upcomingEvents.map((event, index) => renderEventCard(event, index))
                        ) : (
                            <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                                <div className="text-5xl mb-4">📅</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Upcoming Events</h3>
                                <p className="text-gray-600">Check back soon for new events and activities!</p>
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Past Events Section */}
                <div className={`mt-16 ${activeTab === 'upcoming' ? 'hidden md:block' : ''}`}>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                        <h2 className="text-3xl font-amigoBold text-gray-700 text-left mb-2 md:mb-0">Past Events</h2>
                        <div className="h-px w-full md:w-auto bg-gray-200 flex-grow mx-4 hidden md:block"></div>
                    </div>

                    <motion.div
                        className="max-w-6xl mx-auto"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        {pastEvents.length > 0 ? (
                            pastEvents.map((event, index) => renderEventCard(event, index, true))
                        ) : (
                            <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                                <div className="text-5xl mb-4">🗓️</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Past Events</h3>
                                <p className="text-gray-600">Our event history will appear here.</p>
                            </div>
                        )}
                    </motion.div>
                </div>
            </main>

            <FooterNew />
        </div>
    );
}