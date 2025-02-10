
'use client'

import React from 'react'
import Image from 'next/image'


import { motion } from 'framer-motion';
// Animation variants
const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
}

const fadeInLeft = {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
}

const fadeInRight = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
}


const Hero = () => {
    return (
        <>
            <Desktop />
            <MediaBreakpoint />
            <Mobile />
        </>
    )
}

const MediaBreakpoint = () => {
    return (
        <div className='hidden md:flex lg:hidden mx-6 pt-6 items-center h-screen bg-gray-50'>
            <motion.div
                className='flex flex-col gap-6 w-1/2'
                variants={fadeInLeft}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className='text-primary text-6xl font-amigoBold leading-none'
                    variants={fadeInUp}
                    transition={{ delay: 0.2 }}
                >
                    Enhancing Lives, Thriving Together
                </motion.h1>
                <motion.p
                    className='text-lg text-quaternary'
                    variants={fadeInUp}
                    transition={{ delay: 0.4 }}
                >
                    Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.
                </motion.p>
                <motion.div
                    className='flex gap-4 font-amigoBold text-white'
                    variants={fadeInUp}
                    transition={{ delay: 0.6 }}
                >
                    <motion.a
                        href='https://docs.google.com/forms/d/e/1FAIpQLSdc7K2Y4HP06QO27lw1Ogmrhfwtwfl79cE80IBBRxvZI-BKew/viewform'
                        className='bg-primary text-white px-4 py-1.5 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all text-sm'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        Join Now
                    </motion.a>
                    <motion.a
                        href='#about'
                        className='bg-primary text-white px-4 py-1.5 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all text-sm'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        Know More
                    </motion.a>
                </motion.div>
            </motion.div>
            <motion.div
                className='w-1/2 relative flex items-center justify-center'
                variants={fadeInRight}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="relative w-fit font-amigoBold">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className='z-10'
                    >
                        <Image
                            src="/og-hero.png"
                            width={450}
                            height={450}
                            alt='temp img'
                            className="w-[350px] h-auto"
                        />
                    </motion.div>
                    <motion.a
                        href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                        className='absolute text-base bottom-0 left-0 bg-[#68C400] border  text-white px-12 py-2 rounded-full'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Donate
                    </motion.a>
                    <motion.a
                        href='#about'
                        className='absolute -top-0 -right-[-2px] bg-[#68C400] border-2  text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg'
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </motion.a>
                </div>
            </motion.div>
        </div>
    )
}

const Desktop = () => {
    return (
        <div className='hidden lg:flex mx-32 pt-20 items-center h-screen bg-gray-50'>
            <motion.div
                className='flex flex-col gap-10 w-1/2'
                variants={fadeInLeft}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className='text-primary text-7xl font-bo font-amigoBold leading-none'
                    variants={fadeInUp}
                    transition={{ delay: 0.2 }}
                >
                    Enhancing Lives, Thriving Together
                </motion.h1>
                <motion.p
                    className='text-xl text-quaternary'
                    variants={fadeInUp}
                    transition={{ delay: 0.4 }}
                >
                    Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.
                </motion.p>
                <motion.div
                    className='flex gap-5 font-amigoBold text-white'
                    variants={fadeInUp}
                    transition={{ delay: 0.6 }}
                >
                    <motion.a
                        href='https://docs.google.com/forms/d/e/1FAIpQLSdc7K2Y4HP06QO27lw1Ogmrhfwtwfl79cE80IBBRxvZI-BKew/viewform'
                        className='bg-primary text-white px-5 py-2 rounded-3xl border hover:bg-opacity-90 transition-all text-base'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        Join Now
                    </motion.a>
                    <motion.a
                        href='#about'
                        className='bg-primary text-white px-5 py-2 rounded-3xl border hover:bg-opacity-90 transition-all text-base'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        Know More
                    </motion.a>
                </motion.div>
            </motion.div>
            <motion.div
                className='w-1/2 relative flex items-center justify-center'
                variants={fadeInRight}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="relative w-fit font-amigoBold">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className='z-10'
                    >
                        <Image
                            src="/og-hero.png"
                            width={450}
                            height={450}
                            alt='temp img'
                            className="w-[450px] h-auto"
                        />

                    </motion.div>
                    <motion.a
                        href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                        className='absolute text-xl bottom-0 left-0 bg-[#68C400] border text-white px-[70px] py-3 rounded-3xl'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Donate
                    </motion.a>
                    <motion.a
                        href='#about'
                        className='absolute -top-0 -right-[-2px] bg-[#68C400] border-2 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg'
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </motion.a>
                </div>
            </motion.div>
        </div>
    )
}

const Mobile = () => {
    return (
        <div className='lg:hidden pb-24 pt-24 flex-col justify-center items-center gap-10 flex bg-gray-50'>
            <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <motion.div
                    className="relative"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Image src="/hero-mobil.png" width={350} height={350} alt='temporary image' />

                    <motion.a
                        href='#about'
                        className="absolute top-0 right-1 bg-[#68C400] text-white w-12 h-12 rounded-full flex items-center justify-center"
                        variants={fadeInUp}
                        transition={{ delay: 0.4 }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </motion.a>

                    <motion.a
                        href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                        className="absolute bottom-0 left-0 bg-[#68C400] text-white px-10 py-2 rounded-full text-lg flex items-center gap-2"
                        variants={fadeInUp}
                        transition={{ delay: 0.6 }}
                    >
                        Donate
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-4 h-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                            />
                        </svg>
                    </motion.a>
                </motion.div>
            </motion.div>
            <motion.div
                className='flex flex-col gap-7 justify-center items-right px-5'
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h1
                    className='text-primary text-5xl font-amigoBold leading-none'
                    variants={fadeInUp}
                    transition={{ delay: 0.4 }}
                >
                    Enhancing Lives, Thriving Together
                </motion.h1>
                <motion.p
                    className='text-base'
                    variants={fadeInUp}
                    transition={{ delay: 0.6 }}
                >
                    Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.
                </motion.p>
                <motion.div
                    className='flex gap-5 font-amigoBold text-white'
                    variants={fadeInUp}
                    transition={{ delay: 0.8 }}
                >
                    <a href='https://docs.google.com/forms/d/e/1FAIpQLSdc7K2Y4HP06QO27lw1Ogmrhfwtwfl79cE80IBBRxvZI-BKew/viewform' className='bg-primary text-white px-5 py-2 rounded-3xl hover:bg-opacity-90 transition-all'>Join Now</a>
                    <a href='#about' className='bg-primary text-white px-5 py-2 rounded-3xl hover:bg-opacity-90 transition-all'>Know More</a>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default Hero