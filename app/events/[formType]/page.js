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
    const formType = React.use(params).formType;
    const [formUrl, setFormUrl] = useState('');
    const [formTitle, setFormTitle] = useState('');
    const [isLoading, setIsLoading] = useState(true);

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

        setTimeout(() => {
            setIsLoading(false);
        }, 500);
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

    // Render the specialized Mehendi competition page with all details
    if (formType === 'mehendi') {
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
                        <div className="p-6 border-b border-gray-200 bg-primary/5">
                            <h1 className="text-primary font-amigoBold text-2xl md:text-3xl text-center mb-3">
                                NANMMA Sisters Mehendi Competition
                            </h1>
                            <p className="text-center text-gray-600">Show off your Mehendi skills and win exciting prizes!</p>
                        </div>

                        <div className="p-6 md:p-8">
                            <div className="mb-8">
                                <h2 className="text-xl font-bold text-primary mb-4 flex items-center">
                                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                    Submission Requirements
                                </h2>
                                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                    <li>Only one entry per person is accepted. Multiple entries from the same person will be disqualified.</li>
                                    <li>Participants must apply mehandi on the palm or dorsal side of the hand.</li>
                                    <li>Participants can apply mehandi on their own hand or any other person's hand. But it should be their own original design and recent work.</li>
                                    <li>Length of design should be till mid arm.</li>
                                    <li>Mehandi done on paper or practice board would be disqualified.</li>
                                    <li>Mehandi tattoo stickers are not eligible for entry.</li>
                                    <li>Images submitted must be clearly visible and should not be edited. Any alteration done to the image will render it to be disqualified.</li>
                                    <li>No changes can be made once an entry is submitted.</li>
                                    <li>Submission must not include any logos or signatures of identity.</li>
                                    <li>Must submit a short video clip (5-10 sec) of Mehendi design along with the pictures.</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h2 className="text-xl font-bold text-primary mb-4 flex items-center">
                                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Submission Process
                                </h2>
                                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                    <li>Submit the form below with all required information and media.</li>
                                    <li>Only entries received on or before <span className="font-semibold">30th March 2025 12 AM PST</span> will be considered.</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h2 className="text-xl font-bold text-primary mb-4 flex items-center">
                                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    Judging Process
                                </h2>
                                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                    <li>All entries will be reviewed by a panel of judges selected by NANMMA Faith & Family.</li>
                                    <li>Judges may remain anonymous to the community.</li>
                                    <li>The designs will be judged based on artistic merit and creativity within the respective categories.</li>
                                    <li>The jury is the ultimate arbiter of the evaluation standards.</li>
                                    <li>The winners will be notified by email/phone/WhatsApp and prizes will be announced within 2 weeks.</li>
                                    <li>Keep an eye out for the announcement of these amazing prizes!</li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h2 className="text-xl font-bold text-primary mb-4 flex items-center">
                                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Reminder: Age Groups & Prizes
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                                    <div className="bg-primary/5 p-4 rounded-lg">
                                        <h4 className="font-semibold mb-2">14 & Below</h4>
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$100</div>
                                                <div className="text-xs font-medium">1st Place</div>
                                            </div>
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$50</div>
                                                <div className="text-xs font-medium">2nd Place</div>
                                            </div>
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$25</div>
                                                <div className="text-xs font-medium">3rd Place</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-primary/5 p-4 rounded-lg">
                                        <h4 className="font-semibold mb-2">15 & Above</h4>
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$100</div>
                                                <div className="text-xs font-medium">1st Place</div>
                                            </div>
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$50</div>
                                                <div className="text-xs font-medium">2nd Place</div>
                                            </div>
                                            <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                                <div className="text-lg font-bold text-primary mb-1">$25</div>
                                                <div className="text-xs font-medium">3rd Place</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-6 mt-6">
                                <h2 className="text-xl font-bold text-primary mb-4 text-center">Ready to Submit Your Design?</h2>

                                <div className="w-full bg-gray-50 rounded-lg border p-4 shadow-sm">
                                    {isLoading ? (
                                        <div className="flex justify-center items-center p-6">
                                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                                        </div>
                                    ) : (
                                        <iframe
                                            src={getEmbedUrl(formUrl)}
                                            width="100%"
                                            height="700px"
                                            frameBorder="0"
                                            marginHeight="0"
                                            marginWidth="0"
                                        >
                                            Loading form...
                                        </iframe>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-200 bg-gray-50">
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

    // For other event forms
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

                    {isLoading ? (
                        <div className="flex justify-center items-center p-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        </div>
                    ) : formUrl ? (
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
                            <p className="text-gray-600">Registration form not available.</p>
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