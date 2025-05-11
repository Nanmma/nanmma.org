import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { MdLocationOn, MdEmail, MdPhone } from 'react-icons/md';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'Charity', path: '/charity' },
        { name: 'Donate', path: '/donate' },
        { name: 'Contact', path: '/contact' },
        { name: 'Newsroom', path: '/newsroom' },
        { name: 'Events', path: '/events' },
        { name: 'Resources', path: '/resources' },
        { name: 'Marketplace', path: '/marketplace' },
    ];

    const resourceLinks = [
        { name: 'Podcast', path: '/podcast' },
        { name: 'Publications', path: '/publications' },
        { name: 'Initiatives 2025', path: '/initiatives2025' },
        { name: 'Membership', path: '/membership' },
        { name: 'About Us', path: '/about' },
    ];

    const socialLinks = [
        {
            name: 'Facebook',
            url: 'https://www.facebook.com/nanmma.org',
            icon: <FaFacebookF className="w-full h-full" />
        },
        {
            name: 'Instagram',
            url: 'https://www.instagram.com/nanmmaonline/',
            icon: <FaInstagram className="w-full h-full" />
        },
        {
            name: 'Twitter',
            url: 'https://x.com/nanmmaonline',
            icon: <FaTwitter className="w-full h-full" />
        },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/company/nanmma-canada/',
            icon: <FaLinkedinIn className="w-full h-full" />
        }
    ];

    return (
        <footer className="mt-16 relative">
            {/* Wave shape top decoration */}
            <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto">
                    <path fill="#0a2647" fillOpacity="1" d="M0,224L48,224C96,224,192,224,288,208C384,192,480,160,576,165.3C672,171,768,213,864,218.7C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            {/* Main Footer Content */}
            <div className="bg-[#0a2647] text-white pt-28 pb-10 px-6 md:px-10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Column 1: About & Contact Info */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="bg-white p-2 rounded-full">
                                    <Image
                                        src="/logo-bgwhite.png"
                                        alt="NANMMA Logo"
                                        width={60}
                                        height={60}
                                        className="rounded-full"
                                    />
                                </div>
                                <div>
                                    <h2 className="font-amigoBold text-2xl md:text-3xl">NANMMA</h2>
                                    <p className="text-xs md:text-sm text-gray-300">
                                        North American Network of<br />Malayalee Muslim Association
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm md:text-base text-gray-300 leading-relaxed border-l-2 border-primary/60 pl-4">
                                NANMMA unites and empowers Malayalee Muslims across North America, fostering social, cultural, and religious harmony while supporting community initiatives.
                            </p>

                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <MdLocationOn className="text-primary flex-shrink-0 mt-1 w-5 h-5" />
                                    <p className="text-sm text-gray-300">New Jersey, United States</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MdEmail className="text-primary flex-shrink-0 w-5 h-5" />
                                    <a href="mailto:info@nanmmaonline.org" className="text-sm text-gray-300 hover:text-white">info@nanmmaonline.org</a>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div>
                            <h3 className="text-lg font-bold mb-5 border-b border-gray-700 pb-2 flex items-center">
                                <span className="w-1.5 h-6 bg-primary mr-2 rounded-sm"></span>
                                Quick Links
                            </h3>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                                {quickLinks.map((link) => (
                                    <Link
                                        href={link.path}
                                        key={link.name}
                                        className="text-gray-300 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center"
                                    >
                                        <span className="mr-1.5">›</span>
                                        {link.name}
                                    </Link>
                                ))}
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 flex items-center">
                                    <span className="w-1.5 h-6 bg-primary mr-2 rounded-sm"></span>
                                    Resources
                                </h3>
                                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                                    {resourceLinks.map((link) => (
                                        <Link
                                            href={link.path}
                                            key={link.name}
                                            className="text-gray-300 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center"
                                        >
                                            <span className="mr-1.5">›</span>
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Column 3: Newsletter & Connect */}
                        <div>
                            <div className="bg-white/5 rounded-lg p-6 backdrop-blur-sm">
                                <h3 className="text-lg font-bold mb-4">Stay Connected</h3>
                                <p className="text-sm text-gray-300 mb-4">
                                    Subscribe to our newsletter for updates on events, initiatives and community news.
                                </p>
                                <form className="space-y-3">
                                    <input
                                        type="email"
                                        placeholder="Your email address"
                                        className="bg-white/10 text-white w-full px-4 py-2.5 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                    />
                                    <button
                                        type="submit"
                                        className="bg-primary hover:bg-primary/90 transition-all w-full py-2.5 rounded-md text-sm font-medium"
                                    >
                                        Subscribe
                                    </button>
                                </form>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
                                <div className="flex gap-3">
                                    {socialLinks.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Follow us on ${social.name}`}
                                            className="w-10 h-10 bg-white/10 hover:bg-primary transition-colors duration-300 rounded-full flex items-center justify-center text-white"
                                        >
                                            <div className="w-4 h-4">
                                                {social.icon}
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    href="/donate"
                                    className="bg-primary/20 border border-primary hover:bg-primary group transition-all duration-300 rounded-md flex items-center justify-between p-4"
                                >
                                    <div>
                                        <h4 className="font-bold text-base mb-1">Support Our Mission</h4>
                                        <p className="text-xs text-gray-300 group-hover:text-white">Your donation makes a difference</p>
                                    </div>
                                    <div className="bg-white text-primary group-hover:bg-primary/20 group-hover:text-white transition-colors duration-300 rounded-full p-2">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                            <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-gray-700/50 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-400 text-center md:text-left">
                            &copy; {currentYear} NANMMA. All rights reserved.
                        </p>

                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;