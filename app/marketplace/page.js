"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

// Enhanced animation variants
const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1
        }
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

export default function Marketplace() {
    // State for the Qari Cubs carousel
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    // State for the Nayab Hijabs carousel
    const [currentNayabIndex, setCurrentNayabIndex] = useState(0);

    // Qari Cubs carousel images
    const qariCubsImages = [
        "/qari1.jpg",
        "/qari2.jpg",
        "/qari3.jpg",
        "/qari4.jpg",
        "/qari5.jpg"
    ];

    // Nayab Hijabs carousel images
    const nayabHijabsImages = [
        "/nayabh1.jpeg",
        "/nayabh2.jpeg",
        "/nayabh3.jpeg",
        "/nayabh4.jpeg",
        "/nayabh5.jpeg",
        "/nayabh6.jpeg",
        "/nayabh7.jpeg"
    ];

    // Set up carousel rotation every 5 seconds for Qari Cubs
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === qariCubsImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Set up carousel rotation every 5 seconds for Nayab Hijabs
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentNayabIndex((prevIndex) =>
                prevIndex === nayabHijabsImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Additional partners data (can be expanded or moved to a CMS)
    const partners = [
        {
            id: 1,
            name: "Modest Fashion",
            description: "Exclusive modest clothing and accessories featuring contemporary designs",
            discount: "10% off for members",
            image: "/images/marketplace/modest-fashion.jpg",
            comingSoon: true
        },
        {
            id: 2,
            name: "Halal Treats",
            description: "Artisanal halal sweets and confectionery made with premium ingredients",
            discount: "10% off for members",
            image: "/images/marketplace/halal-treats.jpg",
            comingSoon: true
        },
        {
            id: 3,
            name: "Handmade Crafts",
            description: "Locally made Islamic art and home decor crafted by skilled artisans",
            discount: "10% off for members",
            image: "/images/marketplace/handmade-crafts.jpg",
            comingSoon: true
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Section - Modernized with elegant typography and layout */}
            <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="relative  pt-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
            >
                {/* Abstract decorative elements */}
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
                            Exclusive Member Benefits
                        </motion.div>
                        <motion.h1
                            className="text-5xl font-amigoBold md:text-6xl font-bold text-primary mb-6 tracking-tight"
                            variants={fadeIn}
                        >
                            Nanmma Marketplace
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Discover curated products and services that align with our values, with exclusive discounts for our members.
                        </motion.p>
                    </div>
                </div>

                {/* Modern curved bottom design */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gray-50" style={{
                    clipPath: 'ellipse(55% 60% at 50% 100%)'
                }}></div>
            </motion.section>

            {/* Featured Partnership - Qari Cubs with Carousel - Refined visual presentation */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-6">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Featured Partner
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Qari Cubs
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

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
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">Islamic Books & Activities for Children</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Qari Cubs specializes in creating engaging, high-quality Islamic educational resources that make learning fun and meaningful for children. Their thoughtfully designed products help develop a strong foundation in Islamic knowledge through interactive and enjoyable experiences.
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

                            <div className="flex flex-wrap gap-6 mt-6">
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

                                <Link href="/marketplace/qari">
                                    <motion.div
                                        className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-sm"
                                        whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    >
                                        <span className="font-medium">View Details</span>
                                        <FaArrowRight className="w-4 h-4 ml-2" />
                                    </motion.div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Nasmiya Shabnam Featured Partnership */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-6">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Premium Partner
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            By Nasmiya Shabnam
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-5 gap-8 items-center"
                        variants={fadeIn}
                    >
                        <div className="md:col-span-2 relative">
                            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/Shabnam.jpg"
                                    layout="fill"
                                    objectFit="cover"
                                    objectPosition="top"
                                    alt="By Nasmiya Shabnam - Summer 2025 collection"
                                    className="rounded-xl"
                                />
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">Elegant Abayas & Modest Wear</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Based in Dubai, By Nasmiya Shabnam unveils a Summer 2025 collection that blends effortless elegance with breathable luxury. This season features soft organza, crushed fabrics, and suede satins designed to keep you cool, stylish, and modest in the summer heat.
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
                                    10% Discount on All Collections
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Mention your Nanmma membership when ordering to redeem this offer
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-6 mt-6">
                                <motion.a
                                    href="https://www.instagram.com/bynasmiyashabnam"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaInstagram className="w-5 h-5 mr-3" />
                                    <span className="font-medium">@bynasmiyashabnam</span>
                                </motion.a>

                                <motion.a
                                    href="https://wa.me/971552237453"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaWhatsapp className="w-5 h-5 mr-3" />
                                    <span className="font-medium">+971 55 223 7453</span>
                                </motion.a>

                                <Link href="/marketplace/abayas">
                                    <motion.div
                                        className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-sm"
                                        whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    >
                                        <span className="font-medium">View Details</span>
                                        <FaArrowRight className="w-4 h-4 ml-2" />
                                    </motion.div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>


            {/* Rabi's Argan Oil Featured Partnership */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-6">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Featured Partner
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Rabi's Argan Oil
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-5 gap-8 items-center"
                        variants={fadeIn}
                    >
                        <div className="md:col-span-2 relative">
                            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/Rabis.jpg"
                                    layout="fill"
                                    objectFit="cover"
                                    alt="Rabi's Argan Oil - Natural argan oil for face and hair"
                                    className="rounded-xl"
                                />
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">Natural Beauty Oil (60 ml)</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Authentically Moroccan, cold-pressed and preservative-free, Rabi's Argan Oil is a natural beauty solution for both face and hair. This premium quality oil provides deep nourishment and hydration, helping to restore skin elasticity and add shine to hair.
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
                                    $5.00 Off Regular Price
                                </p>
                                <div className="flex items-baseline mt-2">
                                    <p className="text-gray-600">
                                        Regular price:
                                    </p>
                                    <p className="text-gray-600 line-through ml-2">
                                        $30.00
                                    </p>
                                    <p className="text-lg font-semibold text-primary ml-3">
                                        $25.00 for members
                                    </p>
                                </div>
                            </motion.div>

                            <div className="flex flex-wrap gap-6 mt-6">
                                <motion.a
                                    href="https://wa.me/14165080094"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaWhatsapp className="w-5 h-5 mr-3" />
                                    <span className="font-medium">+1 416 508 0094</span>
                                </motion.a>

                                <Link href="/marketplace/argan">
                                    <motion.div
                                        className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-sm"
                                        whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    >
                                        <span className="font-medium">View Details</span>
                                        <FaArrowRight className="w-4 h-4 ml-2" />
                                    </motion.div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* SHIP INDUS / Courier Documents Featured Partnership */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-6">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Featured Partner
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            SHIP INDUS & Courier Documents
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-5 gap-8 items-center"
                        variants={fadeIn}
                    >
                        <div className="md:col-span-2 relative">
                            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/marketplace/shipping-service.jpg"
                                    layout="fill"
                                    objectFit="contain"
                                    alt="SHIP INDUS and Courier Documents shipping services"
                                    className="rounded-xl"
                                />
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">International Shipping Services</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Send documents and parcels internationally with reliable shipping services. SHIP INDUS and Courier Documents offer fast, economical, and reliable shipping between the USA, India, Pakistan, UAE, Canada, UK, and other countries worldwide. Send documents from USA starting at $45.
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
                                    Special Member Discounts
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Mention "NANMMA" when speaking to an agent to receive your exclusive member discount
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-6 mt-6">
                                <motion.a
                                    href="https://www.courierdocuments.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <span className="font-medium">courierdocuments.com</span>
                                </motion.a>

                                <motion.a
                                    href="https://www.shipindus.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <span className="font-medium">shipindus.com</span>
                                </motion.a>

                                <motion.a
                                    href="tel:18447446397"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <span className="font-medium">1-844-744-6397</span>
                                </motion.a>

                                <Link href="/marketplace/shipping">
                                    <motion.div
                                        className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-sm"
                                        whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    >
                                        <span className="font-medium">View Details</span>
                                        <FaArrowRight className="w-4 h-4 ml-2" />
                                    </motion.div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Nayab Hijabs Featured Partnership */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-6">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Featured Partner
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Nayab Hijabs
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-5 gap-8 items-center"
                        variants={fadeIn}
                    >
                        <div className="md:col-span-2 relative">
                            {/* Carousel container */}
                            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
                                {/* Map through carousel images with animation */}
                                {nayabHijabsImages.map((image, index) => (
                                    <motion.div
                                        key={index}
                                        className="absolute inset-0"
                                        initial={{ opacity: 0 }}
                                        animate={{
                                            opacity: index === currentNayabIndex ? 1 : 0,
                                            transition: { duration: 0.7 }
                                        }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <Image
                                            src={image}
                                            layout="fill"
                                            objectFit="cover"
                                            alt={`Nayab Hijabs product image ${index + 1}`}
                                            className="rounded-xl"
                                        />
                                    </motion.div>
                                ))}

                                {/* Carousel indicators */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                                    {nayabHijabsImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentNayabIndex(index)}
                                            className={`w-2 h-2 rounded-full transition-all ${index === currentNayabIndex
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
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">Premium Hijabs & Accessories</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Nayab Hijabs offers high-quality, stylish, and versatile pieces that complement any look. Crafted from premium fabrics, their hijabs provide a luxurious feel, breathable comfort, and effortless draping. The collection also includes accessories and apparel designed for the modern Muslim woman.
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
                                    Special Discount for Members
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Use discount code <span className="font-bold">NANMMA15</span> when ordering online to receive your exclusive discount
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-6 mt-6">
                                <motion.a
                                    href="https://nayabhijabs.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <span className="font-medium">nayabhijabs.com</span>
                                </motion.a>

                                <motion.a
                                    href="https://www.instagram.com/nayabhijabs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaInstagram className="w-5 h-5 mr-3" />
                                    <span className="font-medium">@nayabhijabs</span>
                                </motion.a>

                                <Link href="/marketplace/hijabs">
                                    <motion.div
                                        className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-sm"
                                        whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                    >
                                        <span className="font-medium">View Details</span>
                                        <FaArrowRight className="w-4 h-4 ml-2" />
                                    </motion.div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* More Marketplace Partners - Enhanced visual design */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-8">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            Growing Network
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            More from Our Marketplace
                        </motion.h2>
                        <motion.p
                            className="text-xl text-gray-600 max-w-3xl mx-auto"
                            variants={fadeIn}
                        >
                            Our marketplace is continuously expanding with partners that share our values and vision.
                        </motion.p>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full mt-6"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-3 gap-8"
                        variants={staggerContainer}
                    >
                        {partners.map((partner) => (
                            <motion.div
                                key={partner.id}
                                variants={fadeIn}
                                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-300"
                            >
                                <div className="relative h-56 w-full">
                                    <Image
                                        src={partner.image}
                                        layout="fill"
                                        objectFit="cover"
                                        alt={partner.name}
                                    />
                                    {partner.comingSoon && (
                                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                                            <div className="px-6 py-3 bg-white/20 rounded-full border border-white/30">
                                                <span className="text-white font-bold text-lg">Coming Soon</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{partner.name}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">{partner.description}</p>
                                    <div className="bg-primary/10 px-4 py-2 rounded-lg text-primary font-medium inline-block">
                                        {partner.discount}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.section>

            {/* Membership CTA - Modernized design */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-6xl mx-auto">
                    <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl shadow-2xl overflow-hidden">
                        <div className="md:flex">
                            <div className="md:w-1/2 p-12 md:p-16 text-white">
                                <h3 className="text-3xl md:text-4xl font-bold mb-6">Not a Member Yet?</h3>
                                <p className="text-xl mb-8 text-white/90 leading-relaxed">
                                    Join Nanmma today to access exclusive marketplace discounts, community events, and more!
                                </p>
                                <ul className="space-y-5 mb-8">
                                    <li className="flex items-start">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-white/30 flex items-center justify-center mr-3">
                                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-lg">20% off at Qari Cubs</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-white/30 flex items-center justify-center mr-3">
                                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-lg">10% off at By Nasmiya Shabnam</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-white/30 flex items-center justify-center mr-3">
                                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-lg">Special discounts at SHIP INDUS</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-white/30 flex items-center justify-center mr-3">
                                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-lg">Access to exclusive community events</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="md:w-1/2 bg-white p-12 md:p-16 flex items-center justify-center relative">
                                {/* Decorative element */}
                                <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 w-24 h-40 bg-white rounded-r-full"></div>

                                <div className="max-w-md w-full">
                                    <h4 className="text-3xl font-bold text-gray-800 mb-6">
                                        Join Our Community
                                    </h4>
                                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                        Becoming a member is easy! Fill out our membership form and unlock all the benefits of being part of the Nanmma community.
                                    </p>
                                    <motion.a
                                        href="/membership"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block text-center bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all w-full"
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <span className="flex items-center justify-center">
                                            Join Us Today
                                            <FaArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </motion.a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            <FooterNew />
        </div>
    );
}