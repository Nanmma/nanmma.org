// app/newsroom/story/[id]/page.jsx
"use client"

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

const NewsStory = ({ params }) => {
    const unwrappedParams = React.use(params);
    const storyId = parseInt(unwrappedParams.id);

    const newsItems = [
        {
            id: 1,
            image: "/news4.jpeg",
            month: "June",
            year: "2025",
            title: "NANMMA Charity Serves 150 Homeless at Reston Shelter",
            description: "NANMMA volunteers came together to prepare and serve meals for 150 homeless individuals at the Reston shelter.",
            fullStory: `Assalamu Alaikkum All. Thanks to all volunteers who came to prepare food at serve a meal kitchen and distribute at reston shelter on Jun 8th sponsored by nanmma charity. We have prepared food for 150 homeless. Thanks again to all volunteers.`,
            additionalImages: ["/news1.jpeg", "/news2.jpeg", "/news3.jpeg"]
        },
        {
            id: 2,
            image: "/abdusalam.png",
            month: "January",
            year: "2025",
            title: "NANMMA: Inspiring Dialogue with Dr. Abdussalam Ahmed",
            description: "NANMMA's board met with Dr. Abdussalam Ahmed to explore collaborations in education and community development.",
            fullStory: `Meeting with Dr. Abdussalam Ahmed.

We are thrilled to share that the NANMMA Board had an engaging and fruitful discussion with Dr. Abdussalam Ahmed, a visionary leader and educationist, about exploring ways to work together for the betterment of our community. Dr. Abdussalam Ahmed, the Rector of Al Jamia Al Islamiya, Chairman of Knowledge World, and Vice Chairman of SAFI, brings unparalleled expertise and dedication to fostering education and societal development.

The discussion focused on aligning our efforts in mutually beneficial projects, combining NANMMA's mission of unity and progress with Dr. Abdussalam's extensive experience in education, media, and social advancement. This collaboration promises to unlock new opportunities and initiatives that will uplift our community in impactful ways.

We are optimistic that this partnership will pave the way for long-term progress and meaningful contributions to society. Stay tuned for updates as we take this collaboration forward to achieve shared goals for community enrichment.

Together, we can make a difference.`
        },
        {
            id: 3,
            image: "/award.jpeg",
            month: "May",
            year: "2025",
            title: "Congratulations to Huda Anikad – Frisco, TX",
            description: "NANMMA extends heartfelt congratulations to Huda Anikad of the Dallas Muslim community for receiving recognition for Outstanding Academic Excellence from President Donald Trump.",
            fullStory: `Congratulations to Huda Anikad – Frisco, TX

On behalf of NANMMA, we extend our heartfelt congratulations to Huda Anikad of the Dallas Muslim community (DFWMM) for receiving recognition for Outstanding Academic Excellence from President Donald Trump.

Your hard work, dedication, and achievements are an inspiration to our entire community. We are proud to celebrate your success and look forward to seeing your continued impact in the years ahead.

This recognition not only highlights Huda's exceptional academic performance but also showcases the excellence within our community. Such achievements strengthen our collective pride and demonstrate the positive contributions of Muslim Americans to society.

We commend Huda for this well-deserved honor and encourage all community members to continue striving for excellence in their respective fields.`,
            additionalImages: ["/certificate.jpg"]
        },
    ];

    const story = newsItems.find(item => item.id === storyId);

    if (!story) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-primary mb-4">Story not found</h1>
                    <Link
                        href="/newsroom"
                        className="text-primary hover:text-blue-700"
                    >
                        Return to Newsroom
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                <div className="mb-8">
                    <Link
                        href="/newsroom"
                        className="text-primary hover:text-blue-700 font-medium inline-flex items-center"
                    >
                        ← Back to Newsroom
                    </Link>
                </div>

                <article className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-96 object-cover object-top"
                    />

                    <div className="p-8">
                        <div className="text-primary mb-2">
                            {story.month} {story.year}
                        </div>

                        <h1 className="text-4xl font-bold text-primary mb-6">
                            {story.title}
                        </h1>

                        <div className="prose max-w-none">
                            <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                {story.fullStory}
                            </p>
                        </div>

                        {/* Additional Images */}
                        {story.additionalImages && story.additionalImages.length > 0 && (
                            <div className="mt-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {story.additionalImages.map((image, index) => (
                                        <img
                                            key={index}
                                            src={image}
                                            alt={`Additional image ${index + 1}`}
                                            className="w-full h-64 object-cover rounded-lg shadow-md"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <Link
                                href="/newsroom"
                                className="text-primary hover:text-blue-700 font-medium"
                            >
                                ← Back to Newsroom
                            </Link>
                        </div>
                    </div>
                </article>
            </div>
            <FooterNew />
        </div>
    );
};

export default NewsStory;