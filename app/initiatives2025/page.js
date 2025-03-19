"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, Heart, Home, Book, Brain, Code } from 'lucide-react';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import { useEffect } from "react";




const NanmmaInitiativesPage = () => {

    const [selectedStory, setSelectedStory] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (initiative) => {
        setSelectedStory(initiative);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = 'unset';
    };

    useEffect(() => {
        if (window.location.hash) {
            const id = window.location.hash.substring(1);
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
    }, [])

    const initiatives = [
        {
            title: "Supporting Single Mothers",
            content: "Building 3 homes for Zakat eligible single mothers. Every brick, every dollar, every prayer counts. Let's build not just houses, but homes filled with love and hope.",
            fullStory: "Building 3 homes for Zakat eligible single mothers. Every brick, every dollar, every prayer counts. Let's build not just houses, but homes filled with love and hope. NANMMA is committed to providing secure housing for single mothers who are raising children on their own. These brave women face unique challenges in our society, and stable housing is crucial for their well-being and that of their children. Each home costs approximately $15K to build, and we aim to complete 3 homes for a total of $45,000. Your Zakat contributions directly fund these projects, with 100% of donations going to construction costs. We work with local contractors and consider the specific needs of each family to ensure the homes are suitable for their circumstances. Through this initiative, we've already helped several families achieve stability and renewed hope for their futures.",
            category: "Housing",
            image: "/images/initiatives/single-mothers.jpg",
            icon: Home,
            color: "bg-amber-500",
            linkTo: "/initiatives/housing"
        },
        {
            title: "Student Support Program",
            content: "Empowering education, one student at a time. Help bright, deserving students who are at the brink of losing their educational opportunities due to financial constraints.",
            category: "Education",
            image: "/images/initiatives/education.jpg",
            icon: Book,
            color: "bg-blue-500",
            linkTo: "/initiatives/education"
        },
        {
            title: "Medical Aid Provision",
            content: "Every year, countless families struggle to afford life-saving treatments and essential medical care. Your Zakat can save lives!",
            category: "Medical",
            image: "/images/initiatives/medical.jpg",
            icon: Heart,
            color: "bg-green-500",
            linkTo: "/initiatives/medical"
        },
        {
            title: "Family Housing Support",
            content: "Every family deserves a safe and secure home. We're launching an initiative to provide homes for zakat-eligible families in need.",
            category: "Housing",
            image: "/images/initiatives/housing.jpg",
            icon: Home,
            color: "bg-orange-500",
            linkTo: "/initiatives/housing"
        },
        {
            title: "Wayanad Mental Health Study",
            content: "Long-term Mental Health Consequences of Landslides - A Community based Pre And Post-test Interventional study among the Individuals affected by the disaster in Wayanad District.",
            category: "Mental Health",
            image: "/images/initiatives/mental-health.jpg",
            icon: Brain,
            color: "bg-teal-500",
            linkTo: "/initiatives/mental-health"
        },
        {
            title: "KOKOS.AI Technology Education",
            content: "Bringing innovation to backward communities in Kerala. Introducing Artificial Intelligence (AI) and Robotics education to students from underserved communities.",
            category: "Technology",
            image: "/images/initiatives/tech-education.jpg",
            icon: Code,
            color: "bg-cyan-500",
            linkTo: "/initiatives/technology"
        }
    ];

    const projectsSummary = [
        {
            title: "Debt Relief",
            icon: "💰",
            description: "Assisted 5 individuals/families in overcoming financial burdens."
        },
        {
            title: "Education",
            icon: "📚",
            description: "Sponsored 4 students, including a student from Wayanad and another to continue their 2nd year at Harvard."
        },
        {
            title: "Medical Assistance",
            icon: "🏥",
            description: "Provided support for 28 medical cases, ensuring essential care and treatment."
        },
        {
            title: "Livelihood",
            icon: "💼",
            description: "Supported 2 individuals/families in achieving financial independence."
        },
        {
            title: "Shelter",
            icon: "🏠",
            description: "Helped 17 individuals/families secure safe housing, including building 3 homes for single mothers."
        }
    ];

    const partnerships = [
        {
            name: "SHAMA'A Foundation",
            description: "Empowering Women - A powerful partnership for a better future. Supporting underprivileged women navigating life alone.",
            image: "/images/partnerships/shamaa.jpg"
        },
        {
            name: "NCF",
            description: "Empowering Special Needs Children - Every child deserves love, care, and opportunities to thrive.",
            image: "/images/partnerships/ncf.jpg"
        },

        {
            name: "KOKOS.AI",
            description: "Bringing innovation to backward communities in Kerala. Introducing Artificial Intelligence and Robotics education to underserved communities.",
            image: "/images/partnerships/kokos-ai.jpg"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Section */}
            <motion.div
                className="relative bg-gradient-to-r from-primary/90 to-primary pt-24 h-96 flex items-center justify-center overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute inset-0 bg-black opacity-30"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ duration: 1 }}
                    />
                </div>
                <div className="container mx-auto px-4 z-10 text-center">
                    <motion.h1
                        className="text-4xl lg:text-6xl font-amigoBold text-white mb-6"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Serve Together, Thrive Together
                    </motion.h1>
                    <motion.p
                        className="text-xl lg:text-2xl text-white mb-8"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        For a Better Tomorrow
                    </motion.p>
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                    >
                        <Link
                            href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                            className="inline-flex items-center px-6 py-3 bg-white text-primary rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Donate Now
                            <ChevronRight className="w-5 h-5 ml-2" />
                        </Link>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Tagline */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-amigoBold text-primary mb-4">Our Initiatives</h2>
                    <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                        NANMMA is committed to making a meaningful impact in our communities through various initiatives focused on education, housing, medical assistance, and more.
                    </p>
                </motion.div>

                {/* Initiatives Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 md:mb-16">
                    {initiatives.map((initiative, index) => (
                        <motion.div
                            key={initiative.title}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl cursor-pointer"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -5 }}
                            onClick={() => openModal(initiative)}
                        >
                            <div className="relative h-48">
                                <div className="absolute inset-0 bg-gray-400">
                                    {initiative.image ? (
                                        <img
                                            src={initiative.image}
                                            alt={initiative.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900"></div>
                                    )}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                <div className="absolute top-4 left-4 flex items-center space-x-2">
                                    <div className={`p-2 rounded-full ${initiative.color}`}>
                                        {/* <initiative.icon className="w-5 h-5 text-white" /> */}
                                    </div>
                                    <span className="bg-white/90 text-gray-900 px-4 py-1 rounded-full text-sm font-medium">
                                        {initiative.category}
                                    </span>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <h3 className="text-xl font-bold mb-1">{initiative.title}</h3>
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="text-gray-600 mb-4 line-clamp-3">{initiative.content}</p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-2xl font-bold text-primary">{initiative.impactNumber}</p>
                                        <p className="text-sm text-gray-600">{initiative.impactText}</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openModal(initiative);
                                            }}
                                            className="bg-gray-200 text-gray-700 p-3 rounded-full hover:bg-gray-300 transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                        <Link
                                            href={initiative.linkTo}
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <motion.div
                                                className="bg-primary text-white p-3 rounded-full"
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </motion.div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Past Initiative Video Showcase */}
                <motion.div
                    className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    id='video'

                >
                    <h2 className="text-2xl sm:text-3xl font-amigoBold text-primary mb-4 sm:mb-6 text-center">Making Dreams a Reality</h2>
                    <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-6 text-center">
                        Watch how your generous donations transform lives - a glimpse into our house building initiative for families in need.
                    </p>
                    <div className="relative rounded-xl overflow-hidden w-full max-w-4xl mx-auto aspect-video">
                        <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/SyMMGdi4Vj4"
                            title="NANMMA Building Initiative"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </motion.div>

                {/* Projects Summary */}
                <motion.div
                    className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <h2 className="text-2xl sm:text-3xl font-amigoBold text-primary mb-6 sm:mb-8 text-center">Projects Summary</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {projectsSummary.map((project, index) => (
                            <motion.div
                                key={project.title}
                                className="bg-gray-50 rounded-xl p-6 text-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
                                whileHover={{ y: -5, backgroundColor: "#f8f9fa" }}
                            >
                                <div className="text-4xl mb-3">{project.icon}</div>
                                <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                                <p className="text-gray-600">{project.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Partnerships */}
                <motion.div
                    className="mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <h2 className="text-2xl sm:text-3xl font-amigoBold text-primary mb-6 sm:mb-8 text-center">Our Partnerships</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {partnerships.map((partnership, index) => (
                            <motion.div
                                key={partnership.name}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="h-48 relative">
                                    {partnership.image ? (
                                        <img
                                            src={partnership.image}
                                            alt={partnership.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center">
                                            <span className="text-gray-600 text-xl font-semibold">{partnership.name.charAt(0)}</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-primary mb-3">{partnership.name}</h3>
                                    <p className="text-gray-600">{partnership.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="bg-gradient-to-r from-primary/90 to-primary rounded-2xl shadow-lg p-6 sm:p-10 text-center text-white"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    <h2 className="text-2xl sm:text-3xl font-amigoBold mb-4">Join Us in Making a Difference</h2>
                    <p className="text-base sm:text-lg mb-6 max-w-3xl mx-auto">
                        Every contribution, whether big or small, helps us continue our mission of serving communities and changing lives. Together, we can build a better tomorrow.
                    </p>
                    <Link
                        href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                        className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary rounded-full text-base sm:text-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                        Donate Now
                        <ChevronRight className="w-5 h-5 ml-2" />
                    </Link>
                </motion.div>
            </div>

            <FooterNew />

            {/* Story Modal */}
            {isModalOpen && selectedStory && (
                <motion.div
                    className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeModal}
                >
                    <motion.div
                        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative h-48 sm:h-64 md:h-72">
                            {selectedStory.image ? (
                                <img
                                    src={selectedStory.image}
                                    alt={selectedStory.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900"></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            <div className="absolute top-4 right-4">
                                <button
                                    onClick={closeModal}
                                    className="bg-white/10 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                                <div className="flex items-center space-x-2 mb-2">
                                    <div className={`p-2 rounded-full ${selectedStory.color}`}>
                                        <selectedStory.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="bg-white/90 text-gray-900 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-medium">
                                        {selectedStory.category}
                                    </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">{selectedStory.title}</h2>
                            </div>
                        </div>

                        <div className="p-4 sm:p-6 md:p-8">
                            <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none">
                                <p>{selectedStory.fullStory || selectedStory.content}</p>

                                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div>
                                        <p className="text-3xl sm:text-4xl font-bold text-primary">{selectedStory.impactNumber}</p>
                                        <p className="text-gray-600">{selectedStory.impactText}</p>
                                    </div>

                                    <div>
                                        <Link
                                            href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                                            className="inline-flex items-center px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                                        >
                                            <span>Donate</span>
                                            <ChevronRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default NanmmaInitiativesPage;