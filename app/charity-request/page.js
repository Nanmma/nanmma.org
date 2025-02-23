"use client"

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import FooterNew from "@/components/FooterNew";
import Navbar from "@/components/Navbar";
import { HeartHandshake, ArrowLeft } from 'lucide-react';

const CharityRequestPage = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="pt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <div className="mb-6">
                    <Link href="/charity">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            Back to Charity
                        </motion.div>
                    </Link>
                </div>

                <div className="bg-white rounded-3xl overflow-hidden shadow-xl mb-12">
                    <div className="p-8 lg:p-12 flex flex-col items-center text-center">
                        <HeartHandshake className="w-16 h-16 text-primary mx-auto mb-6" />
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Request Assistance</h2>
                        <p className="text-lg text-gray-600 max-w-md mx-auto mb-8">
                            Please fill out the form below. We treat all requests with complete confidentiality and will respond within 24-48 hours.
                        </p>
                    </div>

                    <div className="px-4 sm:px-6 pb-12">
                        <div className="w-full rounded-xl overflow-hidden bg-white">
                            <iframe
                                src="https://docs.google.com/forms/d/e/1FAIpQLSeuzumGc2lCmmc9RoT7WekuOxrXZ5X1mOdtZjUWzXe-3apfkw/viewform?embedded=true"
                                className="w-full h-screen md:min-h-[800px]"
                                frameBorder="0"
                                marginHeight="0"
                                marginWidth="0"
                            >
                                Loading form...
                            </iframe>
                        </div>
                    </div>
                </div>
            </main>

            <FooterNew />
        </div>
    );
};

export default CharityRequestPage;