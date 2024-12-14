// import React from 'react'
// import Image from 'next/image'

// const Hero = () => {
//     return (
//         <>
//             <Desktop />
//             <Mobile />
//         </>
//     )
// }

// const Desktop = () => {
//     return (
//         <div className='lg:flex hidden mx-32 items-center h-screen'>
//             <div className='flex flex-col gap-10 w-1/2'>
//                 <h1 className='text-primary text-[4.5em] font-amigoBold leading-none'>Enhancing Lives, Thriving Together</h1>
//                 <p className='text-2xl text-quaternary'>Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.</p>
//                 <div className='flex gap-5 font-amigoBold text-white'>
//                     <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary'>Join Now</button>
//                     <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary'>Know More</button>
//                 </div>
//             </div>
//             <div className='w-1/2'>
//                 <Image src="/hero.png" width={500} height={500} alt='temp img' />
//             </div>
//         </div>
//     )
// }


// const Mobile = () => {
//     return (
//         <div className='lg:hidden h-screen flex-col justify-center items-center gap-5 flex'>

//             <div className='w-1/2'>
//                 <Image src="/hero.png" width={500} height={500} alt='temp img' />
//             </div>
//             <div className='flex flex-col gap-7 justify-center items-center text-center'>
//                 <h1 className='text-primary text-5xl font-amigoBold leading-none'>Enhancing Lives, Thriving Together</h1>
//                 <p className='text-base'>Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.</p>
//                 <div className='flex gap-5 font-amigoBold text-white'>
//                 <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary'>Join Now</button>
//                 <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary'>Know More</button>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Hero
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
            <Mobile />
        </>
    )
}

const Desktop = () => {
    return (
        <div className='lg:flex hidden mx-32 items-center h-screen'>
            <motion.div
                className='flex flex-col gap-10 w-1/2'
                variants={fadeInLeft}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className='text-primary text-[4.5em] font-amigoBold leading-none'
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
                    <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all'>Join Now</button>
                    <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all'>Know More</button>
                </motion.div>
            </motion.div>
            <motion.div
                className='w-1/2 flex items-center justify-center'
                variants={fadeInRight}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <Image src="/hero.png" width={400} height={500} alt='temp img' />
            </motion.div>
        </div>
    )
}

const Mobile = () => {
    return (
        <div className='lg:hidden h-screen flex-col justify-center items-center gap-5 flex'>
            <motion.div
                className='w-1/2'
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <Image src="/hero.png" width={500} height={500} alt='temp img' />
            </motion.div>
            <motion.div
                className='flex flex-col gap-7 justify-center items-center text-center'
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
                    <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all'>Join Now</button>
                    <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary hover:bg-opacity-90 transition-all'>Know More</button>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default Hero