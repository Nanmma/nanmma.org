// app/events/[formType]/page.js
"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import React from 'react';
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";

export default function EventRegistrationPage({ params }) {
    const router = useRouter();
    const { formType } = React.use(params);
    const [formUrl, setFormUrl] = useState('');
    const [formTitle, setFormTitle] = useState('');

    useEffect(() => {
        if (formType === 'convention') {
            setFormUrl('https://forms.gle/VGsyFWqFVPjgCB8g8');
            setFormTitle('NANMMA Ramadan Convention Registration');
        } else if (formType === 'kids') {
            setFormUrl('https://forms.gle/mDgKgezwTq6weXjT8');
            setFormTitle('NANMMA Ramadan Kids Program Registration');
        } else if (formType === 'mehendi') {
            setFormUrl('https://docs.google.com/forms/d/e/1FAIpQLSex9aUBo3kq0a-DTgIGCPjYxszZ_Plvn-k5blDfymKyuH8Z5Q/viewform');
            setFormTitle('NANMMA Sisters Mehendi Competition');
        } else if (formType === 'trivia') {
            setFormUrl('/events/trivia'); // This should be updated with the actual trivia form URL
            setFormTitle('NANMMA Ramadan Trivia Night');
        }
    }, [formType]);

    // Animation variants
    const fadeIn = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.5 } }
    };

    // Convert Google Form URL to embedded format
    const getEmbedUrl = (url) => {
        if (!url) return '';
        // If it's already an embedded URL, return it
        if (url.includes('/viewform?embedded=true')) return url;

        // Convert regular Google Form URL to embedded version
        return url.replace('/viewform', '/viewform?embedded=true');
    };

    return (
        <>
            <Navbar />

            <motion.div
                className="container mx-auto px-6 pt-24 pb-16"
                initial="hidden"
                animate="visible"
                variants={fadeIn}
            >
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h1 className="text-primary font-amigoBold text-2xl md:text-3xl text-center">
                            {formTitle || 'Event Registration'}
                        </h1>
                    </div>

                    {formUrl ? (
                        <div className="w-full h-screen-75 min-h-[600px]">
                            <iframe
                                src={getEmbedUrl(formUrl)}
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                marginHeight="0"
                                marginWidth="0"
                                className="h-screen-75 min-h-[600px]"
                            >
                                Loading form...
                            </iframe>
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <p className="text-gray-600">Loading registration form...</p>
                        </div>
                    )}

                    <div className="p-6 border-t border-gray-200">
                        <button
                            onClick={() => router.push('/events')}
                            className="block w-full md:w-auto md:mx-auto text-center py-3 px-6 bg-primary text-white font-medium rounded-lg shadow-lg transition hover:bg-primary/90"
                        >
                            Back to Events
                        </button>
                    </div>
                </div>
            </motion.div>

            <FooterNew />
        </>
    );
}