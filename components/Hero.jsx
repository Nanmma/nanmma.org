import React from 'react'
import Image from 'next/image'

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
            <div className='flex flex-col gap-10 w-1/2'>
                <h1 className='text-primary text-[4.5em] font-amigoBold leading-none'>Enhancing Lives, Thriving Together</h1>
                <p className='text-2xl'>Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.</p>
                <div className='flex gap-5 font-amigoBold text-white'>
                    <button className='bg-secondary hover:bg-tertiary hover:text-black py-3 px-6 rounded-xl'>Join Now</button>
                    <button className='bg-secondary hover:bg-tertiary hover:text-black py-3 px-6 rounded-xl'>Know More</button>
                </div>
            </div>
            <div className='w-1/2'>
                <Image src="/tmp.png" width={500} height={500} alt='temp img' />
            </div>
        </div>
    )
}


const Mobile = () => {
    return (
        <div className='lg:hidden h-screen flex-col justify-center items-center gap-5 flex'>

            <div className='w-1/2'>
                <Image src="/tmp.png" width={500} height={500} alt='temp img' />
            </div>
            <div className='flex flex-col gap-10 justify-center items-center text-center'>
                <h1 className='text-primary text-6xl font-amigoBold leading-none'>Enhancing Lives, Thriving Together</h1>
                <p className='text-lg'>Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.</p>
                <div className='flex gap-5 font-amigoBold text-white'>
                    <button className='bg-secondary hover:bg-tertiary hover:text-black py-3 px-6 rounded-xl'>Join Now</button>
                    <button className='bg-secondary hover:bg-tertiary hover:text-black py-3 px-6 rounded-xl'>Know More</button>
                </div>
            </div>
        </div>
    )
}

export default Hero