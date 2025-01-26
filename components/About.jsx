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
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="max-w-7xl mx-auto"
            >
                {/* Header Section */}
                <motion.div variants={fadeIn} className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-amigoBold text-primary mb-6">
                        What We do
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        NANMMA (North American Network of Malayalee Muslim Associations) is a non-profit organization dedicated to enriching the lives of Malayalee Muslims across North America. Established in 2018 and headquartered in New Jersey, NANMMA fosters social, cultural, and religious unity within the community. Through collaborative initiatives, member engagement, and a commitment to service, NANMMA strives to create a supportive network that promotes inclusivity, personal growth, and community empowerment.
                    </p>
                </motion.div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    {/* Image Section */}
                    <motion.div
                        variants={fadeIn}
                        className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3"
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                            alt="NANMMA Community"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    </motion.div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 gap-6">
                        {features.map((feature, index) => (
                            <FeatureCard key={index} {...feature} index={index} />
                        ))}
                    </div>
                </div>

                {/* Vision & Mission Section */}
                <motion.div variants={fadeIn} className="grid md:grid-cols-2 gap-8">
                    {/* Vision Card */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-8 rounded-3xl bg-primary text-white relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                        <h2 className="text-3xl font-amigoBold mb-4">Our Vision</h2>
                        <p className="text-white/90 leading-relaxed">
                            To build a thriving, inclusive, and resilient Malayalee Muslim community in North America
                            that preserves cultural heritage, nurtures future generations, and serves as a model of
                            unity, compassion, and excellence.
                        </p>
                    </motion.div>

                    {/* Mission Card */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-8 rounded-3xl bg-primary text-white relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                        <h2 className="text-3xl font-amigoBold mb-4">Our Mission</h2>
                        <p className="text-white/90 leading-relaxed">
                            To unite and empower the Malayalee Muslim community in North America by fostering
                            social, cultural, and religious harmony, promoting personal growth, and supporting
                            collective well-being through collaborative initiatives, education, and community service.
                        </p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default About;