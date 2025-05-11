"use client"

import React from 'react';
import Image from 'next/image';
import { motion } from "framer-motion";

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.2
        }
    }
};

const FeatureCard = ({ title, description, icon, index }) => (
    <motion.div
        variants={fadeIn}
        whileHover={{ scale: 1.02 }}
        className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl 
              transition-all duration-300 relative overflow-hidden group"
    >
        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
        <div className="flex items-start gap-4">
            <span className="text-primary text-3xl">{icon}</span>
            <div>
                <h3 className="text-xl font-amigoBold text-primary mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
        </div>
    </motion.div>
);

const About = () => {
    const features = [
        {
            icon: "🎯",
            title: "Community Development",
            description: "Organizing cultural, social, and educational programs to strengthen community ties."
        },
        {
            icon: "💝",
            title: "Charity & Relief",
            description: "Coordinating fundraising efforts for education, disaster relief, and humanitarian aid."
        },
        {
            icon: "👥",
            title: "Youth Programs",
            description: "Mentorship programs for academics, career development, and leadership."
        },
        {
            icon: "🌟",
            title: "Religious Support",
            description: "Hosting Quran competitions, iftar gatherings, and Islamic educational seminars."
        }
    ];

    return (
        <section id='about' className="py-20 relative">
            {/* Background pattern */}
            <div className="absolute inset-0 z-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/nanmma-logo.png')] bg-no-repeat bg-center opacity-10"></div>
                <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/5 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-primary/5 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {/* Header with accent border */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 relative"
                >
                    <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary via-[#68C400] to-primary rounded-full"></div>
                    <div className="pl-6">
                        <h2 className="text-sm uppercase tracking-wider text-primary font-bold mb-2">About Us</h2>
                        <h1 className="text-4xl md:text-6xl font-amigoBold mb-6 text-gray-800">
                            Uniting <span className="text-primary">Malayalee Muslims</span> Across North America
                        </h1>
                        <p className="text-lg text-gray-600 max-w-3xl">
                            NANMMA (North American Network of Malayalee Muslim Associations) is a non-profit organization dedicated to enriching the lives of Malayalee Muslims across North America. Established in 2018 and headquartered in New Jersey, we foster social, cultural, and religious unity within our community.
                        </p>
                    </div>
                </motion.div>

                {/* Image collage and story */}
                <div className="grid md:grid-cols-2 gap-12 mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-2 gap-4 relative">
                            <div className="space-y-4">
                                <div className="bg-white p-2 shadow-xl rounded-lg transform rotate-2">
                                    <Image
                                        src="/nanmma1.jpg"
                                        width={300}
                                        height={200}
                                        alt="NANMMA Community"
                                        className="rounded w-full h-auto"
                                    />
                                </div>
                                <div className="bg-white p-2 shadow-xl rounded-lg transform -rotate-2">
                                    <Image
                                        src="/nanmma2.jpg"
                                        width={300}
                                        height={200}
                                        alt="NANMMA Event"
                                        className="rounded w-full h-auto"
                                    />
                                </div>
                            </div>
                            <div className="pt-10 space-y-4">
                                <div className="bg-white p-2 shadow-xl rounded-lg transform -rotate-1">
                                    <Image
                                        src="/nanmma3.jpg"
                                        width={300}
                                        height={400}
                                        alt="NANMMA Members"
                                        className="rounded w-full h-auto"
                                    />
                                </div>
                                <div className="bg-primary rounded-lg p-4 text-white transform rotate-1 shadow-lg">
                                    <p className="font-amigoBold text-xl">Est. 2018</p>
                                    <p className="text-sm opacity-80">New Jersey, USA</p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -left-6 w-12 h-12 border-2 border-primary rounded-lg z-0"></div>
                        <div className="absolute -top-6 -right-6 w-12 h-12 border-2 border-[#68C400] rounded-full z-0"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center"
                    >
                        <h2 className="text-3xl font-amigoBold text-primary mb-6">Our Story</h2>
                        <p className="text-gray-600 mb-6">
                            NANMMA was born from the vision to create a unified platform for Malayalee Muslims in North America. What started as a small gathering of like-minded individuals has grown into a vibrant community spanning multiple states and provinces.
                        </p>
                        <p className="text-gray-600 mb-8">
                            Through collaborative initiatives, member engagement, and a commitment to service, NANMMA strives to create a supportive network that promotes inclusivity, personal growth, and community empowerment.
                        </p>

                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary">500+</div>
                                <div className="text-sm text-gray-500">Members</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary">15+</div>
                                <div className="text-sm text-gray-500">Chapters</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary">50+</div>
                                <div className="text-sm text-gray-500">Annual Events</div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <a href="/membership" className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all">
                                Join Our Community
                            </a>
                            <a href="#contact" className="px-6 py-3 border border-primary text-primary rounded-full hover:bg-gray-50 transition-all">
                                Learn More
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* What We Do - Timeline style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-24"
                >
                    <h2 className="text-4xl font-amigoBold text-center mb-16">
                        <span className="text-primary">What</span> We Do
                    </h2>

                    <div className="relative">
                        {/* Timeline line - hidden on mobile */}
                        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200 z-0"></div>

                        {/* Timeline items */}
                        <div className="space-y-12 md:space-y-24">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className={`relative z-10 flex items-center ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                                        } justify-center`}
                                >
                                    <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                                        }`}>
                                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                            <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                                                }`}>
                                                <h3 className="text-xl font-amigoBold text-primary">{feature.title}</h3>
                                                <span className="text-3xl">{feature.icon}</span>
                                            </div>
                                            <p className="text-gray-600">{feature.description}</p>
                                        </div>
                                    </div>

                                    {/* Timeline dot - hidden on mobile */}
                                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-primary items-center justify-center text-white font-bold">
                                        {index + 1}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Vision & Mission - Side by side cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Vision Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="h-full bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-1 md:block hidden">
                            <div className="h-full bg-white rounded-xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full -ml-16 -mb-16"></div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </div>

                                    <h2 className="text-3xl font-amigoBold text-primary mb-4">Our Vision</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        To build a thriving, inclusive, and resilient Malayalee Muslim community in North America
                                        that preserves cultural heritage, nurtures future generations, and serves as a model of
                                        unity, compassion, and excellence.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Mobile version - simpler card */}
                        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 md:hidden">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-amigoBold text-primary">Our Vision</h2>
                            </div>
                            <p className="text-gray-600">
                                To build a thriving, inclusive, and resilient Malayalee Muslim community in North America
                                that preserves cultural heritage, nurtures future generations, and serves as a model of
                                unity, compassion, and excellence.
                            </p>
                        </div>
                    </motion.div>

                    {/* Mission Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="h-full bg-gradient-to-br from-[#68C400] to-[#68C400]/80 rounded-2xl p-1 md:block hidden">
                            <div className="h-full bg-white rounded-xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#68C400]/10 rounded-full -mr-16 -mt-16"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#68C400]/10 rounded-full -ml-16 -mb-16"></div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-[#68C400]/10 rounded-2xl flex items-center justify-center mb-6">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#68C400]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>

                                    <h2 className="text-3xl font-amigoBold text-[#68C400] mb-4">Our Mission</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        To unite and empower the Malayalee Muslim community in North America by fostering
                                        social, cultural, and religious harmony, promoting personal growth, and supporting
                                        collective well-being through collaborative initiatives, education, and community service.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Mobile version - simpler card */}
                        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 md:hidden">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-[#68C400]/10 rounded-lg flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#68C400]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-amigoBold text-[#68C400]">Our Mission</h2>
                            </div>
                            <p className="text-gray-600">
                                To unite and empower the Malayalee Muslim community in North America by fostering
                                social, cultural, and religious harmony, promoting personal growth, and supporting
                                collective well-being through collaborative initiatives, education, and community service.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;