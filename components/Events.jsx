"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { getUpcomingEvents } from '@/data/events';

const EventCard = ({ event }) => {
    const [isHovered, setIsHovered] = useState(false);

    const formatDate = (dateString) => {
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', options);
    };

    return (
        <motion.div
            className="group relative rounded-2xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="aspect-[3/4] md:aspect-[3/3.5] relative">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>


                {/* Date badge */}
                {!event.dateTBA && (
                    <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2 shadow-md">
                        <div className="text-center">
                            <span className="block text-primary font-bold text-sm">
                                {formatDate(event.date).split(' ')[0]}
                            </span>
                            <span className="block text-gray-800 font-bold text-xl leading-none">
                                {formatDate(event.date).split(' ')[1].replace(',', '')}
                            </span>
                        </div>
                    </div>
                )}


                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 transform transition-transform duration-300">
                    <h3 className="text-white text-xl font-bold mb-2 line-clamp-2">{event.title}</h3>

                    <div className="flex items-center text-white/90 mb-3">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm truncate">{event.location}</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                            opacity: isHovered ? 1 : 0,
                            height: isHovered ? 'auto' : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="text-white/80 text-sm mb-4 line-clamp-2">
                            {event.description || "Join us for this exciting event! Click for more details."}
                        </p>

                        <Link href={`/events/${event.id}`} className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                            View Details
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

const Events = () => {
    // Get upcoming events from the shared data source
    const upcomingEvents = getUpcomingEvents();

    // Display only the first 3 events in the homepage component
    const displayedEvents = upcomingEvents.slice(0, 3);

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header with view all link */}
                <div className="flex flex-col sm:flex-row items-start justify-between mb-12">
                    <div className="text-left mb-4 sm:mb-0">
                        <h2 className="text-4xl font-amigoBold text-primary mb-2">Upcoming Events</h2>
                        <p className="text-gray-600">Join us at our upcoming community gatherings and activities</p>
                    </div>
                    <Link href="/events" className="inline-flex items-center gap-2 bg-white border border-primary text-primary px-5 py-2 rounded-full hover:bg-primary/5 transition-colors text-sm font-medium">
                        View All Events
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>

                {/* Events grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedEvents.length > 0 ? (
                        displayedEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">No upcoming events at the moment. Check back soon!</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Events;