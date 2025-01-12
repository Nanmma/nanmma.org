
"use client"
import React from 'react'
import Image from 'next/image'

import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion"

const Counter = ({ value, inView }) => {
    const count = useMotionValue(0)
    const rounded = useTransform(count, (latest) => Math.floor(latest))

    React.useEffect(() => {
        if (inView) {
            const animation = animate(count, value, {
                duration: 2,
                ease: "easeOut"
            })
            return animation.stop
        }
    }, [inView, value, count])

    return <motion.h3>{rounded}</motion.h3>
}

export const About = () => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, {
        once: true,
        amount: 0.8, // Element needs to be 80% in view
        margin: "-100px 0px 0px 0px" // Only trigger when 100px from top
    }); return (
        <>
            <div className='hidden lg:block'>
                {/* <div ref={ref} className='bg-primary text-white w-full divide-x h-52 flex items-center'>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <Counter value={500} inView={isInView} />
                        <p>Members</p>
                    </div>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <Counter value={10} inView={isInView} />
                        <p>Years</p>
                    </div>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <Counter value={800} inView={isInView} />
                        <p>Reviews</p>
                    </div>
                </div> */}

                <div className='flex mx-32 mt-20 pb-20'>
                    <div className='flex gap-10 flex-col w-1/2'>
                        <h1 className="text-6xl text-primary font-amigoBold">
                            About&nbsp;
                            <span className="relative inline-block">
                                <span className="relative z-10">Nanmma</span>
                                {/* <img
                                    src="/pink-underline.svg"
                                    alt="Brush underline"
                                    className="absolute left-1/2 transform -translate-x-1/2 bottom-[-10px] w-[100%] z-0"
                                /> */}
                            </span>
                        </h1>                    <p>NANMMA (North American Network of Malayalee Muslim Associations) is a non-profit organization dedicated to enriching the lives of Malayalee Muslims across North America. Established in 2018 and headquartered in New Jersey, NANMMA fosters social, cultural, and religious unity within the community. Through collaborative initiatives, member engagement, and a commitment to service, NANMMA strives to create a supportive network that promotes inclusivity, personal growth, and community empowerment.</p>
                        {/* <div className='flex flex-wrap gap-4'>
                            <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                                <h4 className='text-xl font-amigoBold'>
                                    Empowerment
                                </h4>
                                <p className='text-xs'>
                                    NANMMA focuses on empowering Malayalee Muslims by fostering inclusivity and providing essential support through education, healthcare, and development programs.
                                </p>
                            </div>
                            <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                                <h4 className='text-xl font-amigoBold'>
                                    Build Bonds
                                </h4>
                                <p className='text-xs'>
                                    The organization is committed to uniting the Malayalee Muslim community in North America, strengthening connections, and creating a collective impact.                            </p>
                            </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                                <h4 className='text-xl font-amigoBold'>
                                    Enriching Lives
                                </h4>
                                <p className='text-xs'>
                                    By implementing innovative programs, NANMMA has successfully enhanced lives and inspired positive transformations within the community.                            </p>
                            </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                                <h4 className='text-xl font-amigoBold'>
                                    Bright Future
                                </h4>
                                <p className='text-xs'>
                                    NANMMA invites everyone to join hands in shaping a stronger, more vibrant future for Malayalee Muslims through shared efforts and progressive initiatives.                            </p>
                            </div>
                        </div> */}

                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col gap-2'>
                                <h1 className='text-4xl text-primary font-amigoBold'>
                                    Vision
                                </h1>
                                <p>
                                    To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
                                </p>
                            </div>

                            <div className='flex flex-col gap-2'>
                                <h1 className='text-4xl text-primary font-amigoBold'>
                                    Mission
                                </h1>
                                <p>
                                    To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center justify-center w-1/2'>
                        <Image src="/disc.png" width={500} height={500} alt='temporary image' />
                    </div>
                </div>
            </div>
            <Mobile />
        </>

    )
}

const Mobile = () => {
    const mobileRef = React.useRef(null)
    const isMobileInView = useInView(mobileRef, {
        once: true,
        amount: 0.8, // Element needs to be 80% in view
        margin: "-100px 0px 0px 0px" // Only trigger when 100px from top
    });
    return (
        <div className='lg:hidden'>
            <div ref={mobileRef} className='bg-primary text-white w-full divide-x h-32 flex items-center'>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <Counter value={500} inView={isMobileInView} />
                    <p>Members</p>
                </div>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <Counter value={10} inView={isMobileInView} />
                    <p>Years</p>
                </div>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <Counter value={800} inView={isMobileInView} />
                    <p>Reviews</p>
                </div>
            </div>

            <div className='flex mx-5 mt-20 pb-20'>
                <div className='flex gap-5 flex-col text-left'>
                    <h1 className="text-4xl text-primary font-amigoBold">
                        About&nbsp;
                        <span className="relative inline-block">
                            <span className="relative z-10">Nanmma</span>

                        </span>
                    </h1>
                    <p>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
                    {/* <div className='flex flex-wrap justify-center gap-4'>
                        <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                            <h4 className='text-xl font-amigoBold'>
                                Empowerment
                            </h4>
                            <p className='text-xs'>
                                NANMMA focuses on empowering Malayalee Muslims by fostering inclusivity and providing essential support through education, healthcare, and development programs.
                            </p>
                        </div>
                        <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                            <h4 className='text-xl font-amigoBold'>
                                Build Bonds
                            </h4>
                            <p className='text-xs'>
                                The organization is committed to uniting the Malayalee Muslim community in North America, strengthening connections, and creating a collective impact.                            </p>
                        </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                            <h4 className='text-xl font-amigoBold'>
                                Enriching Lives
                            </h4>
                            <p className='text-xs'>
                                By implementing innovative programs, NANMMA has successfully enhanced lives and inspired positive transformations within the community.                            </p>
                        </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
                            <h4 className='text-xl font-amigoBold'>
                                Bright Future
                            </h4>
                            <p className='text-xs'>
                                NANMMA invites everyone to join hands in shaping a stronger, more vibrant future for Malayalee Muslims through shared efforts and progressive initiatives.                            </p>
                        </div>
                    </div> */}

                    <div className='flex flex-col gap-5 text-left'>
                        <div className='flex flex-col gap-2'>
                            <h1 className='text-2xl text-primary font-amigoBold'>
                                Vision
                            </h1>
                            <p className='text-sm'>
                                To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
                            </p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <h1 className='text-2xl text-primary font-amigoBold'>
                                Mission
                            </h1>
                            <p className='text-sm'>
                                To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}