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
                <p>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, <br /> and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
            </div>

        </div>
    )
}

export default Services