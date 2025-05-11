'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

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

const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.2
        }
    }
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
        <div className='hidden md:block lg:hidden relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden'>
            <div className='px-6 pt-28 pb-16 min-h-[85vh] flex flex-col items-center relative z-10'>
                {/* Content */}
                <motion.div
                    className='w-full max-w-2xl mx-auto text-center mb-12'
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    <motion.h1
                        variants={fadeInUp}
                        className='text-5xl font-amigoBold text-primary leading-tight mb-6'
                    >
                        Enhancing <span className='relative'>
                            <span className='relative z-10'>Lives</span>
                        </span>, Thriving Together
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className='text-lg text-gray-700 mb-8 leading-relaxed'
                    >
                        Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className='flex gap-4 justify-center'
                    >
                        <motion.a
                            href='/membership'
                            className='bg-primary text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all font-medium flex items-center gap-2 text-sm group'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Join Our Community
                            <FiArrowRight className='group-hover:translate-x-1 transition-transform' />
                        </motion.a>

                        <motion.a
                            href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                            className='bg-white border border-primary text-primary px-6 py-2.5 rounded-full hover:bg-gray-50 transition-all font-medium flex items-center gap-2 text-sm group'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Donate Now
                            <FiArrowRight className='group-hover:translate-x-1 transition-transform' />
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Graphics */}
                <motion.div
                    className='w-full max-w-md mx-auto relative'
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className='relative'>
                        {/* Main graphic */}
                        <div className='bg-white p-5 rounded-2xl shadow-xl relative z-20 transform -rotate-1'>
                            <Image
                                src="/nanmma-logo.png"
                                width={500}
                                height={300}
                                alt="NANMMA Logo"
                                className='rounded-xl w-full h-auto p-4'
                            />
                            <div className='absolute -bottom-3 -left-3 bg-[#68C400] text-white px-4 py-2 rounded-full shadow-lg transform -rotate-2 z-30'>
                                <p className='font-medium text-sm'>Est. 2018</p>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className='absolute -top-8 -right-8 z-10 bg-primary/10 w-48 h-48 rounded-full blur-3xl'></div>
                        <div className='absolute -bottom-10 -left-8 z-0 bg-[#68C400]/10 w-40 h-40 rounded-full blur-3xl'></div>

                        {/* Floating card 1 */}
                        <motion.div
                            className='absolute -top-6 -left-6 bg-white p-3 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            <div className='flex items-center gap-3'>
                                <div className='bg-primary/10 p-2 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                </div>
                                <div>
                                    <p className='font-bold text-xs'>Community Support</p>
                                    <p className='text-xs text-gray-500'>Across North America</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating card 2 */}
                        <motion.div
                            className='absolute -bottom-5 right-4 bg-white p-3 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                        >
                            <div className='flex items-center gap-3'>
                                <div className='bg-[#68C400]/10 p-2 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#68C400]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className='font-bold text-xs'>Cultural Growth</p>
                                    <p className='text-xs text-gray-500'>Preserving Heritage</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Social proof */}
                <motion.div
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className='mt-10 flex items-center justify-center gap-4'
                >
                    <div className='flex -space-x-3'>
                        <Image src="/nanmma1.jpg" width={40} height={40} alt="Community member" className='rounded-full border-2 border-white w-10 h-10 object-cover' />
                        <Image src="/nanmma2.jpg" width={40} height={40} alt="Community member" className='rounded-full border-2 border-white w-10 h-10 object-cover' />
                        <Image src="/nanmma3.jpg" width={40} height={40} alt="Community member" className='rounded-full border-2 border-white w-10 h-10 object-cover' />
                    </div>
                    <p className='text-gray-600 text-sm'>Join <span className='font-bold text-primary'>500+</span> community members</p>
                </motion.div>
            </div>

            {/* Background decorative elements */}
            <div className='absolute top-0 right-0 w-1/2 h-screen bg-primary/5 -skew-x-12 transform origin-top-right'></div>
        </div>
    )
}

const Desktop = () => {
    return (
        <div className='hidden lg:block relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden'>
            <div className='max-w-7xl mx-auto px-8 pt-32 pb-16 min-h-[85vh] flex items-center relative z-10'>
                {/* Left Content */}
                <motion.div
                    className='w-1/2 pr-12'
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    <motion.h1
                        variants={fadeInUp}
                        className='text-6xl font-amigoBold text-primary leading-tight mb-6'
                    >
                        Enhancing <span className='relative'>
                            <span className='relative z-10'>Lives</span>
                        </span>, Thriving Together
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className='text-xl text-gray-700 mb-8 leading-relaxed'
                    >
                        Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className='flex gap-5'
                    >
                        <motion.a
                            href='/membership'
                            className='bg-primary text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-medium flex items-center gap-2 group'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Join Our Community
                            <FiArrowRight className='group-hover:translate-x-1 transition-transform' />
                        </motion.a>

                        <motion.a
                            href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                            className='bg-white border border-primary text-primary px-8 py-3 rounded-full hover:bg-gray-50 transition-all font-medium flex items-center gap-2 group'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Donate Now
                            <FiArrowRight className='group-hover:translate-x-1 transition-transform' />
                        </motion.a>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        className='mt-12 flex items-center gap-6'
                    >
                        <div className='flex -space-x-4'>
                            <Image src="/nanmma1.jpg" width={50} height={50} alt="Community member" className='rounded-full border-2 border-white w-12 h-12 object-cover' />
                            <Image src="/nanmma2.jpg" width={50} height={50} alt="Community member" className='rounded-full border-2 border-white w-12 h-12 object-cover' />
                            <Image src="/nanmma3.jpg" width={50} height={50} alt="Community member" className='rounded-full border-2 border-white w-12 h-12 object-cover' />
                        </div>
                        <p className='text-gray-600'>Join <span className='font-bold text-primary'>500+</span> community members</p>
                    </motion.div>
                </motion.div>

                {/* Right Graphics */}
                <motion.div
                    className='w-1/2 relative'
                    variants={fadeInRight}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className='relative max-w-md mx-auto'>
                        {/* Main graphic */}
                        <div className='bg-white p-5 rounded-2xl shadow-2xl relative z-20 transform -rotate-1'>
                            <Image
                                src="/nanmma-logo.png"
                                width={480}
                                height={320}
                                alt="NANMMA Logo"
                                className='rounded-xl w-full h-auto p-4'
                            />
                            <div className='absolute -bottom-4 -left-4 bg-[#68C400] text-white px-5 py-2 rounded-full shadow-lg transform -rotate-2 z-30'>
                                <p className='font-medium'>Est. 2018</p>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className='absolute -top-10 -right-10 z-10 bg-primary/10 w-56 h-56 rounded-full blur-3xl'></div>
                        <div className='absolute -bottom-12 -left-8 z-0 bg-[#68C400]/10 w-40 h-40 rounded-full blur-3xl'></div>

                        {/* Floating card 1 */}
                        <motion.div
                            className='absolute -top-8 -left-12 bg-white p-4 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            <div className='flex items-center gap-3'>
                                <div className='bg-primary/10 p-2 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                </div>
                                <div>
                                    <p className='font-bold text-sm'>Community Support</p>
                                    <p className='text-xs text-gray-500'>Across North America</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating card 2 */}
                        <motion.div
                            className='absolute -bottom-6 right-4 bg-white p-4 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                        >
                            <div className='flex items-center gap-3'>
                                <div className='bg-[#68C400]/10 p-2 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#68C400]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className='font-bold text-sm'>Cultural Growth</p>
                                    <p className='text-xs text-gray-500'>Preserving Heritage</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Background decorative elements */}
            <div className='absolute top-0 right-0 w-1/3 h-screen bg-primary/5 -skew-x-12 transform origin-top-right'></div>
        </div>
    )
}

const Mobile = () => {
    return (
        <div className='md:hidden relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden'>
            <div className='px-4 pt-32 pb-16 min-h-[90vh] relative z-10'>
                {/* Graphics - Now above the text */}
                <motion.div
                    className='w-full relative mb-10'
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className='relative'>
                        {/* Main graphic */}
                        <div className='bg-white p-4 rounded-2xl shadow-xl relative z-20 transform -rotate-1 mx-auto max-w-xs'>
                            <Image
                                src="/nanmma-logo.png"
                                width={400}
                                height={240}
                                alt="NANMMA Logo"
                                className='rounded-xl w-full h-auto p-3'
                            />
                            <div className='absolute -bottom-3 -left-3 bg-[#68C400] text-white px-3 py-1.5 rounded-full shadow-lg transform -rotate-2 z-30'>
                                <p className='font-medium text-xs'>Est. 2018</p>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className='absolute -top-6 -right-6 z-10 bg-primary/10 w-40 h-40 rounded-full blur-3xl'></div>
                        <div className='absolute -bottom-8 -left-6 z-0 bg-[#68C400]/10 w-32 h-32 rounded-full blur-3xl'></div>

                        {/* Floating card 1 */}
                        <motion.div
                            className='absolute -top-4 -left-2 bg-white p-2.5 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, -6, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            <div className='flex items-center gap-2'>
                                <div className='bg-primary/10 p-1.5 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                </div>
                                <p className='font-bold text-xs'>Community Support</p>
                            </div>
                        </motion.div>

                        {/* Floating card 2 */}
                        <motion.div
                            className='absolute -bottom-4 right-2 bg-white p-2.5 rounded-xl shadow-lg z-30'
                            animate={{ y: [0, 6, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                        >
                            <div className='flex items-center gap-2'>
                                <div className='bg-[#68C400]/10 p-1.5 rounded-lg'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#68C400]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className='font-bold text-xs'>Cultural Growth</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Content - Now below the image */}
                <motion.div
                    className='w-full text-center'
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    <motion.h1
                        variants={fadeInUp}
                        className='text-4xl font-amigoBold text-primary leading-tight mb-4'
                    >
                        Enhancing <span className='relative'>
                            <span className='relative z-10'>Lives</span>
                        </span>, Thriving Together
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className='text-base text-gray-700 mb-6 leading-relaxed'
                    >
                        Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className='flex flex-col gap-3 px-6'
                    >
                        <motion.a
                            href='/membership'
                            className='bg-primary text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all font-medium flex items-center justify-center gap-2 text-sm'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Join Our Community
                            <FiArrowRight />
                        </motion.a>

                        <motion.a
                            href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW'
                            className='bg-white border border-primary text-primary px-6 py-2.5 rounded-full hover:bg-gray-50 transition-all font-medium flex items-center justify-center gap-2 text-sm'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Donate Now
                            <FiArrowRight />
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Social proof */}
                <motion.div
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className='mt-10 flex items-center justify-center gap-3'
                >
                    <div className='flex -space-x-2'>
                        <Image src="/nanmma1.jpg" width={32} height={32} alt="Community member" className='rounded-full border-2 border-white w-8 h-8 object-cover' />
                        <Image src="/nanmma2.jpg" width={32} height={32} alt="Community member" className='rounded-full border-2 border-white w-8 h-8 object-cover' />
                        <Image src="/nanmma3.jpg" width={32} height={32} alt="Community member" className='rounded-full border-2 border-white w-8 h-8 object-cover' />
                    </div>
                    <p className='text-gray-600 text-xs'>Join <span className='font-bold text-primary'>500+</span> community members</p>
                </motion.div>
            </div>

            {/* Background decorative elements */}
            <div className='absolute top-0 right-0 w-2/3 h-screen bg-primary/5 -skew-x-12 transform origin-top-right'></div>
        </div>
    )
}

export default Hero