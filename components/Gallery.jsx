// "use client";
// import React from 'react';
// import { motion } from 'framer-motion';

// const Gallery = () => {
//     const wobbleAnimation = {
//         initial: { rotate: 0 },
//         hover: {
//             rotate: [0, -2, 2, -2, 0],
//             transition: {
//                 duration: 0.5,
//                 repeat: Infinity
//             }
//         }
//     };

//     return (
//         <div className='min-h-screen flex flex-col justify-center items-center p-4 md:p-8 lg:p-12'>
//             <h1 className="text-3xl md:text-5xl lg:text-6xl font-amigoBold text-center text-primary pb-8 md:pb-12">
//                 Through Our Lens: <br />
//                 <span className="relative inline-block">
//                     <span className="relative z-10">Moments</span>
//                     <img
//                         src="/red-underline.svg"
//                         alt="Brush underline"
//                         className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-full"
//                     />
//                 </span>
//                 &nbsp;That define Us
//             </h1>

//             <div className="w-full max-w-6xl">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                     {/* Main tall image */}
//                     <motion.div
//                         className="aspect-[3/4] bg-gray-200 rounded-lg"
//                         variants={wobbleAnimation}
//                         initial="initial"
//                         whileHover="hover"
//                     />

//                     {/* Middle stack */}
//                     <div className="flex flex-col gap-4">
//                         <motion.div
//                             className="aspect-[4/3] bg-gray-200 rounded-lg"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                         <motion.div
//                             className="aspect-[4/3] bg-gray-200 rounded-lg"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                     </div>

//                     {/* Right column */}
//                     <div className="flex flex-col gap-4">
//                         <motion.div
//                             className="aspect-[4/3] bg-gray-200 rounded-lg"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                         <motion.button
//                             className="h-20 bg-tertiary text-primary rounded-lg flex items-center justify-center text-3xl font-bold hover:bg-opacity-90 transition-colors"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         >
//                             +
//                         </motion.button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Gallery;
// "use client";
// import React from 'react';
// import { motion } from 'framer-motion';

// const Gallery = () => {
//     const wobbleAnimation = {
//         initial: { rotate: 0 },
//         hover: {
//             rotate: [0, -2, 2, -2, 0],
//             transition: {
//                 duration: 0.5,
//                 repeat: Infinity
//             }
//         }
//     };

//     return (
//         <div className='min-h-screen flex flex-col justify-center items-center p-4 md:p-6 lg:p-8'>
//             <h1 className="text-3xl md:text-5xl lg:text-6xl font-amigoBold text-center text-primary pb-6 md:pb-8">
//                 Through Our Lens: <br />
//                 <span className="relative inline-block">
//                     <span className="relative z-10">Moments</span>
//                     {/* <img
//                         src="/red-underline.svg"
//                         alt="Brush underline"
//                         className="absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-full"
//                     /> */}
//                 </span>
//                 &nbsp;That define Us
//             </h1>

//             <div className="w-full max-w-[1000px] mx-auto px-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
//                     {/* Left tall card */}
//                     <motion.div
//                         className="aspect-[4/3] md:aspect-square lg:aspect-[3/4] bg-gray-200 rounded-lg md:rounded-xl shadow-md w-full max-w-[320px] mx-auto"
//                         variants={wobbleAnimation}
//                         initial="initial"
//                         whileHover="hover"
//                     />

//                     {/* Middle stack */}
//                     <div className="flex flex-col gap-3 md:gap-4 lg:gap-6 max-w-[320px] mx-auto w-full">
//                         <motion.div
//                             className="aspect-[4/3] md:aspect-square lg:aspect-[16/10] bg-gray-200 rounded-lg md:rounded-xl shadow-md w-full"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                         <motion.div
//                             className="aspect-[4/3] md:aspect-square lg:aspect-[16/10] bg-gray-200 rounded-lg md:rounded-xl shadow-md w-full"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                     </div>

//                     {/* Right stack */}
//                     <div className="flex flex-col gap-3 md:gap-4 lg:gap-6 max-w-[320px] mx-auto w-full">
//                         <motion.div
//                             className="aspect-[4/3] md:aspect-square lg:aspect-[16/10] bg-gray-200 rounded-lg md:rounded-xl shadow-md w-full"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         />
//                         <motion.button
//                             className="aspect-[4/3] md:aspect-square lg:aspect-[16/10] bg-tertiary text-primary rounded-lg md:rounded-xl shadow-md
//                             flex items-center justify-center text-3xl md:text-4xl font-bold hover:bg-opacity-90 transition-colors w-full"
//                             variants={wobbleAnimation}
//                             initial="initial"
//                             whileHover="hover"
//                         >
//                             +
//                         </motion.button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Gallery;

import React from 'react';

const CommunityGrid = () => {
    const images = [
        {
            src: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=800&auto=format&fit=crop",
            alt: "Volunteers packaging donations"
        },
        {
            src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format&fit=crop",
            alt: "Community gathering"
        },
        {
            src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop",
            alt: "Educational session"
        },
        {
            src: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop",
            alt: "Youth activities"
        },
        {
            src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop",
            alt: "Community service"
        }
    ];

    return (
        <section className="bg-gray-50">
            {/* Common heading */}
            <h1 className='pt-20 text-4xl md:text-6xl font-amigoBold text-primary text-center mb-8 md:mb-12'>
                Through Our Lens: <br /> Moments That Define Us
            </h1>

            {/* Desktop Grid */}
            <div className='hidden md:block pb-20'>
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-9 gap-2 p-4">
                        {/* Left column */}
                        <div className="col-span-3 row-span-2 relative group">
                            <img
                                src={images[0].src}
                                alt={images[0].alt}
                                className="w-full h-full object-cover rounded-lg transition duration-300 group-hover:scale-105"
                            />
                        </div>

                        {/* Top right section */}
                        <div className="col-span-6 grid grid-cols-6 gap-2">
                            <div className="col-span-4 relative group">
                                <img
                                    src={images[1].src}
                                    alt={images[1].alt}
                                    className="w-full h-48 object-cover rounded-lg transition duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="col-span-2 relative group">
                                <img
                                    src={images[2].src}
                                    alt={images[2].alt}
                                    className="w-full h-48 object-cover rounded-lg transition duration-300 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        {/* Bottom right section */}
                        <div className="col-span-6 grid grid-cols-6 gap-2">
                            <div className="col-span-2 relative group">
                                <img
                                    src={images[3].src}
                                    alt={images[3].alt}
                                    className="w-full h-48 object-cover rounded-lg transition duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="col-span-4 relative group">
                                <img
                                    src={images[4].src}
                                    alt={images[4].alt}
                                    className="w-full h-48 object-cover rounded-lg transition duration-300 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Grid */}
            <div className="md:hidden pb-20 px-4">
                <div className="space-y-4">
                    {images.map((image, index) => (
                        <div key={index} className="relative group">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-64 object-cover rounded-lg transition duration-300 group-hover:scale-105"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommunityGrid;