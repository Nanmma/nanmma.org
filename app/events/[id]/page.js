"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { getEventById } from '@/data/events';

export default function EventDetailPage({ params }) {
    const router = useRouter();
    const [eventId, setEventId] = useState(null);
    const [event, setEvent] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isPastEvent, setIsPastEvent] = useState(false);

    useEffect(() => {
        // Unwrap params Promise for Next.js 15
        const resolveParams = async () => {
            const resolvedParams = await params;
            const id = resolvedParams.id;
            setEventId(id);

            // Get the event data from our shared data source
            const eventData = getEventById(id);

            if (eventData) {
                setEvent(eventData);

                // Check if the event is in the past
                const now = new Date();
                const eventDate = new Date(eventData.date);
                setIsPastEvent(eventDate < now);
            }

            setIsLoading(false);
        };

        resolveParams();
    }, [params]);

    // Format date function
    const formatDate = (dateString) => {
        const date = new Date(dateString);

        const options = {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            timeZone: 'UTC',
        };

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

    // Animation variants
    const fadeIn = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.5 } }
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

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    if (isLoading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen pt-32 flex justify-center items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </>
        );
    }

    if (!event) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen pt-32 px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="text-5xl mb-6">😕</div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-4">Event Not Found</h1>
                        <p className="text-gray-600 mb-8">The event you're looking for doesn't exist or has been removed.</p>
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors text-sm font-medium"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Events
                        </Link>
                    </div>
                </div>
                <FooterNew />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <motion.div
                className="pt-32 pb-20"
                initial="hidden"
                animate="visible"
                variants={fadeIn}
            >
                {/* Hero Section */}
                <div className="relative h-80 md:h-96 lg:h-[500px] w-full">
                    <Image
                        src={event.image}
                        alt={event.title}
                        layout="fill"
                        objectFit="cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    {isPastEvent && (
                        <div className="absolute top-4 right-4 z-10">
                            <div className="bg-gray-800/80 text-white px-4 py-2 rounded-full font-medium transform -rotate-12 text-lg">
                                Past Event
                            </div>
                        </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                        <div className="max-w-7xl mx-auto">
                            <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">{event.title}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-white/90">
                                {!event.dateTBA && (
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>
                                            {formatDate(event.date)}
                                            {hasTime(event.date) && ` at ${getTime(event.date)}`}
                                        </span>
                                    </div>
                                )}
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {isVirtualEvent(event.location) ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        ) : (
                                            <>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </>
                                        )}
                                    </svg>
                                    <span>{event.location}</span>
                                </div>
                                {event.organizer && (
                                    <div className="flex items-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <span>Organized by: {event.organizer}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-10">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="p-8 md:p-10">
                            <motion.div
                                variants={staggerContainer}
                                initial="hidden"
                                animate="visible"
                                className="space-y-10"
                            >
                                {/* About This Event */}
                                <motion.div variants={fadeInUp} className="mb-8">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">About This Event</h2>
                                    <p className="text-gray-700 text-lg leading-relaxed">{event.description}</p>
                                </motion.div>

                                {/* Event Details */}
                                {event.details && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event Details</h2>
                                        <p className="text-gray-700 leading-relaxed">{event.details}</p>
                                    </motion.div>
                                )}

                                {/* Address (if available) */}
                                {event.address && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Location</h2>
                                        <div className="flex items-start">
                                            <div className="bg-primary/10 p-3 rounded-full mt-1 mr-4">
                                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                                                <p className="font-medium text-lg">{event.location}</p>
                                                <p className="text-gray-600">{event.address}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Speakers (if available) */}
                                {event.speakers && event.speakers.length > 0 && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Distinguished Speakers</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {event.speakers.map((speaker, index) => (
                                                <div key={index} className="flex items-start bg-gray-50 p-4 rounded-lg">
                                                    <div className="bg-primary/10 p-3 rounded-full mt-1 mr-4">
                                                        <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-lg">{speaker.name}</p>
                                                        <p className="text-gray-600">{speaker.title}</p>
                                                        {speaker.organization && (
                                                            <p className="text-gray-600">{speaker.organization}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Single Speaker (if available) */}
                                {event.speaker && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Speaker</h2>
                                        <div className="flex items-start bg-gray-50 p-4 rounded-lg">
                                            <div className="bg-primary/10 p-3 rounded-full mt-1 mr-4">
                                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-lg">{event.speaker.name}</p>
                                                <p className="text-gray-600">{event.speaker.title}</p>
                                                {event.speaker.credentials && (
                                                    <p className="text-gray-600">{event.speaker.credentials}</p>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Key Dates (if available) */}
                                {event.keyDates && event.keyDates.length > 0 && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Dates</h2>
                                        <div className="space-y-4">
                                            {event.keyDates.map((keyDate, index) => (
                                                <div key={index} className="flex items-start bg-gray-50 p-4 rounded-lg">
                                                    <div className="bg-primary/10 p-3 rounded-full mt-1 mr-4">
                                                        <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-lg text-primary">{keyDate.date}</p>
                                                        <p className="text-gray-700">{keyDate.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Benefits (if available) */}
                                {event.benefits && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Join the Mentorship Program?</h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Mentee Benefits */}
                                            {event.benefits.mentee && (
                                                <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-lg">
                                                    <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
                                                        <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                        </svg>
                                                        As a Mentee
                                                    </h3>
                                                    <ul className="space-y-3">
                                                        {event.benefits.mentee.map((benefit, index) => (
                                                            <li key={index} className="flex items-start">
                                                                <svg className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                                <span className="text-gray-700">{benefit}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Mentor Benefits */}
                                            {event.benefits.mentor && (
                                                <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-lg">
                                                    <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
                                                        <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                        </svg>
                                                        As a Mentor
                                                    </h3>
                                                    <ul className="space-y-3">
                                                        {event.benefits.mentor.map((benefit, index) => (
                                                            <li key={index} className="flex items-start">
                                                                <svg className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                                <span className="text-gray-700">{benefit}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Prizes (if available) */}
                                {event.prizes && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Prizes</h2>

                                        {/* If prizes is an array of objects with position and amount */}
                                        {Array.isArray(event.prizes) && event.prizes[0]?.position && (
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                {event.prizes.map((prize, index) => (
                                                    <div key={index} className="bg-gray-50 p-4 rounded-lg text-center">
                                                        <div className="text-2xl font-bold text-primary mb-1">{prize.amount}</div>
                                                        <div className="text-sm font-medium">{prize.position}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* If prizes is an array of category objects */}
                                        {Array.isArray(event.prizes) && event.prizes[0]?.category && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {event.prizes.map((category, index) => (
                                                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                                                        <h3 className="font-semibold mb-3">{category.category}</h3>
                                                        <div className="grid grid-cols-3 gap-3">
                                                            {category.places.map((place, placeIndex) => (
                                                                <div key={placeIndex} className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                                    <div className="text-lg font-bold text-primary mb-1">{place.amount}</div>
                                                                    <div className="text-xs font-medium">{place.position}</div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                )}

                                {/* Services (if available) */}
                                {event.services && event.services.length > 0 && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Services Offered</h2>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                            {event.services.map((service, index) => (
                                                <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg">
                                                    <svg className="h-4 w-4 text-primary mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <span className="text-sm font-medium">{service}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Contact Information (if available) */}
                                {event.contacts && event.contacts.length > 0 && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>
                                        <div className="space-y-3">
                                            {event.contacts.map((contact, index) => (
                                                <div key={index} className="flex items-center">
                                                    <div className="bg-primary/10 p-2 rounded-full mr-3">
                                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                        </svg>
                                                    </div>
                                                    <span>{contact.name}: <span className="font-medium">{contact.phone}</span></span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Ticket Price (if available) */}
                                {event.ticketPrice && (
                                    <motion.div variants={fadeInUp} className="mb-8">
                                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Ticket Information</h2>
                                        <div className="flex items-center bg-gray-50 p-4 rounded-lg">
                                            <div className="bg-primary/10 p-3 rounded-full mr-4">
                                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-lg">Price</p>
                                                <p className="text-gray-700">{event.ticketPrice}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Registration Button - Only show for upcoming events */}
                                {!isPastEvent && (
                                    <motion.div variants={fadeInUp} className="mt-10">
                                        <motion.div
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="inline-block"
                                        >
                                            {event.registrationLink ? (
                                                <a
                                                    href={event.registrationLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block text-center py-4 px-8 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                                >
                                                    Register Now
                                                </a>
                                            ) : (
                                                <a
                                                    href="#register"
                                                    className="block text-center py-4 px-8 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                                >
                                                    Register for This Event
                                                </a>
                                            )}
                                        </motion.div>
                                    </motion.div>
                                )}

                                {/* Past Event Message */}
                                {isPastEvent && (
                                    <motion.div variants={fadeInUp} className="mt-10">
                                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                                            <div className="flex items-center mb-4">
                                                <svg className="h-6 w-6 text-gray-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <h3 className="text-xl font-bold text-gray-700">This Event Has Ended</h3>
                                            </div>
                                            <p className="text-gray-600">
                                                This event has already taken place. Check our <Link href="/events" className="text-primary hover:underline">events page</Link> for upcoming events.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        </div>

                        {/* Registration Form Section - Only show for upcoming events */}
                        {!isPastEvent && !event.registrationLink && (
                            <div id="register" className="bg-gray-50 p-8 md:p-10 border-t border-gray-200">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Registration</h2>

                                <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
                                    <p className="text-gray-700 mb-6 text-center">
                                        Registration form will be available soon. Please check back later or contact us for more information.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <Link
                                            href="/events"
                                            className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary px-6 py-3 rounded-full hover:bg-primary/5 transition-colors text-sm font-medium"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                            </svg>
                                            Back to Events
                                        </Link>

                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors text-sm font-medium"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            Contact Us
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            <FooterNew />
        </>
    );
} 