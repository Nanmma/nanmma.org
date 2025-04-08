"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const MehandiCompetition = () => {
    // State to track time until reveal
    const [timeRemaining, setTimeRemaining] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [isRevealed, setIsRevealed] = useState(false);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    const floatingAnimation = {
        initial: { y: 0 },
        animate: {
            y: [-5, 5, -5],
            transition: {
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror"
            }
        }
    };

    // Winners data (will only be shown after the reveal time)
    const winnersData = {
        "15 & up": [
            {
                "rank": "1st Price",
                "name": "Thamanna Nazar",
                "contact": "1.8E+10, +1 (425)",
                "location": {
                    "city": "Plainfield",
                    "state": "New Jersey",
                    "abbreviation": "NJ"
                },
                "designImage": "/Mehandi/IMG_5214 - Thamanna Nazar.jpeg"
            },
            {
                "rank": "2nd Price",
                "name": "Farhana Farook",
                "contact": "370-5545",
                "location": {
                    "city": "Seattle",
                    "state": "Washington",
                    "abbreviation": "WA"
                },
                "designImage": "/Mehandi/DSCF7697_Original - farhana farook.jpeg" // Placeholder if actual image not available
            },
            {
                "rank": "3rd Price",
                "name": "Hanna Salim",
                "contact": "3.47E+09",
                "location": {
                    "city": "Piscataway",
                    "state": "New Jersey",
                    "abbreviation": "NJ"
                },
                "designImage": "/Mehandi/PXL_20250130_024617288_exported_0 - Hanna Salim.jpg"
            }
        ],
        "14 & below": [
            {
                "rank": "1st Price",
                "name": "Inaya Rasheed",
                "contact": "7.33E+09",
                "location": {
                    "city": "New Jersey",
                    "state": "New Jersey",
                    "abbreviation": "NJ"
                },
                "designImage": "/Mehandi/PXL_20250328_235459033 - babli Rasheed.jpg" // Placeholder if actual image not available
            },
            {
                "rank": "2nd Price",
                "name": "Sahla Yasmin Shamnad",
                "contact": "4.85E+09, 916 385",
                "location": {
                    "city": "Exton",
                    "state": "Pennsylvania",
                    "abbreviation": "PA"
                },
                "designImage": "/Mehandi/IMG_2798 - Shamnad MA.jpeg" // Placeholder if actual image not available
            },
            {
                "rank": "3rd Price",
                "name": "Azeen Ashik",
                "contact": "8632",
                "location": {
                    "city": "Elk Grove",
                    "state": "California",
                    "abbreviation": "CA"
                },
                "designImage": "/Mehandi/IMG_6343 - Safeeda Thaha.jpeg" // Placeholder if actual image not available
            }
        ]
    };

    // Statistics
    const statistics = {
        "Total Participants": 35,
        "14 and below": 9,
        "15 and up": 26
    };

    useEffect(() => {
        // Set reveal date: April 6th, 2025 at 9 AM PDT (during daylight saving time)
        const revealDate = new Date('April 6, 2025 09:00:00 PDT');
        
        // Function to update countdown
        const updateCountdown = () => {
            const currentDate = new Date();
            
            // Check if it's time to reveal
            if (currentDate >= revealDate) {
                setIsRevealed(true);
                return;
            }
            
            // Calculate time remaining
            const totalSeconds = Math.floor((revealDate - currentDate) / 1000);
            
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = Math.floor(totalSeconds % 60);
            
            setTimeRemaining({ days, hours, minutes, seconds });
        };
        
        // Initial update
        updateCountdown();
        
        // Set interval to update countdown every second
        const interval = setInterval(updateCountdown, 1000);
        
        // Clear interval on component unmount
        return () => clearInterval(interval);
    }, []);

    // Add effect for handling hash navigation inside the component
    useEffect(() => {
        // Check if we need to scroll to the result section
        if (typeof window !== 'undefined' && window.location.hash === '#result' && isRevealed) {
            const resultElement = document.getElementById('result');
            if (resultElement) {
                setTimeout(() => {
                    resultElement.scrollIntoView({ behavior: 'smooth' });
                }, 500);
            }
        }
    }, [isRevealed]); // Re-run when isRevealed changes

    // Render winners section after reveal
    const renderWinners = () => {
        return (
            <div className="mt-6 space-y-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                        🎉 Mehandi Competition Results 🎉
                    </h2>
                    <p className="text-gray-600">Congratulations to all our talented winners!</p>
                </motion.div>

                {/* Winners in both categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* 15 & Up Category */}
                    <motion.div 
                        className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <h3 className="text-xl font-bold text-primary mb-4">15 & Up Category</h3>
                        <div className="space-y-6">
                            {winnersData["15 & up"].map((winner, index) => (
                                <motion.div 
                                    key={index}
                                    className="p-4 rounded-md bg-gray-50"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + (index * 0.2) }}
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-bold text-primary">{winner.rank}</span>
                                        {index === 0 && <span className="text-2xl">🥇</span>}
                                        {index === 1 && <span className="text-2xl">🥈</span>}
                                        {index === 2 && <span className="text-2xl">🥉</span>}
                                    </div>
                                    <h4 className="font-medium text-lg">{winner.name}</h4>
                                    {winner.location.city && (
                                        <p className="text-sm text-gray-600 mb-3">
                                            {winner.location.city}, {winner.location.state}
                                        </p>
                                    )}
                                    
                                    {/* Design Image */}
                                    {winner.designImage && (
                                        <div className="mt-3 rounded-md overflow-hidden">
                                            <div className="relative h-auto w-full">
                                                <Image
                                                    src={winner.designImage}
                                                    alt={`Mehandi design by ${winner.name}`}
                                                    width={500}
                                                    height={500}
                                                    style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                                                    className="rounded-md"
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Below 14 Category */}
                    <motion.div 
                        className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <h3 className="text-xl font-bold text-purple-500 mb-4">14 & Below Category</h3>
                        <div className="space-y-6">
                            {winnersData["14 & below"].map((winner, index) => (
                                <motion.div 
                                    key={index}
                                    className="p-4 rounded-md bg-gray-50"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + (index * 0.2) }}
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-bold text-purple-500">{winner.rank}</span>
                                        {index === 0 && <span className="text-2xl">🥇</span>}
                                        {index === 1 && <span className="text-2xl">🥈</span>}
                                        {index === 2 && <span className="text-2xl">🥉</span>}
                                    </div>
                                    <h4 className="font-medium text-lg">{winner.name}</h4>
                                    {winner.location.city && (
                                        <p className="text-sm text-gray-600 mb-3">
                                            {winner.location.city}, {winner.location.state}
                                        </p>
                                    )}
                                    
                                    {/* Design Image */}
                                    {winner.designImage && (
                                        <div className="mt-3 rounded-md overflow-hidden">
                                            <div className="relative h-auto w-full">
                                                <Image
                                                    src={winner.designImage}
                                                    alt={`Mehandi design by ${winner.name}`}
                                                    width={500}
                                                    height={500}
                                                    style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                                                    className="rounded-md"
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* View All Designs Button */}
                <motion.div 
                    className="mt-8 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                >
                    <Link href="/mehandi-gallery" className="inline-block px-6 py-3 bg-primary text-white font-medium rounded-md shadow-md hover:bg-primary-dark transition-colors">
                        View All Designs
                    </Link>
                    <p className="text-sm text-gray-500 mt-2">
                        Browse the complete gallery of all submitted mehndi designs
                    </p>
                </motion.div>

                {/* Statistics */}
                <motion.div 
                    className="mt-8 bg-gray-50 p-6 rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                >
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Competition Statistics</h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-white rounded-md shadow-sm">
                            <div className="text-2xl font-bold text-primary">{statistics["Total Participants"]}</div>
                            <div className="text-sm text-gray-600">Total Participants</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-md shadow-sm">
                            <div className="text-2xl font-bold text-purple-500">{statistics["14 and below"]}</div>
                            <div className="text-sm text-gray-600">14 & Below</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-md shadow-sm">
                            <div className="text-2xl font-bold text-primary">{statistics["15 and up"]}</div>
                            <div className="text-sm text-gray-600">15 & Up</div>
                        </div>
                    </div>
                </motion.div>

                {/* Judge Acknowledgment */}
                <motion.div 
                    className="mt-8 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                >
                    <p className="text-lg font-medium">Special thanks to our Judge</p>
                    <a 
                        href="https://www.instagram.com/hennabyjasmin_seattle/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary hover:text-primary-dark transition-colors mt-2"
                    >
                        <span className="mr-2">Jasmin, Seattle WA</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                        </svg>
                    </a>
                </motion.div>
            </div>
        );
    };

    // Render countdown section before reveal
    const renderCountdown = () => {
        return (
            <div className="text-center space-y-6 mt-6">
                <motion.h2 
                    className="text-2xl md:text-3xl font-bold text-primary"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Mehandi Competition Results Coming Soon!
                </motion.h2>
                
                <motion.p 
                    className="text-gray-600 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    The winners of our Mehandi Competition will be revealed on <span className="font-bold">April 6th, 2025</span> at <span className="font-bold">9:00 AM PST</span>. Stay tuned to find out who our talented winners are!
                </motion.p>
                
                <motion.div 
                    className="bg-white p-6 rounded-lg shadow-md inline-block"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    <h3 className="text-lg font-medium text-gray-700 mb-4">Countdown to Reveal</h3>
                    <div className="grid grid-cols-4 gap-4">
                        <div className="bg-gray-50 p-3 rounded-md">
                            <div className="text-3xl font-bold text-primary">{timeRemaining.days}</div>
                            <div className="text-xs text-gray-500">Days</div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-md">
                            <div className="text-3xl font-bold text-primary">{timeRemaining.hours}</div>
                            <div className="text-xs text-gray-500">Hours</div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-md">
                            <div className="text-3xl font-bold text-primary">{timeRemaining.minutes}</div>
                            <div className="text-xs text-gray-500">Minutes</div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-md">
                            <div className="text-3xl font-bold text-primary">{timeRemaining.seconds}</div>
                            <div className="text-xs text-gray-500">Seconds</div>
                        </div>
                    </div>
                </motion.div>
                
                <motion.div
                    className="mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    <h3 className="text-xl font-medium text-gray-800 mb-3">What to expect?</h3>
                    <div className="flex flex-col md:flex-row justify-center gap-4 max-w-3xl mx-auto">
                        <div className="bg-white p-4 rounded-lg shadow-sm flex-1">
                            <div className="text-2xl mb-2">🏆</div>
                            <h4 className="font-medium">Two Categories</h4>
                            <p className="text-sm text-gray-600">Winners from 15 & Up and 14 & Below age groups</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm flex-1">
                            <div className="text-2xl mb-2">✨</div>
                            <h4 className="font-medium">Top Talents</h4>
                            <p className="text-sm text-gray-600">Celebrating the most creative designs</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm flex-1">
                            <div className="text-2xl mb-2">👏</div>
                            <h4 className="font-medium">Recognition</h4>
                            <p className="text-sm text-gray-600">Acknowledging our participants' skills</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    };

    return (
        <div id='result' className="w-full min-h-screen py-8 sm:py-16 px-4 sm:px-6 bg-gray-50 flex items-center justify-center">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
                <motion.div
                    className="absolute top-20 left-10 text-4xl opacity-20"
                    {...floatingAnimation}
                >
                    🎨
                </motion.div>
                <motion.div
                    className="absolute bottom-20 right-10 text-4xl opacity-20"
                    initial={{ y: 10 }}
                    animate={{
                        y: [10, -10, 10],
                        transition: {
                            duration: 5,
                            ease: "easeInOut",
                            repeat: Infinity,
                        }
                    }}
                >
                    ✨
                </motion.div>
                <motion.div
                    className="absolute top-40 right-20 text-3xl opacity-20"
                    initial={{ y: 0 }}
                    animate={{
                        y: [-8, 8, -8],
                        transition: {
                            duration: 6,
                            ease: "easeInOut",
                            repeat: Infinity,
                        }
                    }}
                >
                    🎭
                </motion.div>
            </div>

            {/* Main Card */}
            <motion.div
                className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl bg-white relative z-10"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Top decorative bar */}
                <div className="h-2 w-full bg-gradient-to-r from-primary via-purple-500 to-primary"></div>

                <div className="p-6 sm:p-8 md:p-10">
                    <motion.div className="relative" variants={itemVariants}>
                        {/* Heading */}
                        <div className="relative z-10 text-center mb-6">
                            <motion.h1
                                className="font-bold text-3xl sm:text-4xl md:text-5xl text-primary mb-1 inline-block"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            >
                                Mehandi Competition
                            </motion.h1>
                            <div className="h-1 w-16 sm:w-24 bg-primary mt-1 rounded-full mx-auto"></div>
                        </div>

                        {/* Display either countdown or results based on reveal state */}
                        {isRevealed ? renderWinners() : renderCountdown()}

                        {/* Decorative element */}
                        <motion.div
                            className="absolute -bottom-6 -right-6 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-primary bg-opacity-5 z-0"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                        ></motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default MehandiCompetition;