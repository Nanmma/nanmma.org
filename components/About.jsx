
// "use client"
// import React from 'react'
// import Image from 'next/image'

// import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion"

// const Counter = ({ value, inView }) => {
//     const count = useMotionValue(0)
//     const rounded = useTransform(count, (latest) => Math.floor(latest))

//     React.useEffect(() => {
//         if (inView) {
//             const animation = animate(count, value, {
//                 duration: 2,
//                 ease: "easeOut"
//             })
//             return animation.stop
//         }
//     }, [inView, value, count])

//     return <motion.h3>{rounded}</motion.h3>
// }

// export const About = () => {
//     const ref = React.useRef(null);
//     const isInView = useInView(ref, {
//         once: true,
//         amount: 0.8, // Element needs to be 80% in view
//         margin: "-100px 0px 0px 0px" // Only trigger when 100px from top
//     }); return (
//         <>
//             <div id='about' className='hidden lg:block'>
//                 {/* <div ref={ref} className='bg-primary text-white w-full divide-x h-52 flex items-center'>
//                     <div className='text-4xl w-1/3 flex flex-col items-center'>
//                         <Counter value={500} inView={isInView} />
//                         <p>Members</p>
//                     </div>
//                     <div className='text-4xl w-1/3 flex flex-col items-center'>
//                         <Counter value={10} inView={isInView} />
//                         <p>Years</p>
//                     </div>
//                     <div className='text-4xl w-1/3 flex flex-col items-center'>
//                         <Counter value={800} inView={isInView} />
//                         <p>Reviews</p>
//                     </div>
//                 </div> */}

//                 <div className='flex mx-32 mt-20 pb-20'>
//                     <div className='flex gap-10 flex-col w-1/2'>
//                         <h1 className="text-6xl text-primary font-amigoBold">
//                             About&nbsp;
//                             <span className="relative inline-block">
//                                 <span className="relative z-10">Nanmma</span>
//                                 {/* <img
//                                     src="/pink-underline.svg"
//                                     alt="Brush underline"
//                                     className="absolute left-1/2 transform -translate-x-1/2 bottom-[-10px] w-[100%] z-0"
//                                 /> */}
//                             </span>
//                         </h1>                    <p>NANMMA (North American Network of Malayalee Muslim Associations) is a non-profit organization dedicated to enriching the lives of Malayalee Muslims across North America. Established in 2018 and headquartered in New Jersey, NANMMA fosters social, cultural, and religious unity within the community. Through collaborative initiatives, member engagement, and a commitment to service, NANMMA strives to create a supportive network that promotes inclusivity, personal growth, and community empowerment.</p>
//                         {/* <div className='flex flex-wrap gap-4'>
//                             <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                                 <h4 className='text-xl font-amigoBold'>
//                                     Empowerment
//                                 </h4>
//                                 <p className='text-xs'>
//                                     NANMMA focuses on empowering Malayalee Muslims by fostering inclusivity and providing essential support through education, healthcare, and development programs.
//                                 </p>
//                             </div>
//                             <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                                 <h4 className='text-xl font-amigoBold'>
//                                     Build Bonds
//                                 </h4>
//                                 <p className='text-xs'>
//                                     The organization is committed to uniting the Malayalee Muslim community in North America, strengthening connections, and creating a collective impact.                            </p>
//                             </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                                 <h4 className='text-xl font-amigoBold'>
//                                     Enriching Lives
//                                 </h4>
//                                 <p className='text-xs'>
//                                     By implementing innovative programs, NANMMA has successfully enhanced lives and inspired positive transformations within the community.                            </p>
//                             </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                                 <h4 className='text-xl font-amigoBold'>
//                                     Bright Future
//                                 </h4>
//                                 <p className='text-xs'>
//                                     NANMMA invites everyone to join hands in shaping a stronger, more vibrant future for Malayalee Muslims through shared efforts and progressive initiatives.                            </p>
//                             </div>
//                         </div> */}

//                         <div className='flex flex-col gap-5'>
//                             <div className='flex flex-col gap-2'>
//                                 <h1 className='text-4xl text-primary font-amigoBold'>
//                                     Vision
//                                 </h1>
//                                 <p>
//                                     To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
//                                 </p>
//                             </div>

//                             <div className='flex flex-col gap-2'>
//                                 <h1 className='text-4xl text-primary font-amigoBold'>
//                                     Mission
//                                 </h1>
//                                 <p>
//                                     To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                     <div className='flex items-center justify-center w-1/2'>
//                         <Image src="/disc.png" width={500} height={500} alt='temporary image' />
//                     </div>
//                 </div>
//             </div>
//             <Mobile />
//         </>

//     )
// }

// const Mobile = () => {
//     const mobileRef = React.useRef(null)
//     const isMobileInView = useInView(mobileRef, {
//         once: true,
//         amount: 0.8, // Element needs to be 80% in view
//         margin: "-100px 0px 0px 0px" // Only trigger when 100px from top
//     });
//     return (
//         <div className='lg:hidden'>
//             <div ref={mobileRef} className='bg-primary text-white w-full divide-x h-32 flex items-center'>
//                 <div className='text-2xl w-1/3 flex flex-col items-center'>
//                     <Counter value={500} inView={isMobileInView} />
//                     <p>Members</p>
//                 </div>
//                 <div className='text-2xl w-1/3 flex flex-col items-center'>
//                     <Counter value={10} inView={isMobileInView} />
//                     <p>Years</p>
//                 </div>
//                 <div className='text-2xl w-1/3 flex flex-col items-center'>
//                     <Counter value={800} inView={isMobileInView} />
//                     <p>Reviews</p>
//                 </div>
//             </div>

//             <div className='flex mx-5 mt-20 pb-20'>
//                 <div className='flex gap-5 flex-col text-left'>
//                     <h1 className="text-4xl text-primary font-amigoBold">
//                         About&nbsp;
//                         <span className="relative inline-block">
//                             <span className="relative z-10">Nanmma</span>

//                         </span>
//                     </h1>
//                     <p>NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress. Learn about our vision, initiatives, and the positive impact we're creating together.</p>
//                     {/* <div className='flex flex-wrap justify-center gap-4'>
//                         <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                             <h4 className='text-xl font-amigoBold'>
//                                 Empowerment
//                             </h4>
//                             <p className='text-xs'>
//                                 NANMMA focuses on empowering Malayalee Muslims by fostering inclusivity and providing essential support through education, healthcare, and development programs.
//                             </p>
//                         </div>
//                         <div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                             <h4 className='text-xl font-amigoBold'>
//                                 Build Bonds
//                             </h4>
//                             <p className='text-xs'>
//                                 The organization is committed to uniting the Malayalee Muslim community in North America, strengthening connections, and creating a collective impact.                            </p>
//                         </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                             <h4 className='text-xl font-amigoBold'>
//                                 Enriching Lives
//                             </h4>
//                             <p className='text-xs'>
//                                 By implementing innovative programs, NANMMA has successfully enhanced lives and inspired positive transformations within the community.                            </p>
//                         </div><div className='w-[250px] h-[150px] hover:bg-primary hover:border-primary hover:text-white p-5 text-primary border-secondary border rounded-2xl'>
//                             <h4 className='text-xl font-amigoBold'>
//                                 Bright Future
//                             </h4>
//                             <p className='text-xs'>
//                                 NANMMA invites everyone to join hands in shaping a stronger, more vibrant future for Malayalee Muslims through shared efforts and progressive initiatives.                            </p>
//                         </div>
//                     </div> */}

//                     <div className='flex flex-col gap-5 text-left'>
//                         <div className='flex flex-col gap-2'>
//                             <h1 className='text-2xl text-primary font-amigoBold'>
//                                 Vision
//                             </h1>
//                             <p className='text-sm'>
//                                 To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
//                             </p>
//                         </div>

//                         <div className='flex flex-col gap-2'>
//                             <h1 className='text-2xl text-primary font-amigoBold'>
//                                 Mission
//                             </h1>
//                             <p className='text-sm'>
//                                 To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

"use client"

import React from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

const Counter = ({ value, inView }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.floor);

    React.useEffect(() => {
        if (inView) {
            const animation = animate(count, value, { duration: 2, ease: "easeOut" });
            return animation.stop;
        }
    }, [inView, value, count]);

    return <motion.h3 className="font-bold">{rounded}</motion.h3>;
};

const FeatureCard = ({ title, description }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-md 
            transition-all duration-300 border border-gray-100"
    >
        <h4 className="text-lg md:text-xl font-amigoBold text-primary mb-2 md:mb-3">
            {title}
        </h4>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            {description}
        </p>
    </motion.div>
);

export const About = () => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    const features = [
        {
            title: "Empowering Community",
            description: "Supporting education, healthcare, and development initiatives for our members."
        },
        {
            title: "Cultural Heritage",
            description: "Preserving and celebrating our rich Malayalee Muslim traditions."
        },
        {
            title: "Unity & Support",
            description: "Building strong bonds within our North American community."
        },
        {
            title: "Future Focus",
            description: "Investing in next-generation programs and sustainable growth."
        }
    ];

    return (
        <section id="about" className="pb-8 mt-20 md:pb-16">
            {/* Stats Counter
            <div ref={ref} className="bg-primary text-white mb-8 md:mb-16">
                <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
                        <div className="p-4">
                            <div className="text-3xl md:text-4xl mb-2">
                                <Counter value={500} inView={isInView} />
                            </div>
                            <p className="text-white/80 text-sm md:text-base">Members</p>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 order-2 lg:order-1"
                    >
                        <h1 className="text-3xl md:text-5xl font-amigoBold text-primary text-center lg:text-left">
                            About Nanmma
                        </h1>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center lg:text-left">
                            NANMMA is a vibrant non-profit organization uniting and empowering
                            the Malayalee Muslim community across North America.
                        </p>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                            {features.map((feature, index) => (
                                <FeatureCard key={index} {...feature} />
                            ))}
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="relative aspect-square rounded-2xl overflow-hidden max-w-md mx-auto shadow-lg">
                            <Image
                                src="/disc.png"
                                fill
                                className="object-cover"
                                alt="NANMMA Community"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Vision & Mission */}
                <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {/* Vision Card */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-6 md:p-8 rounded-xl md:rounded-2xl bg-gradient-to-br bg-primary"
                    >
                        <h2 className="text-2xl md:text-3xl font-amigoBold text-white mb-3 md:mb-4 text-center lg:text-left">
                            Our Vision
                        </h2>
                        <p className="text-white text-sm md:text-base leading-relaxed text-center lg:text-left">
                            To build a thriving, inclusive, and resilient Malayalee Muslim community in North America that preserves cultural heritage, nurtures future generations, and serves as a model of unity, compassion, and excellence.
                        </p>
                    </motion.div>

                    {/* Mission Card */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-6 md:p-8 rounded-xl md:rounded-2xl bg-gradient-to-br bg-primary"
                    >
                        <h2 className="text-2xl md:text-3xl font-amigoBold text-white mb-3 md:mb-4 text-center lg:text-left">
                            Our Mission
                        </h2>
                        <p className="text-white text-sm md:text-base leading-relaxed text-center lg:text-left">
                            To unite and empower the Malayalee Muslim community in North America by fostering social, cultural, and religious harmony, promoting personal growth, and supporting collective well-being through collaborative initiatives, education, and community service.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;