"use client"

import React from 'react';
import { motion } from 'framer-motion';

const RamadanGreeting = () => {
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

    return (
        <div className="w-full min-h-screen py-8 sm:py-16 px-4 sm:px-6 bg-gray-50 flex items-center justify-center">
            {/* Background decorative elements - hidden on small screens for better performance */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
                <motion.div
                    className="absolute top-20 left-10 text-4xl opacity-20"
                    {...floatingAnimation}
                >
                    🌙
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
                    🌟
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

                <div className="flex flex-col md:flex-row">
                    {/* Image Section */}
                    <motion.div
                        className="w-full md:w-5/12 relative overflow-hidden"
                        variants={itemVariants}
                    >
                        <div className="relative h-72 sm:h-80 md:h-full bg-gray-200 overflow-hidden">
                            <img
                                src="/ramadan.jpeg"
                                alt="Ramadan Mubarak"
                                className="absolute inset-0 w-full h-full object-cover object-center object-top md:object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-transparent opacity-30"></div>

                            {/* Decorative overlay patterns */}
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_70%)]"></div>

                            {/* Moon icon overlay */}
                            <motion.div
                                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-3xl sm:text-4xl text-white drop-shadow-lg"
                                initial={{ rotate: -30, scale: 0.8, opacity: 0 }}
                                animate={{ rotate: 0, scale: 1, opacity: 0.9 }}
                                transition={{ duration: 1, delay: 0.5 }}
                            >
                                🌙
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                        className="w-full md:w-7/12 p-6 sm:p-8 md:p-10"
                        variants={itemVariants}
                    >
                        <motion.div className="relative" variants={itemVariants}>
                            {/* Heading */}
                            <div className="relative z-10">
                                <motion.h1
                                    className="font-amigoBold text-3xl sm:text-4xl md:text-5xl text-primary mb-1 inline-block"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                >
                                    Ramadan Mubarak
                                </motion.h1>
                                <div className="h-1 w-16 sm:w-24 bg-primary mt-1 rounded-full"></div>
                            </div>

                            <h2 className="text-base sm:text-lg font-medium text-gray-700 mt-4 sm:mt-6 mb-4 sm:mb-6 flex items-center">
                                <span className="text-primary mr-2">✨</span>
                                Ramadan Greetings from NANMMA!
                            </h2>

                            {/* Content with styled typography */}
                            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                                <p className="font-medium">Dear NANMMA Family,</p>
                                <p>
                                    As we welcome the blessed month of Ramadan, let us embrace its spirit of
                                    <span className="text-primary font-medium"> compassion, generosity, and unity</span>.
                                    This is a time for reflection, gratitude, and giving, strengthening our bonds
                                    as a community and uplifting those in need.
                                </p>
                                <p>
                                    May this month bring peace to our hearts, blessings to our homes,
                                    and success in our endeavors. Let us make the most of this opportunity to
                                    <span className="text-primary font-medium"> grow spiritually</span>, support one another,
                                    and spread kindness in all that we do.
                                </p>
                                <p>
                                    May Allah (SWT) accept our prayers, forgive our shortcomings,
                                    and fill our lives with His mercy and barakah.
                                </p>
                            </div>

                            {/* Footer with signature */}
                            <div className="mt-6 sm:mt-8 border-t border-gray-100 pt-4">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                    <motion.p
                                        className="font-semibold text-primary text-base sm:text-lg flex items-center"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <span className="mr-2">🌟</span> Ramadan Mubarak! <span className="ml-2">🌟</span>
                                    </motion.p>
                                    <motion.p
                                        className="text-gray-500 mt-2 sm:mt-0 font-medium italic"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1.2, duration: 0.8 }}
                                    >
                                        - NANMMA
                                    </motion.p>
                                </div>
                            </div>

                            {/* Decorative element - hidden on smaller screens */}
                            <motion.div
                                className="absolute -bottom-6 -right-6 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-primary bg-opacity-5 z-0"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.8, duration: 0.5 }}
                            ></motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default RamadanGreeting;