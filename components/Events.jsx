"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EventCard = ({ image, title, date, location, isExpanded, onClick, index }) => {
    return (
        <motion.div
            layout
            onClick={onClick}
            className={`
                relative rounded-lg overflow-visible cursor-pointer transition-all duration-300
                ${isExpanded
                    ? 'w-full md:w-[500px]'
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
                    bg-primary rounded-3xl transition-all duration-300
                    ${isExpanded
                        ? 'sm:h-[300px] p-4 md:p-6 flex flex-col md:flex-row gap-4'
                        : 'h-[300px] p-0 hover:shadow-xl relative'
                    }
                `}
            >
                {isExpanded ? (
                    <>
                        {/* Mobile Expanded View */}
                        <div className="block md:hidden w-full">
                            <motion.div className="w-full h-[300px] overflow-hidden rounded-2xl mb-4">
                                <img
                                    src={image}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-white"
                            >
                                <h2 className="text-2xl font-bold mb-4">{title}</h2>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span className="text-xl">{date}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-lg">{location}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Desktop Expanded View */}
                        <div className="hidden md:flex w-full">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="text-white flex-1 order-1 flex flex-col justify-center"
                            >
                                <h2 className="text-2xl font-bold mb-4">{title}</h2>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span className="text-xl">{date}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-lg">{location}</span>
                                    </div>
                                </div>
                            </motion.div>
                            <motion.div
                                layout
                                className="relative order-2 w-[250px] h-full overflow-hidden rounded-2xl"
                            >
                                <img
                                    src={image}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </div>
                    </>
                ) : (
                    <motion.div className="w-full h-full relative">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover rounded-3xl"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-3xl">
                            <h3 className="text-white text-lg font-bold mb-1">{title}</h3>
                            <div className="flex items-center text-white/90">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-sm">{date}</span>
                            </div>
                        </div>
                    </motion.div>
                )}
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
            title: "Ramadan Kit & Food Distribution",
            date: "15 February 2025",
            location: "New Horizon School Auditorium, Pasadena CA",
            image: "/school.jpg", // You might want to update this image
        },
        {
            id: 1,
            title: "Community Meetup",
            date: "08 March 2025",
            location: "Chicago Community Hall",
            image: "/convention.jpg",
        }
    ];

    const handleEventClick = (id) => {
        setSelectedEvent(selectedEvent === id ? null : id);
    };

    return (
        <div className="w-full flex flex-col px-4 sm:px-8 lg:px-24 py-8 md:py-16 bg-gray-50">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-amigoBold text-primary mb-6 md:mb-12">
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