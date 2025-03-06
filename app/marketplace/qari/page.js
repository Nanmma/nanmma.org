"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaWhatsapp, FaArrowLeft } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

// Animation variants
const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

export default function QariCubsPage() {
    // State for the Qari Cubs carousel
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Qari Cubs carousel images
    const qariCubsImages = [
        "/qari1.jpg",
        "/qari2.jpg",
        "/qari3.jpg",
        "/qari4.jpg",
        "/qari5.jpg"
    ];

    // Qari Cubs products
    const products = [
        {
            id: 1,
            name: "Islamic Activity Book",
            description: "Fun Islamic activities for children aged 4-8 years",
            image: "/qari1.jpg"
        },
        {
            id: 2,
            name: "Arabic Alphabet Cards",
            description: "Colorful cards to learn Arabic alphabet with pronunciation",
            image: "/qari2.jpg"
        },
        {
            id: 3,
            name: "Muslim Kids Journal",
            description: "Daily Islamic reflection journal for young Muslims",
            image: "/qari3.jpg"
        },
        {
            id: 4,
            name: "Islamic Storybook Collection",
            description: "Set of 5 beautifully illustrated Islamic stories",
            image: "/qari4.jpg"
        }
    ];

    // Set up carousel rotation every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === qariCubsImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Back to marketplace link */}
            <div className="max-w-7xl mx-auto pt-28 px-4 sm:px-6 lg:px-8">
                <Link href="/marketplace" className="inline-flex items-center text-primary hover:text-primary/80 font-medium">
                    <FaArrowLeft className="mr-2" />
                    Back to Marketplace
                </Link>
            </div>

            {/* Hero Section */}
            <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="relative pt-6 px-4 sm:px-6 lg:px-8 overflow-hidden"
            >
                <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center">
                        <motion.div
                            className="inline-block mb-3 px-4 py-1 bg-primary/10 text-primary font-medium rounded-full text-sm"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Nanmma Marketplace Partner
                        </motion.div>
                        <motion.h1
                            className="text-5xl font-amigoBold md:text-6xl font-bold text-primary mb-6 tracking-tight"
                            variants={fadeIn}
                        >
                            Qari Cubs
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Islamic Books & Activities for Children
                        </motion.p>
                    </div>
                </div>
            </motion.section>

            {/* Featured Content */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        className="grid md:grid-cols-5 gap-8 items-center"
                        variants={fadeIn}
                    >
                        <div className="md:col-span-2 relative">
                            {/* Carousel container */}
                            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
                                {/* Map through carousel images with animation */}
                                {qariCubsImages.map((image, index) => (
                                    <motion.div
                                        key={index}
                                        className="absolute inset-0"
                                        initial={{ opacity: 0 }}
                                        animate={{
                                            opacity: index === currentImageIndex ? 1 : 0,
                                            transition: { duration: 0.7 }
                                        }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <Image
                                            src={image}
                                            layout="fill"
                                            objectFit="cover"
                                            alt={`Qari Cubs product image ${index + 1}`}
                                            className="rounded-xl"
                                        />
                                    </motion.div>
                                ))}

                                {/* Carousel indicators */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                                    {qariCubsImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex
                                                ? "bg-white w-4"
                                                : "bg-white/50"
                                                }`}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">About Qari Cubs</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Qari Cubs specializes in creating engaging, high-quality Islamic educational resources that make learning fun and meaningful for children. Their thoughtfully designed products help develop a strong foundation in Islamic knowledge through interactive and enjoyable experiences.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed mt-4">
                                    Each product is carefully crafted to be both educational and entertaining, ensuring children remain engaged while learning important Islamic concepts, stories, and values.
                                </p>
                            </div>

                            <motion.div
                                className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-xl"
                                whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--color-primary), 0.15)" }}
                                transition={{ duration: 0.2 }}
                            >
                                <p className="text-lg font-semibold text-primary mb-1">
                                    Exclusive Nanmma Member Benefit
                                </p>
                                <p className="text-3xl font-bold text-gray-800">
                                    20% Discount on All Products
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Simply show your Nanmma membership to redeem this special offer
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-6">
                                <motion.a
                                    href="https://www.instagram.com/qaricubs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaInstagram className="w-5 h-5 mr-3" />
                                    <span className="font-medium">@qaricubs</span>
                                </motion.a>

                                <motion.a
                                    href="https://wa.me/14254657610"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaWhatsapp className="w-5 h-5 mr-3" />
                                    <span className="font-medium">+14254657610</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Products Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Our Collection
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Featured Products
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={fadeIn}
                    >
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                            >
                                <div className="relative h-64 w-full">
                                    <Image
                                        src={product.image}
                                        layout="fill"
                                        objectFit="cover"
                                        alt={product.name}
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-800 font-bold">{product.price}</span>
                                        <span className="text-primary text-sm font-medium">-20% for members</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="text-center mt-12">
                        <motion.a
                            href="https://www.instagram.com/qaricubs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium shadow-lg"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View Full Collection on Instagram
                        </motion.a>
                    </div>
                </div>
            </motion.section>

            <FooterNew />
        </div>
    );
}
