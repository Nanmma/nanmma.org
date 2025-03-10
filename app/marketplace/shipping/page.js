"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaGlobe, FaPhone, FaEnvelope } from 'react-icons/fa';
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

export default function ShippingServicesPage() {
    // Services offered
    const services = [
        {
            id: 1,
            title: "Document Shipping",
            description: "Fast and secure shipping of important documents worldwide",
            price: "Starting at $45",
            icon: "📄"
        },
        {
            id: 2,
            title: "Package Delivery",
            description: "Reliable shipping of packages up to 70 pounds",
            price: "Custom rates",
            icon: "📦"
        },
        {
            id: 3,
            title: "Express Service",
            description: "Priority handling with faster delivery times",
            price: "Premium rates",
            icon: "🚀"
        },
        {
            id: 4,
            title: "International Shipping",
            description: "Specialized in shipping to India, Pakistan, UAE, and more",
            price: "Varies by location",
            icon: "🌏"
        }
    ];

    // Destinations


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
                            Ship Indus & Courier Documents
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Reliable International Shipping Services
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
                            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/marketplace/shipping-service.jpg"
                                    layout="fill"
                                    objectFit="cover"
                                    alt="Ship Indus and Courier Documents shipping services"
                                    className="rounded-xl"
                                />
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-full -z-10"></div>
                        </div>

                        <div className="md:col-span-3 space-y-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">About the Service</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Ship Indus and Courier Documents provide reliable, economical international shipping solutions for documents, parcels, and packages. With decades of experience, they specialize in shipping to and from India, Pakistan, UAE, and many other countries worldwide.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed mt-4">
                                    Whether you need to send important documents, personal items, or business packages, they offer a range of services to meet your needs with competitive rates and excellent customer service.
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
                                    Special Discounted Rates
                                </p>
                                <p className="text-gray-600 mt-2">
                                    Mention "NANMMA" when speaking to an agent to receive your exclusive member discount
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-6">
                                <motion.a
                                    href="https://www.courierdocuments.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaGlobe className="w-5 h-5 mr-3" />
                                    <span className="font-medium">courierdocuments.com</span>
                                </motion.a>

                                <motion.a
                                    href="https://www.shipindus.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaGlobe className="w-5 h-5 mr-3" />
                                    <span className="font-medium">shipindus.com</span>
                                </motion.a>

                                <motion.a
                                    href="tel:18447446397"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaPhone className="w-5 h-5 mr-3" />
                                    <span className="font-medium">1-844-744-6397</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Services Section */}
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
                            Our Offerings
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Shipping Services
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
                        {services.map((service) => (
                            <motion.div
                                key={service.id}
                                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                                variants={fadeIn}
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                            >
                                <div className="p-8">
                                    <div className="text-4xl mb-5">{service.icon}</div>
                                    <h3 className="font-bold text-xl mb-3">{service.title}</h3>
                                    <p className="text-gray-600 mb-4">{service.description}</p>
                                    <div className="mt-auto">
                                        <div className="bg-primary/10 px-4 py-2 rounded-lg inline-block">
                                            <span className="font-medium text-primary">{service.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.section>

            {/* Destinations */}


            {/* How It Works Section */}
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
                            Process
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            How It Works
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Contact Us</h3>
                            <p className="text-gray-600">
                                Call, email, or visit our website to get a quote for your shipping needs.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Schedule Pickup</h3>
                            <p className="text-gray-600">
                                Schedule a pickup or drop off your items at one of our locations.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">We Ship It</h3>
                            <p className="text-gray-600">
                                Your package is processed and shipped through our secure network.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-white p-8 rounded-xl shadow-lg relative"
                            variants={fadeIn}
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">4</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-800 mt-4">Delivery</h3>
                            <p className="text-gray-600">
                                Your package is delivered to the destination with proof of delivery available.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Contact CTA */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeIn}
                className="py-12 px-4 sm:px-6 lg:px-8 mb-12 bg-gray-50"
            >
                <div className="max-w-5xl mx-auto">
                    <div className="bg-primary rounded-2xl shadow-xl overflow-hidden">
                        <div className="p-8 md:p-12 text-center text-white">
                            <h3 className="text-3xl font-bold mb-4">Ready to Ship?</h3>
                            <p className="text-xl mb-8 max-w-2xl mx-auto">
                                Contact us today and remember to mention you're a Nanmma member to receive your exclusive discount!
                            </p>

                            <div className="flex flex-wrap justify-center gap-6">
                                <motion.a
                                    href="tel:18447446397"
                                    className="flex items-center bg-white text-primary px-6 py-3 rounded-lg font-medium"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaPhone className="w-5 h-5 mr-3" />
                                    <span>1-844-744-6397</span>
                                </motion.a>

                                <motion.a
                                    href="mailto:info@shipindus.com"
                                    className="flex items-center bg-white text-primary px-6 py-3 rounded-lg font-medium"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaEnvelope className="w-5 h-5 mr-3" />
                                    <span>info@shipindus.com</span>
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
