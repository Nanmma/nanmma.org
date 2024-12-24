// import React from 'react'
// import Image from 'next/image'

// const Navbar = () => {
//     return (
//         <>
//             <div className='w-screen hidden absolute right-0 lg:flex justify-between items-center px-10 pt-5'>
//                 <div className='flex items-center gap-5'>
//                     <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
//                     <h1 className='font-romelio text-2xl'>nanmma.</h1>
//                 </div>

//                 <ul className='flex gap-3 items-center'>
//                     <li>
//                         <a href="/">Home</a>
//                     </li>
//                     <li>
//                         <a href="/contact">Contact</a>
//                     </li>
//                     <li>
//                         <a href="/services">Services</a>
//                     </li>
//                     <li>
//                         <a href="/donate">Donate</a>
//                     </li>
//                     <li>
//                         <a href="/donate">Gallery</a>
//                     </li>
//                 </ul>

//                 <div className='flex h-1/2'>
//                     <button className='bg-primary hover:bg-[#243B62] text-white px-4 py-2 rounded-3xl'>Join Us</button>
//                 </div>
//             </div>

//             <Mobile />
//         </>
//     )
// }

// const Mobile = () => {
//     return (
//         <div className='w-screen absolute lg:hidden right-0 flex justify-between items-center px-10 pt-5'>
//             <div className='flex items-center gap-5'>
//                 <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
//                 <h1 className='font-romelio text-2xl'>nanmma.</h1>
//             </div>

//             <ul className='flex gap-3 items-center'>
//                 <li>
//                     <a href="/">Home</a>
//                 </li>
//                 <li>
//                     <a href="/contact">Contact</a>
//                 </li>
//                 <li>
//                     <a href="/services">Services</a>
//                 </li>
//                 <li>
//                     <a href="/donate">Donate</a>
//                 </li>
//                 <li>
//                     <a href="/donate">Gallery</a>
//                 </li>
//             </ul>

//             <div className='flex h-1/2'>
//                 <button className='bg-primary hover:bg-[#243B62] text-white px-4 py-2 rounded-3xl'>Join Us</button>
//             </div>

//             Hiiss
//         </div>
//     )
// }


// export default Navbar


// Navbar.jsx

"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
    return (
        <nav>
            <Desktop />
            <Mobile />
        </nav>
    );
};

const Desktop = () => {
    return (
        <div className='hidden lg:flex w-screen fixed z-50 justify-between items-center px-10 py-3 bg-white/90 backdrop-blur-sm'>
            <div className='flex items-center gap-5'>
                <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
                <div>
                    <h1 className='font-amigoBold text-primary text-2xl'>NANMMA</h1>
                    <p className='text-[10px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>

                </div>
            </div>

            <ul className='flex gap-8 items-center'>
                <NavLinks />
            </ul>
        </div>
    );
};

const Mobile = () => {
    const [isOpen, setIsOpen] = useState(false);

    const menuVariants = {
        closed: {
            opacity: 0,
            x: "100%",
        },
        open: {
            opacity: 1,
            x: 0,
        }
    };

    const menuItemVariants = {
        closed: { opacity: 0, y: 20 },
        open: i => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1 }
        })
    };

    return (
        <div className='w-screen fixed  lg:hidden right-0 top-0 z-50'>
            {/* Header */}
            <div className='flex justify-between items-center px-6 py-4 bg-white/90 backdrop-blur-sm'>
                <div className='flex items-center gap-5'>
                    <Image src='/nanmma-logo.png' width={45} height={45} alt='logo' />
                    <div>
                        <h1 className='font-amigoBold text-primary text-lg'>NANMMA</h1>
                        <p className='text-[8px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>

                    </div>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 z-50"
                    aria-label="Toggle Menu"
                >
                    <div className="w-6 space-y-1.5">
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-black block transition-all"
                        />
                        <motion.span
                            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-full h-0.5 bg-black block transition-all"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-black block transition-all"
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-white z-40"
                        style={{ top: '72px' }} // Height of header
                    >
                        <nav className="p-8">
                            <ul className="space-y-6">
                                {[
                                    { href: "/", text: "Home" },
                                    { href: "/contact", text: "Contact" },
                                    { href: "/services", text: "Services" },
                                    { href: "/donate", text: "Donate" },
                                    { href: "/gallery", text: "Gallery" }
                                ].map((item, i) => (
                                    <motion.li
                                        key={item.text}
                                        custom={i}
                                        variants={menuItemVariants}
                                        className="text-xl font-medium"
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className="hover:text-gray-600 transition-colors block"
                                        >
                                            {item.text}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const NavLinks = () => {
    return (
        <>
            <li><Link href="/" className="hover:text-gray-600 transition-colors">Home</Link></li>
            <li><Link href="/contact" className="hover:text-gray-600 transition-colors">Contact</Link></li>
            <li><Link href="/services" className="hover:text-gray-600 transition-colors">Services</Link></li>
            <li><Link href="/donate" className="hover:text-gray-600 transition-colors">Donate</Link></li>
            <li><Link href="/gallery" className="hover:text-gray-600 transition-colors">Gallery</Link></li>
        </>
    );
};

export default Navbar;
