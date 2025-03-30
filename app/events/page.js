// pages/index.js
"use client"

import Head from 'next/head';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";

export default function Home() {
    // URLs for the Google Forms
    const conventionFormUrl = "https://forms.gle/VGsyFWqFVPjgCB8g8";
    const kidsFormUrl = "https://forms.gle/mDgKgezwTq6weXjT8";
    const zakathQuestionsFormUrl = "https://docs.google.com/forms/d/1ffw5dLmokd1suaS3Vb3YvBJ9FILoUYQUrUYwa5VAXU8/edit";
    const zakathMeetingLink = "https://us06web.zoom.us/j/87956087403";
    const triviaRegistrationLink = "/events/trivia"; // Placeholder link for trivia registration

    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <style jsx global>{`
                /* Basic image styles - no filters */
                .conventionImage, .kidsImage, .ramadanGiftImage, .zakathImage, .triviaImage, .mehendiImage, .embassyImage {
                    object-fit: cover;
                }
            `}</style>
            <Head>
                <title>NANMMA Ramadan Events 2025</title>
                <meta name="description" content="NANMMA Ramadan Convention and Kids Program Registration" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <Navbar />

            <motion.header
                className="pt-32 md:pt-24 pb-12 px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container mx-auto text-center">
                    <motion.h1
                        className="text-primary font-amigoBold text-4xl md:text-6xl mb-2"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        NANMMA Events
                    </motion.h1>
                    <motion.div
                        className="h-1 w-24 bg-primary mx-auto my-6"
                        initial={{ width: 0 }}
                        animate={{ width: 96 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    />
                    <motion.p
                        className="text-gray-700 text-xl max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Join us for enriching spiritual events this blessed month of Ramadan
                    </motion.p>
                </div>
            </motion.header>

            <main className="container mx-auto px-6 pb-20">
                <motion.div
                    className="max-w-6xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {/* Embassy Event - LATEST EVENT */}
                    <motion.div
                        className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-l-4 border-primary"
                        variants={fadeInUp}
                    >
                        <div className="absolute top-4 right-4 bg-primary text-white text-xs px-3 py-1 rounded-full font-medium z-10">
                            LATEST EVENT
                        </div>
                        <div className="md:flex md:flex-row">
                            <div className="md:w-1/2 relative h-64 md:h-auto">
                                <Image
                                    src="/embassy.jpg"
                                    alt="Embassy at Your Doorstep - A Consular Camp"
                                    layout="fill"
                                    objectFit="cover"
                                    className="embassyImage"
                                />
                            </div>
                            <div className="md:w-1/2 p-8 md:p-10">
                                <div className="flex items-center mb-6">
                                    <motion.div
                                        className="h-10 w-2 bg-primary mr-4"
                                        initial={{ height: 0 }}
                                        whileInView={{ height: 40 }}
                                        viewport={{ once: true }}
                                    />
                                    <h2 className="text-primary font-amigoBold text-3xl">Embassy at Your Doorstep</h2>
                                </div>

                                <p className="text-gray-700 mb-6">A Consular Camp offering Indian passport and visa services</p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium">Saturday, April 12th, 2025</p>
                                            <p className="text-gray-600 text-sm">10:00 AM - 3:00 PM</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium">Adams Center (Sterling) Community Hall</p>
                                            <p className="text-gray-600 text-sm">46903 Sugarland Rd, Sterling, VA 20164</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="font-semibold text-lg mb-4">Services Offered:</h3>
                                    <div className="grid grid-cols-2 gap-2">
                                        {[
                                            "Indian Passport",
                                            "Visa",
                                            "OCI (Overseas Citizenship of India)",
                                            "Renunciation",
                                            "Indian GEP (Global Entry Program)",
                                            "Applications and Attestations",
                                            "Power of Attorney"
                                        ].map((service, index) => (
                                            <div key={index} className="flex items-center bg-primary/5 p-3 rounded-lg">
                                                <svg className="h-4 w-4 text-primary mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span className="text-sm font-medium">{service}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-semibold text-lg mb-4">Contact Information:</h3>
                                    <div className="space-y-2 text-sm">
                                        <p>Syed Ashraf: <span className="font-medium">(571) 209-8999</span></p>
                                        <p>Iqbal Ismailwala: <span className="font-medium">(240) 463-5544</span></p>
                                        <p>Imtiaz Ahmed: <span className="font-medium">(202) 549-9175</span></p>
                                    </div>
                                </div>

                                <div className="text-sm text-gray-600 mb-6">
                                    <p><strong>Organizers:</strong> Embassy of India Washington DC & VFS Global in collaboration with Adams Civic Engagement (ACE)</p>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <a
                                        href="https://bit.ly/AdamsApr12"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block text-center py-3 px-6 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                    >
                                        Book Appointment
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Mehendi Competition - Now second event */}
                    <motion.div
                        className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
                        variants={fadeInUp}
                    >
                        <div className="md:flex md:flex-row">
                            <div className="md:w-1/2 relative h-64 md:h-auto">
                                <Image
                                    src="/mehandi.jpg"
                                    alt="NANMMA Mehendi Competition - Show off your henna art skills"
                                    layout="fill"
                                    objectFit="cover"
                                    className="mehendiImage"
                                />
                            </div>
                            <div className="md:w-1/2 p-8 md:p-10">
                                <div className="flex items-center mb-6">
                                    <motion.div
                                        className="h-10 w-2 bg-primary mr-4"
                                        initial={{ height: 0 }}
                                        whileInView={{ height: 40 }}
                                        viewport={{ once: true }}
                                    />
                                    <h2 className="text-primary font-amigoBold text-3xl">Sisters Mehendi Competition</h2>
                                </div>

                                <div className="mb-8">
                                    <div className="flex items-start mb-4">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium">Show Off Your Mehendi Skills!</p>
                                            <p className="text-gray-600 text-sm">Whether you're a beginner or a pro, this is your chance to shine!</p>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="font-semibold text-lg mb-4">Age Groups & Prizes:</h3>
                                <div className="grid grid-cols-1 gap-4 mb-8">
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

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">How to Participate:</p>
                                        <p className="text-gray-600 text-sm">Upload photos of your mehendi design through the form link below</p>
                                    </div>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <a
                                        href="/events/mehendi"
                                        className="block text-center py-3 px-6 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                    >
                                        Submit Your Design
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Ramadan Trivia Night */}
                    <motion.div
                        className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
                        variants={fadeInUp}
                    >
                        <div className="md:flex md:flex-row">
                            <div className="md:w-1/2 relative h-64 md:h-auto">
                                <Image
                                    src="/ramadan_trivia.jpeg"
                                    alt="NANMMA Ramadan Trivia Night - Test your Islamic knowledge"
                                    layout="fill"
                                    objectFit="cover"
                                    className="triviaImage"
                                />
                            </div>
                            <div className="md:w-1/2 p-8 md:p-10">
                                <div className="flex items-center mb-6">
                                    <motion.div
                                        className="h-10 w-2 bg-primary mr-4"
                                        initial={{ height: 0 }}
                                        whileInView={{ height: 40 }}
                                        viewport={{ once: true }}
                                    />
                                    <h2 className="text-primary font-amigoBold text-3xl">Ramadan Trivia Night</h2>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium">March 23, 2025</p>
                                            <p className="text-gray-600 text-sm">
                                                4:00 PM CST | Fun for all ages!
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <p className="font-medium">Virtual Event - Zoom</p>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Test Your Knowledge & Win Prizes!</p>
                                        <p className="text-gray-600 text-sm">Exciting gift card prizes for winners</p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-semibold text-lg mb-4">Prize Information:</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="bg-primary/5 p-4 rounded-lg text-center">
                                            <div className="text-2xl font-bold text-primary mb-1">$50</div>
                                            <div className="text-sm font-medium">1st Place</div>
                                        </div>
                                        <div className="bg-primary/5 p-4 rounded-lg text-center">
                                            <div className="text-2xl font-bold text-primary mb-1">$30</div>
                                            <div className="text-sm font-medium">2nd Place</div>
                                        </div>
                                        <div className="bg-primary/5 p-4 rounded-lg text-center">
                                            <div className="text-2xl font-bold text-primary mb-1">$20</div>
                                            <div className="text-sm font-medium">3rd Place</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Topics will include:</p>
                                        <p className="text-gray-600 text-sm">Ramadan traditions, Islamic history, Quranic knowledge, and more!</p>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Organized by:</p>
                                        <p className="text-gray-600 text-sm">NANMMA Youth Committee</p>
                                    </div>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <a
                                        href={triviaRegistrationLink}
                                        className="block text-center py-3 px-6 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                    >
                                        Register Now
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Zakath Event Card */}
                    <motion.div
                        className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
                        variants={fadeInUp}
                    >
                        <div className="md:flex md:flex-row">
                            <div className="md:w-1/2 relative h-64 md:h-auto">
                                <Image
                                    src="/latestEvent.jpg"
                                    alt="Zakath: Purpose and Practice - Islamic finance seminar"
                                    layout="fill"
                                    objectFit="cover"
                                    className="zakathImage"
                                />
                            </div>
                            <div className="md:w-1/2 p-8 md:p-10">
                                <div className="flex items-center mb-6">
                                    <motion.div
                                        className="h-10 w-2 bg-primary mr-4"
                                        initial={{ height: 0 }}
                                        whileInView={{ height: 40 }}
                                        viewport={{ once: true }}
                                    />
                                    <h2 className="text-primary font-amigoBold text-3xl">Zakath: Purpose and Practice</h2>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium">March 15, 2025</p>
                                            <p className="text-gray-600 text-sm">
                                                12 PM PT | 2 PM CT | 3 PM ET
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <p className="font-medium">Zoom Meeting</p>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Speaker: P. N. Abdurahman Abdullatheef</p>
                                        <p className="text-gray-600 text-sm">Islamic finance expert & trainer</p>
                                        <p className="text-gray-600 text-sm">BA & M.phil in Usulul fiqh, Kuwait University</p>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Questions about Zakat?</p>
                                        <p className="text-gray-600 text-sm">Submit them through the form below</p>
                                    </div>
                                </div>

                                <div className="flex items-start mb-6">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Organized by:</p>
                                        <p className="text-gray-600 text-sm">Wisdom North America & NANMMA</p>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="flex-1"
                                    >
                                        <a
                                            href={zakathMeetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block text-center py-3 px-6 bg-primary text-white font-medium rounded-lg shadow-lg transition"
                                        >
                                            Join Meeting
                                        </a>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="flex-1"
                                    >
                                        <a
                                            href={zakathQuestionsFormUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block text-center py-3 px-6 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg shadow transition"
                                        >
                                            Submit Questions
                                        </a>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>


                {/* Convention Card */}
                <motion.div
                    className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
                    variants={fadeInUp}
                >
                    <div className="md:flex md:flex-row">
                        <div className="md:w-1/2 relative h-64 md:h-auto">
                            <Image
                                src="/convention.jpg"
                                alt="NANMMA Ramadan Convention - Mosque at night"
                                layout="fill"
                                objectFit="cover"
                                className="conventionImage"
                            />
                        </div>
                        <div className="md:w-1/2 p-8 md:p-10">
                            <div className="flex items-center mb-6">
                                <motion.div
                                    className="h-10 w-2 bg-primary mr-4"
                                    initial={{ height: 0 }}
                                    whileInView={{ height: 40 }}
                                    viewport={{ once: true }}
                                />
                                <h2 className="text-primary font-amigoBold text-3xl">NANMMA 2025 Ramadan Convention</h2>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">March 8, 2025</p>
                                        <p className="text-gray-600 text-sm">2:00 PM EST</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <p className="font-medium">Zoom</p>
                                </div>
                            </div>

                            <h3 className="font-semibold text-lg mb-4">Distinguished Speakers:</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Imam Samyr El-Refaie</p>
                                        <p className="text-gray-600 text-sm">Imam at Millard Islamic Foundation, Omaha, NE</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">

                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Mufti Suhail</p>
                                        <p className="text-gray-600 text-sm">Resident Imam at Redmond, WA</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-700 mb-8">Don't miss this opportunity to gain valuable insights and prepare for a blessed Ramadan</p>

                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <a
                                    href={`/events/convention`}
                                    className="block text-center py-3 px-6 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                >
                                    Register Now
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Kids Program Card */}
                <motion.div
                    className="bg-white rounded-2xl shadow-xl overflow-hidden"
                    variants={fadeInUp}
                >
                    <div className="md:flex md:flex-row">
                        <div className="md:w-1/2 relative h-64 md:h-auto">
                            <Image
                                src="/kids.jpg"
                                alt="NANMMA Ramadan Kids Program - Children learning Quran"
                                layout="fill"
                                objectFit="cover"
                                className="kidsImage"
                            />
                        </div>
                        <div className="md:w-1/2 p-8 md:p-10">
                            <div className="flex items-center mb-6">
                                <motion.div
                                    className="h-10 w-2 bg-primary mr-4"
                                    initial={{ height: 0 }}
                                    whileInView={{ height: 40 }}
                                    viewport={{ once: true }}
                                />
                                <h2 className="text-primary font-amigoBold text-3xl">NANMMA Ramadan Kids Activities</h2>
                            </div>

                            <p className="text-gray-700 mb-6">
                                In partnership with <a href="https://meemacademia.com/" className="text-primary font-medium hover:underline">meem virtual learning</a>
                            </p>

                            <div className="mb-6">
                                <h3 className="font-semibold text-lg mb-4">Our sessions include:</h3>
                                <motion.div
                                    className="grid grid-cols-2 gap-3"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={{
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.1
                                            }
                                        }
                                    }}
                                >
                                    {[
                                        { icon: "📖", text: "Quran & Sunnah" },
                                        { icon: "❓", text: "Quiz Time" },
                                        { icon: "📚", text: "Storytelling" },
                                        { icon: "🎨", text: "Arts & Crafts" },
                                        { icon: "🎉", text: "Fun Activities" }
                                    ].map((item, index) => (
                                        <motion.div
                                            key={index}
                                            className="flex items-center bg-primary/5 p-3 rounded-lg"
                                            variants={{
                                                hidden: { opacity: 0, y: 10 },
                                                visible: { opacity: 1, y: 0 }
                                            }}
                                        >
                                            <span className="text-xl mr-2">{item.icon}</span>
                                            <span className="text-sm font-medium">{item.text}</span>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Every Saturday & Sunday</p>
                                        <p className="text-gray-600 text-sm">12 PM EST | 1-Hour Session</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Registration Fee: $25</p>
                                        <p className="text-gray-600 text-sm">NANMMA Discounted Fee: $15</p>
                                        <p className="text-gray-600 text-sm">Fee payment details will be sent separately to registered parents</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="bg-primary/10 p-2 rounded-full mt-1 mr-4">
                                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium">Deadline to register: Feb 25th</p>
                                        <p className="text-gray-600 text-sm">Limited seats per batch</p>
                                    </div>
                                </div>
                            </div>

                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <a
                                    href={`/events/kids`}
                                    className="block text-center py-3 px-6 bg-gradient-to-r from-primary to-primary text-white font-medium rounded-lg shadow-lg transition"
                                >
                                    Register Now
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Prison Inmates Program Card */}
                <motion.div
                    className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden"
                    variants={fadeInUp}
                >
                    <div className="md:flex md:flex-row">
                        <div className="md:w-1/2 relative h-64 md:h-auto">
                            <Image
                                src="/event.jpg"
                                alt="Special Ramadan Gift for Calipatria Prison Inmates"
                                layout="fill"
                                objectFit="cover"
                                className="ramadanGiftImage"
                            />
                        </div>
                        <div className="md:w-1/2 p-8 md:p-10">
                            <div className="flex items-center mb-6">
                                <motion.div
                                    className="h-10 w-2 bg-primary mr-4"
                                    initial={{ height: 0 }}
                                    whileInView={{ height: 40 }}
                                    viewport={{ once: true }}
                                />
                                <h2 className="text-primary font-amigoBold text-3xl">A Special Ramadan Gift</h2>
                            </div>

                            <p className="text-gray-700 mb-6">
                                To Calipatria Prison Inmates
                            </p>

                            <p className="text-gray-700 mb-8">Join us in bringing the blessings of Ramadan to those who need spiritual support</p>
                        </div>
                    </div>
                </motion.div>
            </main>

            <FooterNew />
        </div>
    );
}