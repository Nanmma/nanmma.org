"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EventCard = ({ image, title, date, description, isExpanded, onClick, index }) => {
    return (
        <motion.div
            layout
            onClick={onClick}
            className={`relative rounded-lg overflow-visible cursor-pointer ${isExpanded ? 'w-full md:w-[600px] lg:w-[600px]' : 'w-full sm:w-[280px] md:w-72'
                }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                layout
                className={`bg-primary rounded-3xl ${isExpanded ? 'p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6' : 'p-0'
                    }`}
            >
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="text-white flex-1 order-2 md:order-1"
                    >
                        <div className="flex items-center mb-2">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm md:text-base">{date}</span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{title}</h2>
                        <p className="text-sm md:text-base mb-3 md:mb-4 leading-relaxed">{description}</p>
                        <button className="bg-white text-primary px-4 py-2 rounded-full text-sm font-semibold flex items-center hover:bg-opacity-90 transition-colors">
                            Learn More
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </motion.div>
                )}

                <motion.div
                    layout
                    className={`relative order-1 md:order-2 ${isExpanded ? 'w-full md:w-72 h-48 md:h-72' : 'w-full h-48 sm:h-64 md:w-72 md:h-72'
                        } flex-shrink-0 overflow-hidden rounded-2xl`}
                >
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const Events = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        // Set first event as expanded on initial load
        setSelectedEvent(0);
    }, []);

    const events = [
        {
            id: 0,
            title: "Ramadan Convention",
            date: "12-01-2025",
            image: "/disc.png",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            id: 1,
            title: "Community Meetup",
            date: "12-15-2025",
            image: "/disc.png",
            description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        },
        {
            id: 2,
            title: "Happy Hour",
            date: "12-15-2025",
            image: "/disc.png",
            description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
        }
    ];

    const handleEventClick = (id) => {
        setSelectedEvent(selectedEvent === id ? null : id);
    };

    return (
        <div className="min-h-screen w-full flex flex-col justify-center px-4 sm:px-8 md:px-16 lg:px-32 py-8 md:py-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-amigoBold text-primary mb-6 md:mb-12">
                Upcoming Events
            </h1>
            <motion.div
                layout
                className="flex gap-4 md:gap-8 flex-wrap justify-center"
            >
                <AnimatePresence>
                    {events.map((event, index) => (
                        <EventCard
                            key={event.id}
                            {...event}
                            index={index}
                            isExpanded={selectedEvent === event.id}
                            onClick={() => handleEventClick(event.id)}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Events;