


'use client'

import { motion } from 'framer-motion';
import { useState } from 'react';

export const Offers = () => {
    const offerData = [
        {
            title: "Inspiring Learning",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        },
        {
            title: "Building Communities",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        },
        {
            title: "Enduring Influence",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <div className='flex flex-col gap-10 md:gap-20 bg-primary text-white pt-16 md:pt-32 px-4 md:px-0'>
            <div className='flex flex-col items-center text-center'>
                <h1 className="text-4xl md:text-6xl font-amigoBold pb-5">
                    What We&nbsp;
                    <span className="relative inline-block">
                        <span className="relative z-10">Offer</span>
                        <img
                            src="/red-underline.svg"
                            alt="Brush underline"
                            className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
                        />
                    </span>
                </h1>
                <p className="text-sm md:text-base px-4 md:px-0">
                    NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity,
                    <br className="hidden md:block" /> and progress. Learn about our vision, initiatives, and the positive impact we're creating together.
                </p>
            </div>

            <div className='w-full md:pl-32 flex flex-col pb-20 px-4 md:px-0'>
                <motion.hr className='hover:bg-secondary' />
                {offerData.map((offer, index) => (
                    <div key={index}>
                        <div
                            className='flex flex-col cursor-pointer'
                            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                        >
                            <div className='flex justify-between items-center py-5'>
                                <h3 className='text-2xl md:text-6xl font-amigoLight hover:text-secondary transition-colors'>
                                    {offer.title}
                                </h3>
                                <motion.img
                                    src="/arrow-white.svg"
                                    className='w-16 md:w-28 pr-2 md:pr-10'
                                    animate={{
                                        rotate: activeIndex === index ? 45 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                    alt=""
                                />
                            </div>
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                    height: activeIndex === index ? "auto" : 0,
                                    opacity: activeIndex === index ? 1 : 0
                                }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <p className="pb-5 text-sm md:text-lg pr-4 md:pr-32">
                                    {offer.description}
                                </p>
                            </motion.div>
                        </div>
                        <motion.hr
                            className='hover:bg-secondary'
                            animate={{
                                marginBottom: activeIndex === index ? "0.5rem" : "0"
                            }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};