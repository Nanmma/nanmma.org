"use client"

import React, { useState } from 'react';
import Image from 'next/image';

const InitiativesGrid = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedInitiative, setSelectedInitiative] = useState(null);

    const initiatives = [
        {
            id: 1,
            date: 'April 15, 2025',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, Provide FREE specialized care to nearly 1,000+ individuals. Comprehensive...',
            fullStory: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, we are proud to provide FREE specialized care to nearly 1,000+ individuals. Our comprehensive transportation service ensures that those in need can access vital medical care without any financial burden. The Peace Valley Transportation Bus has become a symbol of hope and support in our community, bridging the gap between healthcare facilities and those who need them most. [Add more detailed content here...]',
            imageUrl: '/bus.png',
        },
        {
            id: 2,
            date: 'April 15, 2025',
            title: 'Daya palliative care (BET)',
            description: 'Brave emergency Team (BET) under Daya Palliative care was on ground from day 1 With limited equipment and temps...',
            fullStory: 'The Brave Emergency Team (BET) under Daya Palliative care has been on the ground since day one, working tirelessly to provide essential care services. Despite initial challenges with limited equipment and temporary facilities, our dedicated team has managed to make a significant impact in the community. [Add more detailed content here...]',
            imageUrl: '/daya.png',
        },
        // ... other initiatives
    ];

    const openModal = (initiative) => {
        setSelectedInitiative(initiative);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedInitiative(null);
        document.body.style.overflow = 'unset';
    };

    // Modal Component
    const Modal = ({ initiative, onClose }) => {
        if (!initiative) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
                <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="flex flex-col md:flex-row h-full">
                        {/* Image section */}
                        <div className="relative w-full md:w-1/2 h-[300px] md:h-auto">
                            <Image
                                src={initiative.imageUrl}
                                alt={initiative.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>

                        {/* Content section */}
                        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[60vh] md:max-h-[80vh]">
                            <p className="text-sm text-gray-500 mb-2">{initiative.date}</p>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{initiative.title}</h2>
                            <div className="prose prose-sm md:prose-base">
                                <p className="text-gray-600">{initiative.fullStory}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section className="w-full px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-amigoBold text-primary mb-4 sm:mb-0">
                        Our Initiatives
                    </h1>
                </div>

                {/* Initiatives Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {initiatives.map((initiative) => (
                        <div
                            key={initiative.id}
                            onClick={() => openModal(initiative)}
                            className="cursor-pointer group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden rounded-t-xl aspect-[4/3]">
                                <Image
                                    src={initiative.imageUrl}
                                    alt={initiative.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-4 sm:p-6">
                                <p className="text-sm text-gray-500 mb-2">
                                    {initiative.date}
                                </p>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                    {initiative.title}
                                </h3>
                                <p className="text-sm text-gray-600 line-clamp-3">
                                    {initiative.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {isModalOpen && (
                    <Modal
                        initiative={selectedInitiative}
                        onClose={closeModal}
                    />
                )}
            </div>
        </section>
    );
};

export default InitiativesGrid;