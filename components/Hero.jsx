import React from 'react'
import Image from 'next/image'

const Hero = () => {
    return (
        <div className='flex m-20 justify-center'>
            <div className=''>
                <h1 className='text-primary text-6xl'>Enhancing Lives, Thriving Together</h1>
                <p>Join Us in Empowering Malayalee Muslim Families and Students in the US – Providing resources, guidance, and moral support while fostering collaboration with all communities.</p>
            </div>
            <div>
                <Image src="/tmp.png" width={500} height={500} alt='temp img' />
            </div>
        </div>
    )
}

export default Hero