"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EventCard = ({ image, title, date, description, isExpanded, onClick, index }) => {
    return (
        <motion.div
            layout
            onClick={onClick}
            className={`
                relative rounded-lg overflow-visible cursor-pointer transition-all duration-300
                ${isExpanded
                    ? 'w-full md:w-[500px] lg:w-[500px]'
                    : 'w-full sm:w-[280px] md:w-72 hover:scale-[1.02] hover:shadow-lg'
                }
            `}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                layout
                className={`
                    bg-primary rounded-3xl h-[300px] transition-all duration-300
                    ${isExpanded ? 'p-4 md:p-6 flex flex-col md:flex-row gap-4' : 'p-0 hover:shadow-xl'}
                `}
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
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm">{date}</span>
                        </div>
                        <h2 className="text-xl font-bold mb-2">{title}</h2>
                        <p className="text-sm mb-3 leading-relaxed line-clamp-3">
                            {description}
                        </p>
                        <button className="bg-white text-primary px-4 py-2 rounded-full text-sm 
                            font-semibold flex items-center hover:bg-opacity-90 transition-colors">
                            Learn More
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </motion.div>
                )}

                <motion.div
                    layout
                    className={`
                        relative order-1 md:order-2 overflow-hidden rounded-2xl
                        ${isExpanded
                            ? 'w-full md:w-48 h-36 md:h-full'
                            : 'w-full h-[300px]'
                        }
                    `}
                >
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const Events = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        setSelectedEvent(0);
    }, []);

    const events = [
        {
            id: 0,
            title: "Ramadan Convention",
            date: "12-01-2025",
            image: "/disc.png",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
            id: 1,
            title: "Community Meetup",
            date: "12-15-2025",
            image: "/disc.png",
            description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
        },
        {
            id: 2,
            title: "Happy Hour",
            date: "12-15-2025",
            image: "/disc.png",
            description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
        }
    ];

    const handleEventClick = (id) => {
        setSelectedEvent(selectedEvent === id ? null : id);
    };

    return (
        <div className="w-full flex flex-col px-4 sm:px-8 md:px-24 md:ml-20 py-8 md:py-16">
            <h1 className="text-3xl sm:text-4xl font-amigoBold text-primary mb-6 md:mb-12">
                Upcoming Events
            </h1>
            <motion.div
                layout
                className="flex gap-4 md:gap-8 flex-wrap justify-start"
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