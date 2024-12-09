import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-white text-black py-16">
            <div className="container mx-auto px-4 flex flex-wrap justify-between items-center">
                {/* Left Section - Logo and Name */}
                <div className="w-full md:w-1/3 text-center md:text-left mb-8 md:mb-0">
                    <div className="flex gap-3 items-center justify-center md:justify-start">
                        <Image src="/nanmma-logo.png" width={50} height={50} alt="logo" />
                        <h1 className="font-romelio text-2xl">nanmma.</h1>
                    </div>
                </div>

                {/* Center Section - Quick Links */}
                <div className="w-full md:w-1/3 text-center mb-8 md:mb-0">
                    <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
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
                    <h3 className="text-lg font-semibold mb-4">Follow Us Now</h3>
                    <div className="flex justify-center md:justify-end gap-4 text-sm">
                        <a href="#" className="hover:text-secondary">Facebook</a>
                        <a href="#" className="hover:text-secondary">Instagram</a>
                        <a href="#" className="hover:text-secondary">Twitter</a>
                        <a href="#" className="hover:text-secondary">LinkedIn</a>
                    </div>
                </div>
            </div>

            {/* Horizontal Line and Copyright */}
            <div className="text-center mt-8 pt-8 border-t border-gray-300">
                <p className="text-sm text-gray-700">&copy; {new Date().getFullYear()} All rights reserved</p>
            </div>
        </footer>
    );
};

export default Footer;
