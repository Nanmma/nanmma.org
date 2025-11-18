"use client"

import React, { useState } from 'react';
import { AlertCircle, Play, X } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

const NewsroomComponent = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    const newsItems = [
        {
            id: 1,
            image: "/news4.jpeg",
            month: "June",
            year: "2025",
            title: "NANMMA Charity Serves 150 Homeless at Reston Shelter",
            description: "Assalamu Alaikkum All. Thanks to all volunteers who came to prepare food at serve a meal kitchen and distribute at reston shelter on Jun 8th sponsored by nanmma charity. We have prepared food for 150 homeless. Thanks again to all volunteers.",
        },
        {
            id: 2,
            image: "/abdusalam.png",
            month: "January",
            year: "2025",
            title: "NANMMA: Inspiring Dialogue with Dr. Abdussalam Ahmed",
            description: "NANMMA's board engaged in a productive discussion with Dr. Abdussalam Ahmed, exploring collaborations in education, media, and community development to drive meaningful change.",
        },
        {
            id: 3,
            image: "/award.jpeg",
            month: "May",
            year: "2025",
            title: "Congratulations to Huda Anikad – Frisco, TX",
            description: "NANMMA extends heartfelt congratulations to Huda Anikad of the Dallas Muslim community for receiving recognition for Outstanding Academic Excellence from President Donald Trump.",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                {/* Header Section */}
                <header className="mb-12 text-center">
                    <h1 className="text-6xl font-amigoBold text-primary mb-2">Newsroom</h1>
                    <p className="text-gray-600">Welcome to our NANMMA Newsroom! Stay updated on our latest collaborations, initiatives, and community impact</p>
                </header>

                {/* Featured Article */}
                {/* Featured Article */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
                    <div className="md:flex">
                        <div className="md:w-1/2 relative aspect-video bg-black">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="w-full h-full relative group cursor-pointer block"
                            >
                                <img
                                    src="/sir.jpeg"
                                    alt="NANMMA Webinar: SIR in Kerala"
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                        <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                                    </div>
                                </div>
                            </button>
                        </div>
                        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                            <div className="text-primary mb-2">November 2025</div>
                            <h2 className="text-2xl font-bold text-primary mb-4">
                                NANMMA Webinar: SIR in Kerala - What Visa & GC Holders Should Know
                            </h2>
                            <p className="text-gray-600 mb-6">
                                NANMMA Webinar: SIR in Kerala - What Visa & GC Holders Should Know. Featuring Haris Beeran MP. Nov 16, 2025.
                            </p>
                            <div>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="bg-primary text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors inline-block"
                                >
                                    Watch Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="bg-gray-50 rounded-lg p-8 mb-12">
                    <div className="max-w-xl mx-auto text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to Our Newsletter</h3>
                        <p className="text-gray-600 mb-6">
                            Get monthly insights and updates delivered directly to your inbox
                        </p>
                        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-primary text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                        {subscribed && (
                            <div className="mt-4 flex items-center justify-center text-green-600">
                                <AlertCircle className="w-5 h-5 mr-2" />
                                <span>Thank you for subscribing!</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-48 object-cover object-top"
                            />
                            <div className="p-6">
                                <div className="text-primary mb-2">{item.month} {item.year}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    {item.description}
                                </p>
                                <Link
                                    href={`/newsroom/story/${item.id}`}
                                    className="text-primary hover:text-blue-700 font-medium"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <FooterNew />

            {/* Video Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
                    <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-white hover:text-black transition-colors"
                            aria-label="Close modal"
                        >
                            <X className="w-6 h-6" />
                        </button>
                        <iframe
                            src="https://www.youtube.com/embed/Vw41OEpiu3k?autoplay=1"
                            title="NANMMA Webinar"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewsroomComponent;