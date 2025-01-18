import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const InitiativesGrid = () => {
    const initiatives = [
        {
            id: 1,
            date: 'April 15, 2025',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, Provide FREE specialized care to nearly 1,000+ individuals. Comprehensive...',
            imageUrl: '/bus.png',
            link: '/initiatives/peace-valley'
        },
        {
            id: 2,
            date: 'April 15, 2025',
            title: 'Daya palliative care (BET)',
            description: 'Brave emergency Team (BET) under Daya Palliative care was on ground from day 1 With limited equipment and temps...',
            imageUrl: '/daya.png',
            link: '/initiatives/daya-palliative'
        },
        {
            id: 3,
            date: 'April 15, 2025',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, Provide FREE specialized care to nearly 1,000+ individuals. Comprehensive...',
            imageUrl: '/bus.png',
            link: '/initiatives/peace-valley'
        },
        {
            id: 4,
            date: 'April 15, 2025',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, Provide FREE specialized care to nearly 1,000+ individuals. Comprehensive...',
            imageUrl: '/disc.png',
            link: '/initiatives/peace-valley'
        },
    ];

    return (
        <section className="w-full px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-amigoBold text-primary mb-4 sm:mb-0">
                        Our Initiatives
                    </h1>
                    {/* <Link
                        href="/all-initiatives"
                        className="text-gray-600 hover:text-primary transition-colors duration-300 flex items-center gap-2"
                    >
                        See all
                        <span className="transform hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link> */}
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {initiatives.map((initiative) => (
                        <Link href={initiative.link} key={initiative.id}>
                            <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                {/* Image Container */}
                                <div className="relative overflow-hidden rounded-t-xl aspect-[4/3]">
                                    <Image
                                        src={initiative.imageUrl}
                                        alt={initiative.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-4 sm:p-6">
                                    <p className="text-sm text-gray-500 mb-2">
                                        {initiative.date}
                                    </p>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                        {initiative.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 line-clamp-3">
                                        {initiative.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InitiativesGrid;