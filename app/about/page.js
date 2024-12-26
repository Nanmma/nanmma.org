import Board from '@/components/Board'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import React from 'react'

const About = () => {
    return (
        <div className='h-screen'>
            <Navbar />
            <div className='h-full items-center pt-20 flex flex-col'>
                <div className='bg-primary h-full text-white gap-16 px-32 flex flex-col justify-center items-center relative'>
                    <img
                        src="/bg-curve-about.png"
                        alt="background curve"
                        className="absolute top-0 right-0 h-full z-0"
                    />

                    <div className='flex flex-col mt-28 gap-3 text-center'>
                        <h1 className='text-6xl z-10 font-amigoBold'>
                            About Nanmma
                        </h1>
                        <p className='text-center z-10'>
                            NANMMA (North American Network of Malayalee Muslim Associations) is a non-profit organization dedicated to enriching the lives of Malayalee Muslims across North America. Established in 2018 and headquartered in New Jersey, NANMMA fosters social, cultural, and religious unity within the community. Through collaborative initiatives, member engagement, and a commitment to service, NANMMA strives to create a supportive network that promotes inclusivity, personal growth, and community empowerment.
                        </p>
                    </div>

                    <div className='flex gap-10 z-10'>
                        <div className='flex flex-col gap-2'>
                            <h1 className='font-amigoBold text-2xl'>
                                Vision
                            </h1>
                            <p className=''>
                                To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
                            </p>
                        </div>

                        <div className='flex flex-col gap-2 pb-24'>
                            <h1 className='font-amigoBold text-2xl'>
                                Mission
                            </h1>
                            <p className=''>
                                To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
            <Board />
            <Footer />
        </div>
    )
}

export default About
