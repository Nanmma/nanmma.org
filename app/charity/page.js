"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChevronRight, Heart, Users, Trophy, Youtube, Share2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import Statistics from "@/components/Statistics"
import CharityRequestCTA from '@/components/Request';

const CharityPage = () => {
    const [hoveredStory, setHoveredStory] = useState(null);
    const router = useRouter();

    // Handle scroll to section when page loads with a hash
    useEffect(() => {
        // Check if we're in the browser environment
        if (typeof window !== 'undefined') {
            // Get the hash from the URL
            const hash = window.location.hash;

            // If there's a hash and the element exists, scroll to it
            if (hash) {
                // Use a small timeout to ensure the page is fully loaded
                setTimeout(() => {
                    const element = document.querySelector(hash);
                    if (element) {
                        element.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }, 100);
            }
        }
    }, []);

    // Function to handle sharing the video section URL
    const shareVideoSection = (e) => {
        e.preventDefault();

        // Create the URL with the hash
        const url = `${window.location.origin}${window.location.pathname}#inspiring-stories`;

        // Use the Web Share API if available
        if (navigator.share) {
            navigator.share({
                title: 'NANMMA - Inspiring Student Story',
                text: 'Watch this inspiring story of a student supported by NANMMA.',
                url: url,
            })
                .catch((error) => console.log('Error sharing:', error));
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(url)
                .then(() => {
                    // You could add a toast notification here
                    alert('Link copied to clipboard!');
                })
                .catch(err => {
                    console.error('Could not copy text: ', err);
                });
        }
    };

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

            {/* Inspiring Video Section */}
            <div id="inspiring-stories" className="max-w-7xl mx-auto px-4 py-16 bg-white scroll-mt-24">
                <motion.div
                    className="text-center mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2 className="text-4xl font-amigoBold text-primary mb-4">Watch Our Impact</h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        See how your support creates lasting change in students' lives
                    </p>
                </motion.div>

                <motion.div
                    className="rounded-2xl shadow-xl overflow-hidden"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="aspect-w-16 aspect-h-9">
                        <iframe
                            className="w-full h-[300px] md:h-[500px]"
                            src="https://www.youtube.com/embed/VFwmkEFtAII?si=7og_Q-7JU7f0YmVQ"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="bg-white p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-rose-100 p-2 rounded-full">
                                <Youtube className="w-5 h-5 text-rose-600" />
                            </div>
                            <span className="text-sm font-medium text-rose-600">Featured Story</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">A Student's Journey to Success</h3>
                        <p className="mt-3 text-gray-700">
                            This inspiring story showcases how NANMMA's support helps students overcome financial barriers
                            to education. Through compassionate giving, we provide not just tools for learning, but hope for
                            a brighter future and the opportunity to achieve their full potential.
                        </p>

                        {/* Testimonial from Former President */}
                        <div className="mt-8 border-t pt-8 border-gray-200">
                            <div className="bg-gradient-to-r from-blue-50 to-rose-50 rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center mb-4">
                                    <div className="h-10 w-1 bg-primary rounded-full mr-3"></div>
                                    <h4 className="text-xl font-bold text-primary">Message from Muhammad Shaphy</h4>
                                </div>
                                <p className="text-gray-600 italic mb-4 text-sm">Former Executive President, NANMMA</p>

                                <div className="space-y-4 text-gray-700">
                                    <p>
                                        Assalamu Alaikum
                                    </p>
                                    <p>
                                        When the landslide happened in Wayanad, we were all trying our own ways to help those who were affected. When the case of Shimron was brought to my attention, initially I thought it was another Kerala student struggling to make tuition payments in America. Then I talked to him. His story was very unique.
                                    </p>
                                    <p>
                                        His mother was busy taking care of his father, who was suffering from stage 4 cancer at the time, and also caring for his disabled younger sister. Despite his personal challenges, he focused on his studies and providing for his family. At the tender age of 17, he was not only a top student and a skilled programmer, but he also started a company that offers tech services to clients. I found him to be extraordinarily talented with the potential to become someone special.
                                    </p>
                                    <p>
                                        When he got admission to the USA for his undergraduate studies, he was mostly covered by scholarships and a part-time job, but there was still a gap in a small portion of his tuition. When the landslide happened in Wayanad, he was visiting his family. Fortunately, they were not at their home that night, but their home and entire property were wiped out, leaving the family with nothing. He was facing a difficult decision at that moment. He was prepared to abandon his education to stay back and support his family.
                                    </p>
                                    <p>
                                        When I brought his case to Rizwan and the NANMMA team, NANMMA reviewed his case and offered to support his education. That brought life back into the family. Alhamdulillah. He returned to continue his studies while his mother continued to care for his father and sister. Recently, his father passed away. May Allah (SWT) have mercy on him.
                                    </p>
                                    <p>
                                        Once he was back in the US, the NANMMA team continued to follow up with him to ensure his emotional well-being. Aboo and the NEMM community visited him and provided comfort. He felt that there was a community that cared about him, and he wanted to be part of it. Every charity request may be a case in our system, but it is much more than that. It is the dream and livelihood of a family. In Shimron's case, I pray that he grows to a level where he makes our community proud. Insha Allah
                                    </p>
                                    <p className="font-medium">
                                        My appeal is not just to donate to NANMMA. My request is to be part of a community—a community that cares for each other. Visit when there is a need, give a hug to comfort them, and lift them when they fall. This is what our community is all about. NANMMA is the platform that connects us. Be part of it in whatever way you can. Jazakum Allah Khair.
                                    </p>
                                </div>

                                <div className="mt-6 flex justify-end">
                                    <div className="text-right">
                                        <p className="font-semibold text-primary">Muhammad Shaphy</p>
                                        <p className="text-sm text-gray-600">Former Executive President, NANMMA</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Second Video Section */}
                <motion.div
                    className="mt-16 rounded-2xl shadow-xl overflow-hidden"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="aspect-w-16 aspect-h-9">
                        <video
                            className="w-full h-[300px] md:h-[500px] object-cover"
                            controls
                            preload="metadata"
                        >
                            <source src="/charity-video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div className="bg-white p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-100 p-2 rounded-full">
                                <Youtube className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-sm font-medium text-blue-600">Impact Story</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Amina's New Home: A Dream Realized</h3>
                        <p className="mt-3 text-gray-700">
                            Follow Amina's inspiring journey as NANMMA's community comes together to build her family
                            a new home. This heartwarming story showcases how collective compassion and support can
                            transform lives, providing not just shelter, but dignity, hope, and a foundation for a
                            brighter future. Witness the power of community in action as dreams become reality.
                        </p>
                    </div>
                </motion.div>

            </div>

            <Statistics />
            <CharityRequestCTA />
            <FooterNew />
        </div>
    );
};

export default CharityPage;