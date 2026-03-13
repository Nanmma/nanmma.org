"use client"

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const DonateDisplay = () => {
    const stats = [
        {
            number: "$100,000+",
            text: "Donated in 2025",
            icon: "💰"
        },
        {
            number: "1,000+",
            text: "Lives Impacted",
            icon: "❤️"
        },
        {
            number: "25+",
            text: "Medical Cases Supported",
            icon: "🏥"
        },
        {
            number: "18",
            text: "Families Housed",
            icon: "🏠"
        }
    ];

    return (
        <section className="relative w-full py-16 bg-gradient-to-br from-gray-50 to-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Content */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Left Side - Stats & CTA */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        {/* Heading */}
                        <div className="text-center lg:text-left">
                            <motion.span
                                className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                            >
                                Make An Impact Today
                            </motion.span>
                            <motion.h2
                                className="text-4xl md:text-5xl font-amigoBold text-primary mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                Your Generosity <br />
                                <span className="relative">
                                    Changes Lives
                                    <motion.div
                                        className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-red-500 to-primary"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "100%" }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4, duration: 0.6 }}
                                    />
                                </span>
                            </motion.h2>
                            <motion.p
                                className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                NANMMA invites you to join hands in transforming lives through your generous contributions. Every donation helps us provide education, build homes, support medical needs, and create sustainable futures.
                            </motion.p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-white rounded-xl p-5 shadow-lg border border-gray-100"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
                                >
                                    <div className="text-3xl mb-2">{stat.icon}</div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</h3>
                                    <p className="text-gray-600">{stat.text}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Donate Button */}
                        <motion.div
                            className="flex flex-wrap justify-center lg:justify-start gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            <a
                                href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl text-lg"
                            >
                                Donate Now
                            </a>
                            <Link
                                href="/donate"
                                className="px-8 py-4 bg-white text-primary border border-primary rounded-full font-medium hover:bg-gray-50 transition-all text-lg"
                            >
                                Learn More
                            </Link>
                        </motion.div>

                        {/* Tax Deductible Notice */}
                        <motion.div
                            className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.7 }}
                        >
                            <p className="text-gray-600 flex items-center gap-2">
                                <span className="text-primary text-xl">🏆</span>
                                <span><span className="font-bold">NANMMA Inc.</span> is a registered <span className="font-bold">501(c)(3) nonprofit organization</span>. Your donations are <span className="font-bold">tax-deductible</span>.</span>
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Side - Images */}
                    <div className="w-full lg:w-1/2">
                        <div className="grid grid-cols-2 gap-4 relative">
                            <motion.div
                                className="col-span-2"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl">
                                    <Image
                                        src="/home-donate.jpg"
                                        alt="NANMMA Donation Impact"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <p className="text-sm font-medium">Changing lives through</p>
                                        <p className="text-xl font-bold">Community Support</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                                    <Image
                                        src="/medical-support.jpeg"
                                        alt="Medical Support"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-3 left-3 text-white">
                                        <p className="text-xs font-medium">Healthcare</p>
                                        <p className="text-sm font-bold">Medical Support</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                                    <Image
                                        src="/ele-house.jpeg"
                                        alt="Housing Assistance"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-3 left-3 text-white">
                                        <p className="text-xs font-medium">Shelter</p>
                                        <p className="text-sm font-bold">Housing Assistance</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Testimonial */}
                        <motion.div
                            className="mt-4 bg-white p-5 rounded-xl shadow-lg border-l-4 border-primary"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            <p className="italic text-gray-600 mb-2">
                                "The support I received from NANMMA during my medical crisis changed my life. I couldn't have afforded my treatment without their help."
                            </p>
                            <p className="font-medium text-right">— Sarah K., Medical Support Recipient</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DonateDisplay;
