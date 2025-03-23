"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const Navbar = () => {
    return (
        <nav>
            <Desktop />
            <Mobile />
        </nav>
    );
};

// const Desktop = () => {
//     const { user, logout } = useAuth();
//     const router = useRouter();

//     return (
//         <div className='hidden lg:flex w-screen fixed z-50 justify-between items-center px-10 py-3 bg-white/90 backdrop-blur-sm'>
//             <div className='flex items-center gap-5'>
//                 <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
//                 <div>
//                     <h1 className='font-amigoBold text-primary text-2xl'>NANMMA</h1>
//                     <p className='text-[10px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>
//                 </div>
//             </div>

//             <ul className='flex gap-8 justify-center items-center'>
//                 <NavLinks />
//                 {user ? (
//                     <div className="flex items-center gap-4">
//                         <Link href="/profile" className="hover:text-gray-600">
//                             Profile
//                         </Link>
//                         <button
//                             onClick={logout}
//                             className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-3xl"
//                         >
//                             Logout
//                         </button>
//                     </div>
//                 ) : (
//                     <div className="flex items-center gap-4">
//                         <button
//                             onClick={() => router.push('/auth/login')}
//                             className="text-primary hover:text-[#243B62]"
//                         >
//                             Login
//                         </button>
//                         <button
//                             onClick={() => router.push('/auth/register')}
//                             className="bg-primary hover:bg-[#243B62] text-white px-4 py-2 rounded-3xl"
//                         >
//                             Register
//                         </button>
//                     </div>
//                 )}
//             </ul>
//         </div>
//     );
// };

const Desktop = () => {
    const { user, logout } = useAuth();
    const router = useRouter();

    return (
        <div className='hidden lg:flex w-screen fixed z-50 items-center px-10 py-3 bg-gray-50 backdrop-blur-sm'>
            {/* Logo section */}
            <Link href="/" className='flex-none flex items-center gap-5 cursor-pointer'>
                <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
                <div>
                    <h1 className='font-amigoBold text-primary text-2xl'>NANMMA</h1>
                    <p className='text-[10px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>
                </div>
            </Link>

            {/* Centered navigation */}
            <ul className='flex gap-8 justify-end ml-auto'>
                <NavLinks />
            </ul>

            {/* Auth buttons section */}
            {/* <div className='flex-none'>
                {user ? (
                    <div className="flex items-center gap-4">
                        <Link href="/profile" className="hover:text-gray-600">
                            Profile
                        </Link>
                        <button
                            onClick={logout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-3xl"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.push('/auth/login')}
                            className="text-primary hover:text-[#243B62]"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => router.push('/auth/register')}
                            className="bg-primary hover:bg-[#243B62] text-white px-4 py-2 rounded-3xl"
                        >
                            Register
                        </button>
                    </div>
                )}
            </div> */}
        </div>
    );
};

const Mobile = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const router = useRouter();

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
        <div className='w-screen fixed lg:hidden right-0 top-0 z-50 bg-gray-50'>
            <div className='flex justify-between items-center px-6 py-4 bg-white/90 backdrop-blur-sm'>
                <Link href="/" className='flex-none flex items-center gap-5 cursor-pointer'>
                    <Image src='/nanmma-logo.png' width={50} height={50} alt='logo' />
                    <div>
                        <h1 className='font-amigoBold text-primary text-2xl'>NANMMA</h1>
                        <p className='text-[10px] text-quaternary'>North American Network of <br /> Malayalee Muslim Association</p>
                    </div>
                </Link>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 z-50"
                >
                    <div className="w-6 space-y-1.5">
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-black block"
                        />
                        <motion.span
                            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-full h-0.5 bg-black block"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-black block"
                        />
                    </div>
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-white z-40"
                        style={{ top: '72px' }}
                    >
                        <nav className="p-8">
                            <ul className="space-y-6 ">
                                <NavLinks />
                                {/* {user ? (
                                    <>
                                        <motion.li variants={menuItemVariants}>
                                            <Link
                                                href="/profile"
                                                className="text-xl font-medium hover:text-gray-600"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                Profile
                                            </Link>
                                        </motion.li>
                                        <motion.li variants={menuItemVariants}>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setIsOpen(false);
                                                }}
                                                className="text-xl font-medium text-red-500 hover:text-red-600"
                                            >
                                                Logout
                                            </button>
                                        </motion.li>
                                    </>
                                ) : (
                                    <>
                                        <motion.li variants={menuItemVariants}>
                                            <button
                                                onClick={() => {
                                                    router.push('/auth/login');
                                                    setIsOpen(false);
                                                }}
                                                className="text-xl font-medium text-primary hover:text-[#243B62]"
                                            >
                                                Login
                                            </button>
                                        </motion.li>
                                        <motion.li variants={menuItemVariants}>
                                            <button
                                                onClick={() => {
                                                    router.push('/auth/register');
                                                    setIsOpen(false);
                                                }}
                                                className="text-xl font-medium text-primary hover:text-[#243B62]"
                                            >
                                                Register
                                            </button>
                                        </motion.li>
                                    </>
                                )} */}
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
            <li><Link href="/" className="hover:text-gray-600 text-sm transition-colors">Home</Link></li>
            <li><Link href="/charity" className="hover:text-gray-600 text-sm transition-colors">Charity</Link></li>
            <li><Link href="/donate" className="hover:text-gray-600 text-sm transition-colors">Donate</Link></li>
            <li><Link href="/contact" className="hover:text-gray-600 text-sm transition-colors">Contact</Link></li>
            <li><Link href="/newsroom" className="hover:text-gray-600 text-sm transition-colors">Newsroom</Link></li>
            <li><Link href="/events" className="hover:text-gray-600 text-sm transition-colors">Events</Link></li>
            <li><Link href="/marketplace" className="hover:text-gray-600 text-sm transition-colors">Marketplace</Link></li>
            <li><Link href="/podcast" className="hover:text-gray-600 text-sm transition-colors">Podcasts</Link></li>
            <li><Link href="/resources" className="hover:text-gray-600 text-sm transition-colors">Resources</Link></li>
            <li><Link href="/publications" className="hover:text-gray-600 text-sm transition-colors">Publications</Link></li>
            <li><Link href="/initiatives2025" className="hover:text-gray-600 text-sm transition-colors">Initiatives 2025</Link></li>
        </>
    );
};

export default Navbar;