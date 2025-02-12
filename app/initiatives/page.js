"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

const Modal = ({ initiative, isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                >
                    <div className="relative">
                        <img
                            src={initiative.imageUrl}
                            alt={initiative.title}
                            className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="p-6">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mb-4">
                            {initiative.date}
                        </span>
                        <h3 className="text-2xl font-semibold mb-4">{initiative.title}</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {initiative.fullStory}
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const FullInitiativesPage = () => {
    const router = useRouter();
    const years = ["All", "2025", "2024", "2023"];
    const [activeYear, setActiveYear] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedInitiative, setSelectedInitiative] = useState(null);

    const initiatives = [
        {
            id: 3,
            date: '2025',
            title: 'Mental Health Support for Landslide Survivors',
            description: 'Supporting mental health recovery for Wayanad landslide survivors through professional counseling and medical assistance...',
            fullStory: 'Following the tragic Wayanad landslide on July 30, 2024, which claimed over 400 lives and left thousands injured, NANMMA has taken a vital step to address the mental health needs of survivors. In partnership with Dr. Moopens Medical College and People Care Health, this initiative focuses on providing systematic mental health screenings, counseling sessions with trained professionals, and access to essential medications.',
            imageUrl: 'https://images.unsplash.com/photo-1579600161224-cac5a2971069?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 6,
            date: '2025',
            title: 'Hyderali Shihab Thangal Academy for Civil Services',
            description: 'Empowering underprivileged students with civil service coaching, scholarships, and holistic support to shape future leaders...',
            fullStory: 'The Hyderali Shihab Thangal Academy for Civil Services, under KREA IAS, is committed to empowering students from economically and socially disadvantaged backgrounds. With a focus on bridging gaps in equity and opportunity, the academy offers tailored coaching, scholarships, and holistic development, including critical thinking and ethical leadership. This initiative consistently delivers exceptional results, inspiring marginalized youth to achieve their potential and serve the nation.',
            imageUrl: 'https://kreaias.com/wp-content/uploads/2023/05/krea-about-image-1.jpeg',
        },
        {
            id: 1,
            date: '2024',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, providing FREE specialized care to nearly 1,000+ individuals...',
            fullStory: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, we are proud to provide FREE specialized care to nearly 1,000+ individuals. Our comprehensive transportation service ensures that those in need can access vital medical care without any financial burden.',
            imageUrl: '/bus.png',
        },
        {
            id: 2,
            date: '2024',
            title: 'Daya Palliative Care (BET)',
            description: 'Brave Emergency Team (BET) under Daya Palliative care was on ground from day 1 With limited equipment and temps...',
            fullStory: 'The Brave Emergency Team (BET) under Daya Palliative care has been on the ground since day one, working tirelessly to provide essential care services. Despite initial challenges with limited equipment and temporary facilities, our dedicated team has made a significant impact.',
            imageUrl: '/daya.png',
        },
        {
            id: 4,
            date: '2023',
            title: 'Rebuilding Lives in Koottikkal',
            description: 'Providing homes to flood-affected Zakat-eligible families in Koottikkal, Kerala, to restore hope and stability...',
            fullStory: 'In 2023, NANMMA joined hands with ASER Foundation and Thanal to construct 10 homes for Zakat-eligible families in Koottikkal village, a flood-ravaged region of Kerala. Through generous donations and community support, this project offered a fresh start to families who lost everything, symbolizing hope and resilience. NANMMA remains deeply grateful to all who contributed to making this transformative initiative a reality.',
            imageUrl: 'https://plus.unsplash.com/premium_photo-1663133721947-c0f8201fbc75?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 5,
            date: '2023',
            title: 'Earth Day Challenge: Planting 10,000 Trees',
            description: "Empowering youth to raise funds for planting 10,000 trees in America's national forests, leaving a lasting legacy...",
            fullStory: "NANMMA conducted an Earth Day challenge in 2023, engaging youth to raise funds for planting 10,000 trees in national forests across America. Partnering with the National Forest Foundation, this initiative aimed to contribute to environmental restoration. NANMMA's outstanding efforts were recognized by the National Forest Foundation, and these trees will stand as a lasting symbol of hope and sustainability for generations to come.",
            imageUrl: 'https://plus.unsplash.com/premium_photo-1681140560806-928e8b9a9a20?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }
    ];

    const filteredInitiatives = initiatives.filter(initiative => {
        const matchesYear = activeYear === "All" || initiative.date === activeYear;
        const matchesSearch = initiative.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            initiative.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesYear && matchesSearch;
    });

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                <div className="text-center mb-4">
                    <button
                        onClick={() => router.push("/")}
                        className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Back
                    </button>
                </div>

                <Modal
                    initiative={selectedInitiative}
                    isOpen={!!selectedInitiative}
                    onClose={() => setSelectedInitiative(null)}
                />

                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-amigoBold text-primary text-center mb-8"
                >
                    Our Initiatives
                </motion.h2>

                {/* Search and Filter Section */}
                <div className="mb-8 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search initiatives..."
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {years.map((year) => (
                            <button
                                key={year}
                                onClick={() => setActiveYear(year)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                                    ${activeYear === year
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                                {year}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Initiatives Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    layout
                >
                    {filteredInitiatives.map((initiative, index) => (
                        <motion.div
                            key={initiative.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                        >
                            <div className="relative h-48">
                                <img
                                    src={initiative.imageUrl}
                                    alt={initiative.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <span className="absolute bottom-3 left-3 text-white px-3 py-1 rounded-full bg-black/30 text-sm">
                                    {initiative.date}
                                </span>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{initiative.title}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-3">{initiative.description}</p>
                                <button
                                    onClick={() => setSelectedInitiative(initiative)}
                                    className="text-primary font-medium hover:underline"
                                >
                                    Read full story
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {filteredInitiatives.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No initiatives found matching your criteria
                    </div>
                )}
            </div>
            <FooterNew />
        </div>
    );
};

export default FullInitiativesPage;