"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaWhatsapp, FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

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

export default function AbayasPage() {
    const collectionImages = [
        {
            id: 1,
            src: "/images/marketplace/luna-dots.jpg",
            title: "Luna Dots Abaya",
            description: "Soft organza and chiffon double-layer abaya in kaftan style",
            price: "USD 110"
        },
        {
            id: 2,
            src: "/images/marketplace/camoflair.jpg",
            title: "Camoflair",
            description: "Pure cotton kaftan-style abaya with subtle paisleys – breathable and natural",
            price: "USD 80"
        },
        {
            id: 3,
            src: "/images/marketplace/ethereal-ink.jpg",
            title: "Ethereal Ink",
            description: "Airy floral piece designed to keep you cool and stylish all summer",
            price: "USD 80"
        },
        {
            id: 4,
            src: "/images/marketplace/french-lace-pink.jpg",
            title: "Powder Pink French Lace Abaya",
            description: "Double-layered with Swarovski stone embellishments and matching Sheila",
            price: "USD 205"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto pt-28 px-4 sm:px-6 lg:px-8">
                <Link href="/marketplace" className="inline-flex items-center text-primary hover:text-primary/80 font-medium">
                    <FaArrowLeft className="mr-2" />
                    Back to Marketplace
                </Link>
            </div>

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
                            By Nasmiya Shabnam
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Summer 2025 Collection – Luxe, Modest & Breathable
                        </motion.p>
                    </div>
                </div>
            </motion.section>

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
                            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/Shabnam.jpg"
                                    layout="fill"
                                    objectFit="cover"
                                    objectPosition="top"
                                    alt="By Nasmiya Shabnam - Summer 2025 collection"
                                    className="rounded-xl"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">About the Brand</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    By Nasmiya Shabnam brings forward its Summer 2025 line – a perfect blend of breathable elegance and handcrafted luxury. Featuring chiffon, crushed organza, and soft suede satin, each piece reflects the designer's love for detail and modern modest fashion.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed mt-4">
                                    Whether you're looking for a light kaftan-style abaya or a full embellished evening look, this collection offers sophistication, ease, and timeless charm.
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

                            <div className="flex flex-wrap gap-6">
                                <motion.a
                                    href="https://www.instagram.com/bynasmiyashabnam"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3 }}
                                >
                                    <FaInstagram className="w-5 h-5 mr-3" />
                                    <span className="font-medium">@bynasmiyashabnam</span>
                                </motion.a>

                                <motion.a
                                    href="https://wa.me/971552237453"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3 }}
                                >
                                    <FaWhatsapp className="w-5 h-5 mr-3" />
                                    <span className="font-medium">+971 55 223 7453</span>
                                </motion.a>

                                <motion.a
                                    href="https://drive.google.com/file/d/1IhhplbF8Wvm9B7BHZC3f6sPFG28JA38R/view?usp=sharing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3 }}
                                >
                                    <FaExternalLinkAlt className="w-4 h-4 mr-3" />
                                    <span className="font-medium">Catalog PDF</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Designer Bio Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <motion.h3
                                    className="text-3xl font-bold text-gray-800 mb-6"
                                    variants={fadeIn}
                                >
                                    About the Designer
                                </motion.h3>
                                <motion.p
                                    className="text-lg text-gray-600 leading-relaxed mb-6"
                                    variants={fadeIn}
                                >
                                    Nasmiya Shabnam is a Dubai-based designer with a passion for creating modest wear that doesn't compromise on style. With over 5 years of experience in the fashion industry, she combines traditional values with contemporary aesthetics.
                                </motion.p>
                                <motion.p
                                    className="text-lg text-gray-600 leading-relaxed"
                                    variants={fadeIn}
                                >
                                    Her designs have been featured in multiple modest fashion shows across the Gulf region, and her brand has built a reputation for quality craftsmanship and attention to detail.
                                </motion.p>
                            </div>
                            <div className="relative">
                                <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                                    <Image
                                        src="/nasmiya.jpg"
                                        layout="fill"
                                        objectFit="cover"
                                        alt="Designer Nasmiya Shabnam"
                                        className="rounded-xl"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-6">
                                        <h4 className="text-white font-bold text-xl">Nasmiya Shabnam</h4>
                                        <p className="text-white/80">Fashion Designer</p>
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full -z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Order Process Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <motion.span
                            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-3"
                            variants={scaleIn}
                        >
                            How to Order
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Simple Ordering Process
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Browse the Collection</h3>
                            <p className="text-gray-600">
                                Explore our full collection on Instagram or view our catalog PDF to find designs you love.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Contact via WhatsApp</h3>
                            <p className="text-gray-600">
                                Send us a message with your selection, size requirements, and mention your Nanmma membership for the discount.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Receive Your Order</h3>
                            <p className="text-gray-600">
                                Your custom-made abaya will be crafted with care and delivered to your location within 2-3 weeks.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            <FooterNew />
        </div>
    );
}