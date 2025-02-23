import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';

const CharityRequestCTA = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image Section */}
                    <div className="relative h-64 lg:h-full">
                        <img
                            src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80"
                            alt="Community Support"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    {/* Content Section */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <HeartHandshake className="w-16 h-16 text-primary mx-auto" />
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Need Support?</h2>
                            <p className="text-lg text-gray-600 max-w-md mx-auto">
                                We're here to help those in need. Request assistance and we'll get back to you within 24-48 hours.
                            </p>

                            <Link href="/charity-request" className='inline-block bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300'>
                                <motion.a
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Request Charity
                                </motion.a>
                            </Link>

                            <p className="text-sm text-gray-500">
                                All requests are treated with complete confidentiality
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CharityRequestCTA;
