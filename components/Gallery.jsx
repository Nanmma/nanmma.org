"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
    const wobbleAnimation = {
        initial: { rotate: 0 },
        hover: {
            rotate: [0, -2, 2, -2, 0],
            transition: {
                duration: 0.5,
                repeat: Infinity
            }
        }
    };

    return (
        <div className='flex min-h-screen flex-col justify-center items-center'>
            <h1 className="text-6xl font-amigoBold text-center text-primary pb-5">
                Through Our Lens: <br />
                <span className="relative inline-block">
                    <span className="relative z-10">Moments</span>
                    <img src="/red-underline.svg" alt="Brush underline" className="absolute left-1/2 transform -translate-x-1/2 -bottom-[10px] w-[100%]" />
                </span>
                &nbsp;That define Us
            </h1>

            <div className="flex flex-wrap justify-center gap-4 max-w-[1200px]">
                {/* Left Column */}
                <motion.div
                    className="h-[400px] w-[250px] bg-gray-200 rounded-lg"
                    variants={wobbleAnimation}
                    initial="initial"
                    whileHover="hover"
                />

                {/* Middle Column */}
                <div className="flex flex-col gap-4">
                    <motion.div
                        className="h-[200px] w-[400px] bg-gray-200 rounded-lg"
                        variants={wobbleAnimation}
                        initial="initial"
                        whileHover="hover"
                    />
                    <div className="flex gap-4">
                        <motion.div
                            className="h-[180px] w-[195px] bg-gray-200 rounded-lg"
                            variants={wobbleAnimation}
                            initial="initial"
                            whileHover="hover"
                        />
                        <motion.div
                            className="h-[180px] w-[195px] bg-gray-200 rounded-lg"
                            variants={wobbleAnimation}
                            initial="initial"
                            whileHover="hover"
                        />
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-4">
                    <motion.div
                        className="h-[300px] w-[300px] bg-gray-200 rounded-lg"
                        variants={wobbleAnimation}
                        initial="initial"
                        whileHover="hover"
                    />
                    <motion.div
                        className="h-[80px] w-[300px] bg-tertiary text-primary rounded-lg justify-center items-center flex text-4xl"
                        variants={wobbleAnimation}
                        initial="initial"
                        whileHover="hover"
                    >
                        +
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Gallery;