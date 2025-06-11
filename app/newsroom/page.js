"use client"

import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

const NewsroomComponent = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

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
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
                    <div className="md:flex">
                        <div className="md:w-1/2">
                            <img
                                src="/news4.jpeg"
                                alt="NANMMA Charity volunteers serving food at Reston shelter"
                                className="w-full h-96 md:h-96 object-cover object-top"
                            />
                        </div>
                        <div className="md:w-1/2 p-6 md:p-8">
                            <div className="text-primary mb-2">June 2025</div>
                            <h2 className="text-2xl font-bold text-primary mb-4">
                                NANMMA Charity Serves 150 Homeless at Reston Shelter
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Assalamu Alaikkum All. Thanks to all volunteers who came to prepare food at serve a meal kitchen and distribute at reston shelter on Jun 8th sponsored by nanmma charity. We have prepared food for 150 homeless. Thanks again to all volunteers.
                            </p>
                            <Link
                                href="/newsroom/story/1"
                                className="bg-primary text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors inline-block"
                            >
                                Read More
                            </Link>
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
        </div>
    );
};

export default NewsroomComponent;