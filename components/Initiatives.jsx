"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Calendar, MapPin, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Modal component remains the same as before
const Modal = ({ initiative, isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                >
                    <div className="relative">
                        <div className="relative h-64 w-full">
                            <Image
                                src={initiative.imageUrl}
                                alt={initiative.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mb-4">
                            {initiative.date}
                        </span>
                        <h3 className="text-2xl font-semibold mb-4">{initiative.title}</h3>
                        <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {initiative.fullStory}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

// Redesigned InitiativeCard component with modern hover effects
const InitiativeCard = ({ initiative, index, onSelect }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="group cursor-pointer bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 relative"
        onClick={() => onSelect(initiative)}
    >
        <div className="relative h-56 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/30 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-primary flex items-center gap-1 z-20">
                <Calendar className="w-3 h-3" />
                <span>{initiative.date}</span>
            </div>
            <Image
                src={initiative.imageUrl}
                alt={initiative.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <div className="p-6 relative z-10">
            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {initiative.title}
            </h3>
            <p className="text-gray-600 line-clamp-2 mb-4 text-sm">
                {initiative.description}
            </p>
            <div className="flex items-center text-primary font-medium text-sm mt-auto">
                <span>Learn more</span>
                <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
    </motion.div>
);

// Redesigned InitiativesSection component
const InitiativesSection = ({ title, description, initiatives, buttonText, onButtonClick }) => {
    const [selectedInitiative, setSelectedInitiative] = useState(null);

    return (
        <div className="mb-16">
            <Modal
                initiative={selectedInitiative}
                isOpen={!!selectedInitiative}
                onClose={() => setSelectedInitiative(null)}
            />
            <div className="text-center mb-12">
                <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4"
                >
                    NANMMA Initiatives
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-amigoBold text-primary mb-4"
                >
                    {title}
                </motion.h2>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "120px" }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="h-1 bg-gradient-to-r from-red-500 to-primary mb-4 mx-auto"
                />
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-600 max-w-2xl mx-auto"
                >
                    {description}
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
                {initiatives.map((initiative, index) => (
                    <InitiativeCard
                        key={initiative.id}
                        initiative={initiative}
                        index={index}
                        onSelect={setSelectedInitiative}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
            >
                <button
                    onClick={onButtonClick}
                    className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
                >
                    {buttonText}
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
            </motion.div>
        </div>
    );
};

const InitiativesPreview = () => {
    const router = useRouter();

    const newInitiatives = [
        {
            id: 1,
            date: '2025',
            title: 'Bihar School Project: Vidyaprabha Learning Centres',
            description: 'Transforming education in Bihar through innovative learning centers that provide quality education to underprivileged children aged 8-14 years.',
            fullStory: "The NANMMA Bihar School Project, in partnership with Bright India Foundation & Prayaan Foundation, addresses the critical education crisis in Bihar. With 41% of Bihar's population below the poverty line, we're establishing Vidyaprabha Learning Centres to provide quality education to vulnerable children.\n\nOur innovative three-tier learning system includes:\n- Basic literacy and numeracy foundation\n- Expanded academics and life skills\n- Advanced critical thinking and problem-solving\n\nCentres operate in community spaces with locally trained teachers, providing free education and daily meals. Our goal is to expand from 15 to 50 centres by 2025, reaching more children in need.\n\nEach centre costs ₹1,94,000 ($2,300) annually to operate, covering teacher salaries, student meals, learning materials, and teacher training.",
            imageUrl: '/bihar.jpg'
        },
        {
            id: 2,
            date: '2025',
            title: 'Safe Haven Housing Initiative',
            description: 'Building secure homes for zakat-eligible single mothers and their children, providing stability and hope for vulnerable families.',
            fullStory: "The Safe Haven Housing Initiative aims to provide secure, dignified housing for zakat-eligible single mothers and their children. This comprehensive program addresses the critical need for stable housing among vulnerable families in our community.\n\nThe initiative focuses on:\n- Constructing safe, sustainable housing units\n- Providing stable environments for children's development\n- Creating supportive communities for single-parent families\n\nEach housing project is carefully planned to ensure long-term sustainability and community integration, giving families the foundation they need to build better futures.",
            imageUrl: '/home-completion.jpeg'
        },
        {
            id: 3,
            date: '2025',
            title: 'Medical Aid Support Program',
            description: 'Providing comprehensive medical support to zakat-eligible patients, ensuring access to critical treatments and essential healthcare.',
            fullStory: "NANMMA's Medical Aid Support Program is committed to helping zakat-eligible patients access vital medical care. This initiative ensures that financial constraints don't prevent anyone from receiving necessary medical treatment.\n\nThe program provides:\n- Funding for critical medical treatments\n- Support for essential medications\n- Coverage for surgical procedures\n\nWith transparent allocation of zakat funds and regular reporting, we ensure that every contribution directly impacts patients in need, transforming lives through improved access to healthcare.",
            imageUrl: '/medical-support.jpeg'
        }
    ];

    const previousInitiatives = [
        {
            id: 4,
            date: '2025',
            title: 'Peace Valley Transportation Bus',
            description: 'Providing free specialized transportation services to over 1,000 individuals in need of medical care access.',
            fullStory: 'At PeaceValley, an esteemed initiative by the Kerala Muslim community, we are proud to provide FREE specialized care to nearly 1,000+ individuals. Our comprehensive transportation service ensures that those in need can access vital medical care without any financial burden.',
            imageUrl: '/ambulance.jpeg'
        },
        {
            id: 5,
            date: '2023',
            title: 'Rebuilding Lives in Koottikkal',
            description: 'Constructing homes for flood-affected Zakat-eligible families in Koottikkal, Kerala, restoring hope and stability.',
            fullStory: 'In 2023, NANMMA joined hands with ASER Foundation and Thanal to construct 10 homes for Zakat-eligible families in Koottikkal village, a flood-ravaged region of Kerala. Through generous donations and community support, this project offered a fresh start to families who lost everything.',
            imageUrl: '/donate-home.jpeg'
        },
        {
            id: 6,
            date: '2023',
            title: 'Earth Day Challenge',
            description: 'Successfully planted 10,000 trees across American national forests, engaging youth in environmental conservation.',
            fullStory: 'NANMMA conducted an Earth Day challenge in 2023, engaging youth to raise funds for planting 10,000 trees in national forests. This initiative aimed to contribute to environmental restoration while fostering community engagement.',
            imageUrl: '/community.jpg'
        }
    ];

    return (
        <section id="initiatives" className="w-full py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <InitiativesSection
                    title="Our Initiatives"
                    description="Explore our latest initiatives making an impact in education, housing, and healthcare. Join us in creating sustainable change and empowering communities."
                    initiatives={newInitiatives}
                    buttonText="Discover More Initiatives"
                    onButtonClick={() => router.push('/new-initiatives')}
                />

                <InitiativesSection
                    title="Previous Initiatives"
                    description="Learn about our successful past initiatives that have created lasting positive change in our communities and transformed countless lives."
                    initiatives={previousInitiatives}
                    buttonText="View All Past Initiatives"
                    onButtonClick={() => router.push('/initiatives?year=previous')}
                />
            </div>
        </section>
    );
};

export default InitiativesPreview;
