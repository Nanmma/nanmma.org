import Navbar from '@/components/Navbar'
import React from 'react'

const Services = () => {
    return (
        <div className='h-screen '>
            <Navbar />
            <div className='flex flex-col w-full h-full items-center justify-center'>
                <h1 className="text-4xl md:text-6xl font-amigoBold text-primary text-center pb-5">
                    Enriching Lives <br /> With Our&nbsp;
                    <span className="relative inline-block">
                        <span className="relative z-10">Services</span>
                        <img
                            src="/red-underline.svg"
                            alt="Brush underline"
                            className="absolute left-1/2 transform -translate-x-1/2 -bottom-[7px] w-[100%]"
                        />
                    </span>
                </h1>
                <p className='text-center'>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, <br /> and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
                <button className='bg-primary text-white 
                px-4 sm:px-5 md:px-6 lg:px-8 mt-5
                py-1.5 sm:py-2 md:py-2.5 lg:py-3 
                text-sm sm:text-base md:text-lg
                rounded-3xl border border-secondary 
                hover:bg-secondary hover:text-primary transition-colors duration-300
                transform hover:scale-105'>
                    Charity Request
                </button>
            </div>

        </div>
    )
}

export default Services