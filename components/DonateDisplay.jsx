"use client"

import React from 'react';
import { motion } from 'framer-motion';

const MobileDisplay = ({ floatingAnimation, floatingAnimationSlow }) => (
    <div className="relative w-full min-h-screen bg-gray-50 px-4 py-8 md:hidden flex flex-col items-center justify-center gap-8">
        <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
            <motion.div animate={floatingAnimation} className="flex justify-center">
                <img src="/nanmma3.jpg" alt="Children smiling"
                    className="w-36 h-36 rounded-xl object-cover shadow-lg" />
            </motion.div>
            <motion.div animate={floatingAnimationSlow} className="flex justify-center">
                <img src="/nanmma2.jpg" alt="People joining hands"
                    className="w-36 h-36 rounded-xl object-cover shadow-lg" />
            </motion.div>
        </div>

        <div className="text-center my-12">
            <p className="text-xl font-amigoBold mb-2">over</p>
            <h2 className="text-7xl font-instrument mb-3">
                <span className="font-instrument">$</span>
                100,000
                <span className="text-5xl font-instrument">+</span>
            </h2>
            <p className="text-xl font-amigoBold mb-8">donated in 2024</p>
            <a href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                className="bg-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-[#0a2647]/90 transition-colors">
                Donate Now
            </a>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
            <motion.div animate={floatingAnimationSlow} className="flex justify-center">
                <img src="/nanmma1.jpg" alt="Community help"
                    className="w-32 h-32 rounded-xl object-cover shadow-lg" />
            </motion.div>
            <motion.div animate={floatingAnimation} className="flex justify-center">
                <img src="/bus.png" alt="Community help"
                    className="w-32 h-32 rounded-xl object-cover shadow-lg" />
            </motion.div>
        </div>
    </div>
);

const DesktopDisplay = ({ floatingAnimation, floatingAnimationSlow }) => (
    <div className="relative w-full h-screen items-center justify-center bg-gray-50 hidden md:flex">
        <motion.div className="absolute top-20 left-[10%]" animate={floatingAnimation}>
            <img src="/nanmma1.jpg" alt="Children smiling"
                className="w-64 h-64 rounded-2xl object-cover shadow-lg" />
        </motion.div>
        <motion.div className="absolute top-20 right-[10%]" animate={floatingAnimationSlow}>
            <img src="/nanmma2.jpg" alt="People joining hands"
                className="w-64 h-64 rounded-2xl object-cover shadow-lg" />
        </motion.div>

        <motion.div className="absolute bottom-24 left-[12%]" animate={floatingAnimationSlow}>
            <img src="/nanmma3.jpg" alt="Community help"
                className="w-56 h-56 rounded-2xl object-cover shadow-lg" />
        </motion.div>
        <motion.div className="absolute bottom-24 right-[12%]" animate={floatingAnimation}>
            <img src="/bus.png" alt="Community help"
                className="w-56 h-56 rounded-2xl object-cover shadow-lg" />
        </motion.div>

        <div className="text-center">
            <p className="text-3xl font-amigoBold mb-4">over</p>
            <h2 className="text-9xl font-instrument mb-6">
                <span className="font-instrument">$</span>
                100,000
                <span className="text-7xl font-instrument">+</span>
            </h2>
            <p className="text-3xl font-amigoBold mb-10">donated in 2024</p>
            <a href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                className="bg-primary text-white px-12 py-4 rounded-full text-2xl font-medium hover:bg-[#0a2647]/90 transition-colors">
                Donate Now
            </a>
        </div>
    </div>
);

const DonationDisplay = () => {
    const floatingAnimation = {
        y: [-20, 20],
        transition: {
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
        }
    };

    const floatingAnimationSlow = {
        y: [-10, 10],
        transition: {
            duration: 5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
        }
    };

    return (
        <>
            <MobileDisplay floatingAnimation={floatingAnimation} floatingAnimationSlow={floatingAnimationSlow} />
            <DesktopDisplay floatingAnimation={floatingAnimation} floatingAnimationSlow={floatingAnimationSlow} />
        </>
    );
};

export default DonationDisplay;