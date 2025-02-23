'use client'

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import FooterNew from "@/components/FooterNew";
import Navbar from "@/components/Navbar";
import { UserPlus, ArrowLeft } from 'lucide-react';

const MembershipPage = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="pt-24 max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <div className="mb-6">
                    <Link href="/">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            Back to Home
                        </motion.div>
                    </Link>
                </div>

                <div className="bg-white rounded-3xl overflow-hidden shadow-xl mb-12">
                    <div className="p-8 lg:p-12 flex flex-col items-center text-center">
                        <UserPlus className="w-16 h-16 text-primary mx-auto mb-6" />
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Join Our Community</h2>
                        <p className="text-lg text-gray-600 max-w-md mx-auto mb-8">
                            Join us in our mission to empower Malayalee Muslim Families and Students in the US. Fill out the form below to become a member.
                        </p>
                    </div>

                    <div className="px-4 sm:px-6 pb-12">
                        <div className="w-full rounded-xl overflow-hidden bg-white">
                            <iframe
                                src="https://docs.google.com/forms/d/e/1FAIpQLSdc7K2Y4HP06QO27lw1Ogmrhfwtwfl79cE80IBBRxvZI-BKew/viewform?embedded=true"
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

export default MembershipPage;