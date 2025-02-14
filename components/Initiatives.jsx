"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Update the Modal component to use fullStory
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
                        <p className="text-gray-600 leading-relaxed">
                            {initiative.fullStory}
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const InitiativesPreview = () => {
    const router = useRouter();
    const [selectedInitiative, setSelectedInitiative] = useState(null);

    // Featured initiatives (showing only 3 most recent/important ones)
    const featuredInitiatives = [
        {
            id: 3,
            date: '2025',
            title: 'Mental Health Support for Landslide Survivors',
            description: 'Supporting mental health recovery for Wayanad landslide survivors through professional counseling and medical assistance...',
            fullStory: 'Following the tragic Wayanad landslide on July 30, 2024, which claimed over 400 lives and left thousands injured, NANMMA has taken a vital step to address the mental health needs of survivors. In partnership with Dr. Moopens Medical College and People Care Health, this initiative focuses on providing systematic mental health screenings, counseling sessions with trained professionals, and access to essential medications.',
            imageUrl: 'https://images.unsplash.com/photo-1579600161224-cac5a2971069?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 1,
            date: '2024',
            title: 'Peace Valley Transportation Bus',
            fullStory: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, we are proud to provide FREE specialized care to nearly 1,000+ individuals. Our comprehensive transportation service ensures that those in need can access vital medical care without any financial burden.',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, providing FREE specialized care to nearly 1,000+ individuals...',
            imageUrl: '/bus.png',
        },
        {
            id: 4,
            date: '2023',
            title: 'Rebuilding Lives in Koottikkal',
            fullStory: 'In 2023, NANMMA joined hands with ASER Foundation and Thanal to construct 10 homes for Zakat-eligible families in Koottikkal village, a flood-ravaged region of Kerala. Through generous donations and community support, this project offered a fresh start to families who lost everything, symbolizing hope and resilience. NANMMA remains deeply grateful to all who contributed to making this transformative initiative a reality.',
            description: 'Providing homes to flood-affected Zakat-eligible families in Koottikkal, Kerala, to restore hope and stability...',
            imageUrl: 'https://plus.unsplash.com/premium_photo-1663133721947-c0f8201fbc75?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }
    ];

    // Modify InitiativeCard to open modal instead of navigation
    const InitiativeCard = ({ initiative, index }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            onClick={() => setSelectedInitiative(initiative)}
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={initiative.imageUrl}
                    alt={initiative.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white px-3 py-1 bg-primary/80 rounded-full text-sm">
                    {initiative.date}
                </span>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {initiative.title}
                </h3>
                <p className="text-gray-600 line-clamp-2 mb-4">
                    {initiative.description}
                </p>
            </div>
        </motion.div>
    );

    return (
        <section className="w-full px-4 py-16 bg-gray-50">
            <Modal
                initiative={selectedInitiative}
                isOpen={!!selectedInitiative}
                onClose={() => setSelectedInitiative(null)}
            />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-amigoBold text-primary mb-4"
                    >
                        Our Initiatives
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto"
                    >
                        Discover how we're making a difference in our community through various initiatives focused on education, healthcare, and social welfare.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {featuredInitiatives.map((initiative, index) => (
                        <InitiativeCard key={initiative.id} initiative={initiative} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                >
                    <button
                        onClick={() => router.push('/initiatives')}
                        className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors group"
                    >
                        View All Initiatives
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default InitiativesPreview;