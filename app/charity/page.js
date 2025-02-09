"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Heart, Users, Trophy } from 'lucide-react';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import Statistics from "@/components/Statistics"
import CharityRequestCTA from '@/components/Request';

const CharityPage = () => {
    const [hoveredStory, setHoveredStory] = useState(null);

    const featuredStories = [
        {
            title: "Dana's Journey to Education",
            content: "Born blind and partially deaf, Dana's determination led her to achieve what many thought impossible...",
            category: "Medical",
            impactNumber: "25",
            impactText: "cases supported",
            image: "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&w=800&q=80",
            icon: Heart,
            color: "bg-rose-500"
        },
        {
            title: "Building Dreams",
            content: "Working as a cleaner by day and studying by night, Jenya never gave up on her dream of a better home...",
            category: "Housing",
            impactNumber: "18",
            impactText: "families sheltered",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
            icon: Users,
            color: "bg-blue-500"
        },
        {
            title: "Hope in Emergency",
            content: "The Brave Emergency Team's swift response during the Wayanad landslide changed countless lives...",
            category: "Emergency",
            impactNumber: "2",
            impactText: "emergencies handled",
            image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
            icon: Trophy,
            color: "bg-amber-500"
        }
    ];

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-12 pt-24 bg-gray-50">
                <div className="text-center mb-12">
                    <motion.h1
                        className="lg:text-5xl text-4xl pt-5 font-amigoBold text-primary mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Stories of Impact
                    </motion.h1>
                    <motion.p
                        className="text-lg lg:text-xl text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Real stories. Real impact. Real change.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredStories.map((story, index) => (
                        <Link href="/charity/stories" key={story.title}>
                            <motion.div
                                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.2 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="relative h-64">
                                    <motion.img
                                        src={story.image}
                                        alt={story.title}
                                        className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all duration-300"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                                        <div className={`p-2 rounded-full ${story.color}`}>
                                            <story.icon className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="bg-white/90 text-gray-900 px-4 py-1 rounded-full text-sm font-medium">
                                            {story.category}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4 text-white">
                                        <h3 className="text-2xl font-bold mb-2">{story.title}</h3>
                                        <p className="text-sm text-gray-200 line-clamp-2">{story.content}</p>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-3xl font-bold text-primary">{story.impactNumber}</p>
                                            <p className="text-gray-600">{story.impactText}</p>
                                        </div>
                                        <motion.div
                                            className="bg-primary text-white p-3 rounded-full"
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                <motion.div
                    className="text-center mt-12"
                    whileHover={{ scale: 1.05 }}
                >
                    <Link href="/charity/stories" className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary/90 transition-colors">
                        Discover More Stories
                        <ChevronRight className="w-5 h-5 ml-2" />
                    </Link>
                </motion.div>
            </div>

            <Statistics />
            <CharityRequestCTA />
            <FooterNew />
        </div>
    );
};

export default CharityPage;