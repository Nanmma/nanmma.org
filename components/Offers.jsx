// import React from 'react';

// export const Offers = () => {
//     return (
//         <div className="h-screen flex flex-col bg-primary text-white justify-evenly items-center">
//             <div className='flex flex-col items-center'>
//                 <h1 className="text-6xl font-amigoBold">
//                     What We&nbsp;
//                     <span className="relative inline-block">
//                         <span className="relative z-10">Offer</span>
//                         <img
//                             src="/red-underline.svg"
//                             alt="Brush underline"
//                             className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
//                         />
//                     </span>
//                 </h1>
//                 <p>
//                     NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, <br /> and progress. Learn about our vision, initiatives, and the positive impact we're creating together.
//                 </p>
//             </div>

//             <div className='w-full pl-32 flex flex-col'>
//                 <hr className='hover:bg-secondary' />
//                 <div className='flex justify-between items-center py-5 hover'>
//                     <h3 className='text-6xl font-amigoLight hover:text-secondary'>Inspiring Learning</h3>
//                     <img src="/arrow-white.svg" className='pr-10 hover:text-secondary' alt="" />
//                 </div>
//                 <hr />
//                 <div className='flex justify-between items-center py-5'>
//                     <h3 className='text-6xl font-amigoLight hover:text-secondary'>Inspiring Learning</h3>
//                     <img src="/arrow-white.svg" className='pr-10' alt="" />
//                 </div>
//                 <hr />
//                 <div className='flex justify-between items-center py-5'>
//                     <h3 className='text-6xl font-amigoLight'>Inspiring Learning</h3>
//                     <img src="/arrow-white.svg" className='pr-10' alt="" />
//                 </div>
//                 <hr />

//             </div>
//         </div>
//     );
// };

'use client'

import { motion } from 'framer-motion';
import { useState } from 'react';

export const Offers = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const offerData = [
        {
            title: "Inspiring Learning",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        },
        {
            title: "Building Communities",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        },
        {
            title: "Enduring Influence",
            description: "Our programs are designed to inspire students to excel academically, socially, and personally. By providing the tools, resources, and support they need, we help them unlock their potential, achieve their goals, and build a strong foundation for a successful future."
        }
    ];

    return (
        <div className='min-h-screen flex flex-col gap-20 bg-primary text-white pt-32'>
            <div className='flex flex-col items-center'>
                <h1 className="text-6xl font-amigoBold pb-5">
                    What We&nbsp;
                    <span className="relative inline-block">
                        <span className="relative z-10">Offer</span>
                        <img
                            src="/red-underline.svg"
                            alt="Brush underline"
                            className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
                        />
                    </span>
                </h1>
                <p>
                    NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, <br /> and progress. Learn about our vision, initiatives, and the positive impact we're creating together.
                </p>
            </div>

            <div className='w-full pl-32 flex flex-col pb-20'>
                <motion.hr className='hover:bg-secondary' />
                {offerData.map((offer, index) => (
                    <div key={index}>
                        <div
                            className='flex flex-col cursor-pointer'
                            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                        >
                            <div className='flex justify-between items-center py-5'>
                                <h3 className='text-6xl font-amigoLight hover:text-secondary'>{offer.title}</h3>
                                <motion.img
                                    src="/arrow-white.svg"
                                    className='pr-10 w-28 self-center'
                                    animate={{
                                        rotate: activeIndex === index ? 45 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                    alt=""
                                />
                            </div>
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                    height: activeIndex === index ? "auto" : 0,
                                    opacity: activeIndex === index ? 1 : 0
                                }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden overflow-x-hidden"
                            >
                                <p className="pb-5 text-lg">{offer.description}</p>
                            </motion.div>
                        </div>
                        <motion.hr
                            className='hover:bg-secondary'
                            animate={{
                                marginBottom: activeIndex === index ? "0.5rem" : "0"
                            }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
