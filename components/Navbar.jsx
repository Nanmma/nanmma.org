import React from 'react'
import Image from 'next/image'

export const Navbar = () => {
    return (
        <div className='w-screen absolute right-0 flex justify-between items-center px-10 pt-5'>
            <div className='flex items-center gap-5'>
                <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
                <h1 className='font-romelio text-2xl'>nanmma.</h1>
            </div>

            <ul className='flex gap-3 items-center'>
                <li>
                    <a href="/">Home</a>
                </li>
                <li>
                    <a href="/contact">Contact</a>
                </li>
                <li>
                    <a href="/services">Services</a>
                </li>
                <li>
                    <a href="/donate">Donate</a>
                </li>
                <li>
                    <a href="/donate">Gallery</a>
                </li>
            </ul>

            <div className='flex h-1/2'>
                <button className='bg-primary hover:bg-[#243B62] text-white px-4 py-2 rounded-3xl'>Join Us</button>
            </div>
        </div>
    )
}
