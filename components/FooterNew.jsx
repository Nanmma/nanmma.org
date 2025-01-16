import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0a2647] text-white rounded-t-[2.5rem] mt-20 px-4 sm:px-8 md:px-16 lg:px-24 py-8 md:py-12">
            <div className="max-w-7xl mx-auto">
                {/* Top Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                    {/* Logo and Name */}
                    <div className="flex items-center gap-3">
                        <img
                            src="/api/placeholder/40/40"
                            alt="NANMMA Logo"
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full"
                        />
                        <div>
                            <div className="font-bold text-lg md:text-xl">NANMMA</div>
                            <div className="text-xs md:text-sm opacity-80 max-w-[200px] md:max-w-none">
                                North American Network of Muslim Mental Health Association
                            </div>
                        </div>
                    </div>

                    {/* Donate Button */}

                    <button className="bg-white rounded-full px-6 py-2.5 flex items-center gap-2 hover:bg-opacity-90 transition-colors group">
                        <span className="text-[#0a2647] font-semibold">Donate</span>
                        <svg
                            className="w-4 h-4 text-[#0a2647] group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>

                    {/* Quick Links */}
                    <nav className="w-full md:w-auto">
                        <h3 className="font-medium text-lg mb-3">Quick Links</h3>
                        <ul className="flex flex-wrap gap-4 md:gap-6">
                            <li><a href="#" className="hover:text-white/80 transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-white/80 transition-colors">Services</a></li>
                            <li><a href="#" className="hover:text-white/80 transition-colors">Donate</a></li>
                            <li><a href="#" className="hover:text-white/80 transition-colors">Gallery</a></li>
                            <li><a href="#" className="hover:text-white/80 transition-colors">Contact</a></li>
                        </ul>
                    </nav>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/20 my-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Copyright */}
                    <div className="text-center md:text-left">
                        <div className="font-medium">Copyright © 2025</div>
                        <div className="text-sm opacity-80">All rights reserved</div>
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {/* Social Media Links */}
                        {[
                            {
                                name: 'Facebook',
                                icon: <path d="M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3c0-1 .2-1.3 1.1-1.3H18V0h-3.8C10.6 0 9 1.6 9 4.6V8z" />
                            },
                            {
                                name: 'Instagram',
                                icon: <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8 0-3.2 0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zM12 16c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4S17.6 7 18.4 7s1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z" />
                            },
                            {
                                name: 'Twitter',
                                icon: <path d="M24 4.6c-.9.4-1.8.7-2.8.8 1-.6 1.8-1.6 2.2-2.7-1 .6-2 1-3.1 1.2-.9-1-2.2-1.6-3.6-1.6-2.7 0-4.9 2.2-4.9 4.9 0 .4 0 .8.1 1.1-4.2-.2-7.8-2.2-10.2-5.2-.4.8-.7 1.6-.7 2.5 0 1.7.9 3.2 2.2 4.1-.8 0-1.6-.2-2.2-.6v.1c0 2.4 1.7 4.4 3.9 4.8-.4.1-.8.2-1.3.2-.3 0-.6 0-.9-.1.6 2 2.4 3.4 4.6 3.4-1.7 1.3-3.8 2.1-6.1 2.1-.4 0-.8 0-1.2-.1 2.2 1.4 4.8 2.2 7.5 2.2 9.1 0 14-7.5 14-14v-.6c1-.7 1.8-1.6 2.5-2.5z" />
                            },
                            {
                                name: 'LinkedIn',
                                icon: <path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3-1.9 0-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-1 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.5v6.2zM5.3 7.4c-1.1 0-2.1-.9-2.1-2.1 0-1.1.9-2.1 2.1-2.1 1.1 0 2.1.9 2.1 2.1 0 1.2-.9 2.1-2.1 2.1zm1.8 13H3.5V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7c0-.9-.8-1.7-1.8-1.7z" />
                            }
                        ].map((social) => (
                            <a
                                key={social.name}
                                href="#"
                                className="px-4 py-2 bg-white/10 rounded-lg flex items-center gap-2 text-sm hover:bg-white/20 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    {social.icon}
                                </svg>
                                <span className="hidden sm:block">{social.name}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;