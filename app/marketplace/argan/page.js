"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaWhatsapp } from 'react-icons/fa';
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

export default function ArganOilPage() {
    // Benefits of argan oil
    const benefits = [
        {
            id: 1,
            title: "Moisturizes Skin",
            description: "Deeply hydrates and nourishes skin without leaving a greasy residue",
            icon: "💧"
        },
        {
            id: 2,
            title: "Conditions Hair",
            description: "Adds shine and reduces frizz while repairing damaged hair",
            icon: "✨"
        },
        {
            id: 3,
            title: "Anti-Aging",
            description: "Rich in antioxidants that help prevent and reduce signs of aging",
            icon: "🌱"
        },
        {
            id: 4,
            title: "100% Natural",
            description: "Cold-pressed and free from preservatives or artificial additives",
            icon: "🌿"
        }
    ];

    // Usage instructions
    const usageInstructions = [
        {
            id: 1,
            title: "For Face",
            steps: [
                "Apply 2-3 drops to clean, slightly damp skin",
                "Gently massage in circular motions",
                "Can be used morning and night"
            ]
        },
        {
            id: 2,
            title: "For Hair",
            steps: [
                "Work a small amount between palms",
                "Apply to mid-lengths and ends of damp or dry hair",
                "Use as a pre-shampoo treatment by applying to hair 30 minutes before washing"
            ]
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
                            Rabi's Argan Oil
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={fadeIn}
                        >
                            Natural Beauty Solution for Face & Hair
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
                                <h3 className="text-3xl font-bold text-gray-800 mb-4">About Rabi's Argan Oil</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Rabi's Argan Oil (60 ml) is an authentic Moroccan beauty oil that's cold-pressed and free from preservatives. This versatile natural oil provides exceptional benefits for both face and hair care.
                                </p>
                                <p className="text-lg text-gray-600 leading-relaxed mt-4">
                                    Known as "liquid gold" for its golden color and valuable properties, argan oil is rich in essential fatty acids, vitamin E, and antioxidants that nourish and protect both skin and hair.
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

                            <div className="flex flex-wrap gap-6">
                                <motion.a
                                    href="https://wa.me/14165080094"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center bg-white hover:bg-gray-50 text-gray-700 hover:text-primary border border-gray-200 px-5 py-3 rounded-lg transition-colors shadow-sm"
                                    whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <FaWhatsapp className="w-5 h-5 mr-3" />
                                    <span className="font-medium">Order via WhatsApp</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Benefits Section */}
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
                            Why Choose Rabi's
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            Benefits of Argan Oil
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
                        {benefits.map((benefit) => (
                            <motion.div
                                key={benefit.id}
                                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                                variants={fadeIn}
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                            >
                                <div className="p-8">
                                    <div className="text-4xl mb-5">{benefit.icon}</div>
                                    <h3 className="font-bold text-xl mb-3">{benefit.title}</h3>
                                    <p className="text-gray-600">{benefit.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.section>

            {/* How to Use Section */}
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
                            Instructions
                        </motion.span>
                        <motion.h2
                            className="text-4xl font-bold text-gray-800 mb-4"
                            variants={fadeIn}
                        >
                            How To Use
                        </motion.h2>
                        <motion.div
                            className="h-1 w-16 bg-primary mx-auto rounded-full"
                            variants={fadeIn}
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {usageInstructions.map((instruction) => (
                            <motion.div
                                key={instruction.id}
                                className="bg-white p-8 rounded-xl shadow-lg relative"
                                variants={fadeIn}
                                whileHover={{ y: -5 }}
                            >
                                <h3 className="text-2xl font-bold mb-6 text-gray-800">{instruction.title}</h3>
                                <ol className="space-y-4">
                                    {instruction.steps.map((step, index) => (
                                        <li key={index} className="flex items-start">
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-0.5">
                                                <span className="text-primary font-medium text-sm">{index + 1}</span>
                                            </div>
                                            <span className="text-gray-700">{step}</span>
                                        </li>
                                    ))}
                                </ol>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Order CTA */}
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
                            <h3 className="text-3xl font-bold mb-4">Ready to Experience the Benefits?</h3>
                            <p className="text-xl mb-8 max-w-2xl mx-auto">
                                Order your bottle of Rabi's Argan Oil today and remember to mention you're a Nanmma member to receive your exclusive $5.00 discount!
                            </p>

                            <motion.a
                                href="https://wa.me/14165080094?text=I'm%20interested%20in%20Rabi's%20Argan%20Oil%20(NANMMA%20member)"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center bg-white text-primary px-8 py-4 rounded-lg font-medium shadow-lg"
                                whileHover={{ y: -3, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                            >
                                <FaWhatsapp className="w-5 h-5 mr-3" />
                                <span>Order via WhatsApp: +1 416 508 0094</span>
                            </motion.a>
                        </div>
                    </div>
                </div>
            </motion.section>

            <FooterNew />
        </div>
    );
}
