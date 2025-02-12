"use client"

// import React, { useState } from 'react';

// const InitiativesGrid = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [selectedInitiative, setSelectedInitiative] = useState(null);

//     const newInitiatives = [
//         {
//             id: 3,
//             date: '2025',
//             title: 'Mental Health Support for Landslide Survivors',
//             description: 'Supporting mental health recovery for Wayanad landslide survivors through professional counseling and medical assistance...',
//             fullStory: 'Following the tragic Wayanad landslide on July 30, 2024, which claimed over 400 lives and left thousands injured, NANMMA has taken a vital step to address the mental health needs of survivors. In partnership with Dr. Moopens Medical College and People Care Health, this initiative focuses on providing systematic mental health screenings, counseling sessions with trained professionals, and access to essential medications.',
//             imageUrl: 'https://images.unsplash.com/photo-1579600161224-cac5a2971069?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//         },
//         {
//             id: 6,
//             date: '2025',
//             title: 'Hyderali Shihab Thangal Academy for Civil Services',
//             description: 'Empowering underprivileged students with civil service coaching, scholarships, and holistic support to shape future leaders...',
//             fullStory: 'The Hyderali Shihab Thangal Academy for Civil Services, under KREA IAS, is committed to empowering students from economically and socially disadvantaged backgrounds. With a focus on bridging gaps in equity and opportunity, the academy offers tailored coaching, scholarships, and holistic development, including critical thinking and ethical leadership. This initiative consistently delivers exceptional results, inspiring marginalized youth to achieve their potential and serve the nation.',
//             imageUrl: 'https://kreaias.com/wp-content/uploads/2023/05/krea-about-image-1.jpeg',
//         },



//     ];

//     const previousInitiatives = [
//         {
//             id: 1,
//             date: '2024',
//             title: 'Peace Valley Transportation Bus',
//             description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, providing FREE specialized care to nearly 1,000+ individuals...',
//             fullStory: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, we are proud to provide FREE specialized care to nearly 1,000+ individuals. Our comprehensive transportation service ensures that those in need can access vital medical care without any financial burden.',
//             imageUrl: '/bus.png',
//         },
//         {
//             id: 2,
//             date: '2024',
//             title: 'Daya Palliative Care (BET)',
//             description: 'Brave Emergency Team (BET) under Daya Palliative care was on ground from day 1 With limited equipment and temps...',
//             fullStory: 'The Brave Emergency Team (BET) under Daya Palliative care has been on the ground since day one, working tirelessly to provide essential care services. Despite initial challenges with limited equipment and temporary facilities, our dedicated team has made a significant impact.',
//             imageUrl: '/daya.png',
//         },
//         {
//             id: 4,
//             date: '2023',
//             title: 'Rebuilding Lives in Koottikkal',
//             description: 'Providing homes to flood-affected Zakat-eligible families in Koottikkal, Kerala, to restore hope and stability...',
//             fullStory: 'In 2023, NANMMA joined hands with ASER Foundation and Thanal to construct 10 homes for Zakat-eligible families in Koottikkal village, a flood-ravaged region of Kerala. Through generous donations and community support, this project offered a fresh start to families who lost everything, symbolizing hope and resilience. NANMMA remains deeply grateful to all who contributed to making this transformative initiative a reality.',
//             imageUrl: 'https://plus.unsplash.com/premium_photo-1663133721947-c0f8201fbc75?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//         },
//         {
//             id: 5,
//             date: '2023',
//             title: 'Earth Day Challenge: Planting 10,000 Trees',
//             description: 'Empowering youth to raise funds for planting 10,000 trees in America’s national forests, leaving a lasting legacy...',
//             fullStory: 'NANMMA conducted an Earth Day challenge in 2023, engaging youth to raise funds for planting 10,000 trees in national forests across America. Partnering with the National Forest Foundation, this initiative aimed to contribute to environmental restoration. NANMMA’s outstanding efforts were recognized by the National Forest Foundation, and these trees will stand as a lasting symbol of hope and sustainability for generations to come.',
//             imageUrl: 'https://plus.unsplash.com/premium_photo-1681140560806-928e8b9a9a20?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//         },
//     ];

//     const openModal = (initiative) => {
//         setSelectedInitiative(initiative);
//         setIsModalOpen(true);
//         document.body.style.overflow = 'hidden';
//     };

//     const closeModal = () => {
//         setIsModalOpen(false);
//         setSelectedInitiative(null);
//         document.body.style.overflow = 'unset';
//     };

//     const InitiativeCard = ({ initiative }) => (
//         <div
//             onClick={() => openModal(initiative)}
//             className="cursor-pointer group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
//         >
//             <div className="relative overflow-hidden rounded-t-lg aspect-[16/9]">
//                 <img
//                     src={initiative.imageUrl}
//                     alt={initiative.title}
//                     className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//                 />
//             </div>
//             <div className="p-4">
//                 <p className="text-xs text-gray-500 mb-1">{initiative.date}</p>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{initiative.title}</h3>
//                 <p className="text-sm text-gray-600 line-clamp-3">{initiative.description}</p>
//             </div>
//         </div>
//     );

//     const Modal = ({ initiative, onClose }) => (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
//             <div className="relative w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
//                 <button
//                     onClick={onClose}
//                     className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white"
//                 >
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                 </button>
//                 <div className="grid md:grid-cols-2">
//                     <div className="relative h-[300px] md:h-[400px]">
//                         <img
//                             src={initiative.imageUrl}
//                             alt={initiative.title}
//                             className="w-full h-full object-cover"
//                         />
//                     </div>
//                     <div className="p-6 md:p-8">
//                         <p className="text-sm text-gray-500 mb-2">{initiative.date}</p>
//                         <h2 className="text-2xl font-bold text-gray-900 mb-4">{initiative.title}</h2>
//                         <p className="text-gray-600">{initiative.fullStory}</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <section className="w-full px-4 sm:px-6 md:px-8 py-12 sm:py-16 bg-gray-50">
//             <div className="max-w-7xl mx-auto">
//                 <h2 className="text-3xl sm:text-4xl font-amigoBold text-primary mb-12">Our Initiatives</h2>

//                 {/* New Initiatives Section */}
//                 <div className="mb-16">
//                     <h3 className="text-2xl sm:text-3xl font-amigoBold text-gray-800 mb-6">New Initiatives</h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                         {newInitiatives.map((initiative) => (
//                             <InitiativeCard key={initiative.id} initiative={initiative} />
//                         ))}
//                     </div>
//                 </div>

//                 {/* Previous Initiatives Section */}
//                 <div>
//                     <h3 className="text-2xl sm:text-3xl font-amigoBold text-gray-800 mb-6">Previous Initiatives</h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                         {previousInitiatives.map((initiative) => (
//                             <InitiativeCard key={initiative.id} initiative={initiative} />
//                         ))}
//                     </div>
//                 </div>
//             </div>
//             {isModalOpen && <Modal initiative={selectedInitiative} onClose={closeModal} />}
//         </section>
//     );
// };

// export default InitiativesGrid;



import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

const InitiativesPreview = () => {
    const router = useRouter();

    // Featured initiatives (showing only 3 most recent/important ones)
    const featuredInitiatives = [
        {
            id: 3,
            date: '2025',
            title: 'Mental Health Support for Landslide Survivors',
            description: 'Supporting mental health recovery for Wayanad landslide survivors through professional counseling and medical assistance...',
            imageUrl: 'https://images.unsplash.com/photo-1579600161224-cac5a2971069?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 1,
            date: '2024',
            title: 'Peace Valley Transportation Bus',
            description: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, providing FREE specialized care to nearly 1,000+ individuals...',
            imageUrl: '/bus.png',
        },
        {
            id: 4,
            date: '2023',
            title: 'Rebuilding Lives in Koottikkal',
            description: 'Providing homes to flood-affected Zakat-eligible families in Koottikkal, Kerala, to restore hope and stability...',
            imageUrl: 'https://plus.unsplash.com/premium_photo-1663133721947-c0f8201fbc75?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }
    ];

    const InitiativeCard = ({ initiative, index }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            onClick={() => router.push('/initiatives')}
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={initiative.imageUrl}
                    alt={initiative.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white px-3 py-1 bg-primary/80 rounded-full text-sm">
                    {initiative.date}
                </span>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {initiative.title}
                </h3>
                <p className="text-gray-600 line-clamp-2 mb-4">
                    {initiative.description}
                </p>
            </div>
        </motion.div>
    );

    return (
        <section className="w-full px-4 py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-amigoBold text-primary mb-4"
                    >
                        Our Initiatives
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto"
                    >
                        Discover how we're making a difference in our community through various initiatives focused on education, healthcare, and social welfare.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {featuredInitiatives.map((initiative, index) => (
                        <InitiativeCard key={initiative.id} initiative={initiative} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                >
                    <button
                        onClick={() => router.push('/initiatives')}
                        className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors group"
                    >
                        View All Initiatives
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default InitiativesPreview;