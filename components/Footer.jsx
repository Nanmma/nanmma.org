import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
    return (
        <>
            <footer className="bg-red-50 text-black py-16 hidden lg:block">
                <div className="container mx-auto px-4 flex flex-wrap justify-between items-center">
                    {/* Left Section - Logo and Name */}
                    <div className="w-full md:w-1/3 text-center md:text-left mb-8 md:mb-0">
                        <div className="flex gap-3 items-center justify-center md:justify-start">
                            <Image src="/nanmma-logo.png" width={90} height={50} alt="logo" />
                            <div>
                                <h1 className="font-amigoBold text-4xl text-primary">NANMMA</h1>
                                <p className='text-sm text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>
                            </div>
                        </div>
                    </div>

                    {/* Center Section - Quick Links */}
                    <div className="w-full md:w-1/3 text-center mb-8 md:mb-0">
                        <h3 className="text-lg font-semibold mb-4 text-primary font-amigoBold">Quick Link</h3>
                        <ul className="flex flex-wrap justify-center gap-4 text-sm">
                            <li><Link href="/" className="hover:text-secondary">Home</Link></li>
                            <li><Link href="/services" className="hover:text-secondary">Services</Link></li>
                            <li><Link href="/donate" className="hover:text-secondary">Donate</Link></li>
                            <li><Link href="/gallery" className="hover:text-secondary">Gallery</Link></li>
                            <li><Link href="/contact" className="hover:text-secondary">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Right Section - Social Media Links */}
                    <div className="w-full md:w-1/3 text-center md:text-right">
                        <h3 className="text-lg font-semibold mb-4 text-primary font-amigoBold pr-3">Follow Us Now</h3>
                        <div className="flex justify-center md:justify-end gap-4 text-sm">
                            <a href="#" className="hover:text-secondary"><FaFacebookF size={24} /></a>
                            <a href="#" className="hover:text-secondary"><FaInstagram size={24} /></a>
                            <a href="#" className="hover:text-secondary"><FaTwitter size={24} /></a>
                            <a href="#" className="hover:text-secondary"><FaLinkedinIn size={24} /></a>
                        </div>
                    </div>
                </div>

                {/* Horizontal Line and Copyright */}
                <div className="text-center mt-8 pt-8 mx-24 border-t border-black">
                    <p className="text-sm text-gray-700">&copy; {new Date().getFullYear()} All rights reserved</p>
                </div>

            </footer>
            <Mobile />
        </>
    );
};


const Mobile = () => {
    return (
        <div className='lg:hidden block bg-red-50'>
            <div className="flex justify-between pt-5 px-2">
                {/* Left Section - Logo and Name */}
                <div className="flex gap-2">
                    <img src="/nanmma-logo.png" className='w-[50px] h-[50px]' alt="logo" />
                    <div>
                        <h1 className="font-amigoBold text-lg text-primary">NANMMA</h1>
                        <p className='text-[9px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>
                    </div>
                </div>


                {/* Right Section - Social Media Links */}
                <div className="flex flex-col gap-1 text-primary">
                    <h3 className="text-sm font-amigoBold text-center">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-secondary"><FaFacebookF size={18} /></a>
                        <a href="#" className="hover:text-secondary"><FaInstagram size={18} /></a>
                        <a href="#" className="hover:text-secondary"><FaTwitter size={18} /></a>
                        <a href="#" className="hover:text-secondary"><FaLinkedinIn size={18} /></a>
                    </div>
                </div>
            </div>

            {/* Horizontal Line and Copyright */}
            <div className="text-center mt-5 pt-5 pb-3 mx-10 border-t border-black">
                <p className="text-sm text-gray-700">&copy; {new Date().getFullYear()} All rights reserved</p>
            </div>
        </div>
    )
}

export default Footer;
