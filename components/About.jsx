import React from 'react'
import Image from 'next/image'

export const About = () => {
    return (
        <>
            <div className='hidden lg:block'>
                <div className='bg-primary text-white w-full divide-x h-52 flex items-center'>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <h3>
                            500+
                        </h3>
                        <p>
                            Members
                        </p>
                    </div>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <h3>
                            10+
                        </h3>
                        <p>
                            Years
                        </p>
                    </div>
                    <div className='text-4xl w-1/3 flex flex-col items-center'>
                        <h3>
                            800+
                        </h3>
                        <p>
                            Reviews
                        </p>
                    </div>
                </div>

                <div className='flex mx-32 mt-20 pb-20'>
                    <div className='flex gap-10 flex-col w-1/2'>
                        <h1 className="text-6xl text-primary font-amigoBold">
                            <span className="relative inline-block">
                                <span className="relative z-10">Exploring</span>
                                <img
                                    src="/pink-underline.svg"
                                    alt="Brush underline"
                                    className="absolute left-1/2 transform -translate-x-1/2 bottom-[-10px] w-[100%] -z-10"
                                />
                            </span>
                            <br />
                            Community and Vision
                        </h1>                    <p>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
                        <div className='flex flex-wrap gap-4'>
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
                        </div>
                    </div>
                    <div className='flex items-center justify-center w-1/2'>
                        <Image src="/tmp2.png" width={500} height={500} alt='temporary image' />
                    </div>
                </div>
            </div>
            <Mobile />
        </>

    )
}

const Mobile = () => {
    return (
        <div className='lg:hidden'>
            <div className='bg-primary text-white w-full divide-x h-32 flex items-center'>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <h3>
                        500+
                    </h3>
                    <p>
                        Members
                    </p>
                </div>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <h3>
                        10+
                    </h3>
                    <p>
                        Years
                    </p>
                </div>
                <div className='text-2xl w-1/3 flex flex-col items-center'>
                    <h3>
                        800+
                    </h3>
                    <p>
                        Reviews
                    </p>
                </div>
            </div>

            <div className='flex mx-5  mt-20 pb-20'>
                <div className='flex gap-10 flex-col items-center justify-center text-center'>
                    <h1 className="text-4xl text-primary font-amigoBold">
                        <span className="relative inline-block">
                            <span className="relative z-10">Exploring</span>
                            <img
                                src="/pink-underline.svg"
                                alt="Brush underline"
                                className="absolute left-1/2 transform -translate-x-1/2 bottom-[-10px] w-[100%] -z-10"
                            />
                        </span>
                        <br />
                        Community and Vision
                    </h1>                    <p>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
                    <div className='flex flex-wrap justify-center gap-4'>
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
                    </div>
                </div>
            </div>
        </div>
    )
}