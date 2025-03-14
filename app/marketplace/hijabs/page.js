"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaGlobe, FaInstagram, FaShoppingCart } from 'react-icons/fa';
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

export default function HijabsPage() {
    // State for carousel
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Carousel images
    const hijabImages = [
        "/nayabh1.jpeg",
        "/nayabh2.jpeg",
        "/nayabh3.jpeg",
        "/nayabh4.jpeg",
        "/nayabh5.jpeg",
        "/nayabh6.jpeg",
        "/nayabh7.jpeg"
    ];

    // Set up carousel rotation every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === hijabImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Product categories
    const categories = [
        {
            id: 1,
            name: "Premium Hijabs",
            description: "Luxurious fabrics that drape beautifully and stay in place",
            image: "/nayabh2.jpeg"
        },
        {
            id: 2,
            name: "Hijab Accessories",
            description: "Pins, magnets, and accessories to perfect your hijab style",
            image: "/nayabh3.jpeg"
        },
        {
            id: 3,
            name: "Modest Apparel",
            description: "Complementary clothing designed with modest fashion in mind",
            image: "/nayabh5.jpeg"
        },
        {
            id: 4,
            name: "Seasonal Collections",
            description: "Special releases for different seasons and occasions",
            image: "/nayabh6.jpeg"
        }
    ];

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
                            Nayab Hijabs
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Premium Hijabs & Modest Fashion Accessories
                        </motion.p>
                    </div>
                </div>
            </motion.section>

            {/* Featured Content with Carousel */}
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
                            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl">
                                {/* Map through carousel images with animation */}
                                {hijabImages.map((image, index) => (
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
                                            alt={`Nayab Hijabs product image ${index + 1}`}
                                            className="rounded-xl"
                                        />
                                    </motion.div>
                                ))}

                                {/* Carousel indicators */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                                    {hijabImages.map((_, index) => (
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
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">About Nayab Hijabs</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Nayab Hijabs is dedicated to offering high-quality, stylish, and versatile hijabs that complement any look. Our products are crafted from premium fabrics that provide a luxurious feel, breathable comfort, and effortless draping.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed mt-4">
                                    Whether you're looking for everyday essentials or statement pieces for special occasions, our collection offers a range of colors, textures, and styles to suit your preferences. We also provide hijab accessories and complementary modest apparel.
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

                            <div className="flex flex-wrap gap-6">
                                <motion.a
                                    href="https://nayabhijabs.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaGlobe className="w-5 h-5 mr-3" />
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

                                <motion.a
                                    href="https://nayabhijabs.com/collections/all"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-primary text-white px-5 py-3 rounded-lg transition-colors shadow-md"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaShoppingCart className="w-5 h-5 mr-3" />
                                    <span className="font-medium">Shop Now</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Product Categories */}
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
                            Product Categories
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={staggerContainer}
                    >
                        {categories.map((category) => (
                            <motion.div
                                key={category.id}
                                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                                variants={fadeIn}
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                            >
                                <div className="relative h-56">
                                    <Image
                                        src={category.image}
                                        layout="fill"
                                        objectFit="cover"
                                        alt={category.name}
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-xl mb-3 text-gray-800">{category.name}</h3>
                                    <p className="text-gray-600">{category.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.section>

            {/* Features / Benefits */}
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
                            Why Choose Nayab
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Quality & Craftsmanship
                        </motion.h2>
                        <motion.p
                            className="text-xl text-gray-600 max-w-3xl mx-auto"
                            variants={fadeIn}
                        >
                            What sets our hijabs apart from the rest
                        </motion.p>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full mt-6"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <span className="text-2xl">🧵</span>
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Premium Fabrics</h3>
                            <p className="text-gray-600">
                                We use only the finest materials that offer comfort, breathability, and elegant draping.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <span className="text-2xl">🎨</span>
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Diverse Styles</h3>
                            <p className="text-gray-600">
                                From everyday basics to statement pieces, our collection offers variety for every occasion.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <span className="text-2xl">✨</span>
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Ethical Production</h3>
                            <p className="text-gray-600">
                                Our products are ethically made with care for both quality and the people who make them.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* How to Order Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 mb-12 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                        <div className="p-8 md:p-12">
                            <div className="text-center mb-10">
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">How to Order</h3>
                                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                    Follow these simple steps to place your order and receive your Nanmma member discount
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                                <motion.div
                                    className="relative"
                                    variants={fadeIn}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">1</div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Browse the Collection</h4>
                                    <p className="text-gray-600">
                                        Visit our website or Instagram page to explore our full range of hijabs and accessories.
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="relative"
                                    variants={fadeIn}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">2</div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Add to Cart</h4>
                                    <p className="text-gray-600">
                                        Select your favorite items and add them to your shopping cart on our website.
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="relative"
                                    variants={fadeIn}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mb-4">3</div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Apply Your Discount</h4>
                                    <p className="text-gray-600">
                                        Enter discount code <span className="font-bold">NANMMA15</span> at checkout to receive your exclusive member discount.
                                    </p>
                                </motion.div>
                            </div>

                            <div className="mt-12 text-center">
                                <motion.a
                                    href="https://nayabhijabs.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <FaShoppingCart className="mr-2" />
                                    <span>Shop Now</span>
                                </motion.a>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            <FooterNew />
        </div>
    );
}