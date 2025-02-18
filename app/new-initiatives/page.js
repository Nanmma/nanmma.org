"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';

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
                        <img
                            src={initiative.imageUrl}
                            alt={initiative.title}
                            className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                            <div>
                                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                                    {initiative.category}
                                </span>
                            </div>
                            <a
                                href="https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-5 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                Donate Now
                            </a>
                        </div>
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

const NewInitiativesPage = () => {
    const router = useRouter();
    const categories = ["All", "Education", "Housing", "Medical", "Community", "Volunteering"];
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedInitiative, setSelectedInitiative] = useState(null);

    const initiatives = [
        {
            id: 7,
            category: 'Medical',
            title: 'Mental Health Support for Landslide Survivors',
            description: 'Supporting mental health recovery for Wayanad landslide survivors through professional counseling and medical assistance.',
            fullStory: `Following the tragic Wayanad landslide on July 30, 2024, which claimed over 400 lives and left thousands injured, NANMMA has taken a vital step to address the mental health needs of survivors.

Key Services:
• Professional counseling sessions
• Mental health screenings
• Access to essential medications
• Trauma support services

Partnership Details:
• Collaboration with Dr. Moopens Medical College
• Support from People Care Health
• Professional mental health practitioners
• Systematic care approach

Program Features:
• Regular counseling sessions
• Professional mental health support
• Access to medications
• Community healing programs

Impact Goals:
• Support trauma recovery
• Provide ongoing mental health care
• Build community resilience
• Create support networks`,
            imageUrl: 'https://images.unsplash.com/photo-1579600161224-cac5a2971069?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            id: 8,
            category: 'Education',
            title: 'Hyderali Shihab Thangal Academy for Civil Services',
            description: 'Empowering underprivileged students with civil service coaching, scholarships, and holistic support to shape future leaders.',
            fullStory: `The Hyderali Shihab Thangal Academy for Civil Services, under KREA IAS, is committed to empowering students from economically and socially disadvantaged backgrounds.

Program Focus:
• Civil service examination preparation
• Comprehensive coaching support
• Scholarship opportunities
• Leadership development

Key Features:
• Tailored coaching programs
• Focus on critical thinking
• Ethical leadership training
• Holistic development approach

Student Support:
• Full scholarship options
• Study materials and resources
• Mentorship opportunities
• Career guidance

Success Metrics:
• Consistent high performance
• Strong placement record
• Community leadership
• Professional development`,
            imageUrl: 'https://kreaias.com/wp-content/uploads/2023/05/krea-about-image-1.jpeg'
        },
        {
            id: 1,
            category: 'Education',
            title: 'Bihar School Project: Vidyaprabha Learning Centres',
            description: 'Transforming education in Bihar through innovative learning centers that provide quality education to underprivileged children aged 8-14 years.',
            fullStory: `The NANMMA Bihar School Project, in partnership with Bright India Foundation & Prayaan Foundation, addresses the critical education crisis in Bihar where 41% of the population lives below the poverty line.

Our Vidyaprabha Learning Centres feature:

📚 Flexible, Tiered Learning System
• Single Star (Basic): Foundational literacy and numeracy
• Two Star (Intermediate): Expanded academics and life skills
• Three Star (Advanced): Critical thinking and problem-solving

🤝 Community-Driven Model
• Centers operate in village verandas and Anganwadi buildings
• Local teachers trained monthly in child-centric pedagogy
• Free education with daily snacks and activity-based learning

Current Impact:
• 15 operational centres in Kishanganj
• 85% achieve grade-level proficiency within 3 years
• Comprehensive support for vulnerable children

Help Us Expand:
• Goal: 50 centres by 2025
• Annual Cost per Centre: ₹1,94,000 ($2,300)
• Funding needs: Teacher salaries, meals, learning materials`,
            imageUrl: '/bihar.jpg'
        },
        {
            id: 2,
            category: 'Housing',
            title: 'Safe Haven for Single Mothers',
            description: 'Building secure homes and new beginnings for zakat-eligible single mothers and their children.',
            fullStory: `NANMMA's Safe Haven initiative aims to provide secure, dignified housing for zakat-eligible single mothers and their children.

Why This Matters:
• Many single mothers struggle with housing insecurity
• Children need stable environments to thrive
• Secure housing provides foundation for family stability

Our Approach:
• Building safe, sustainable housing units
• Creating supportive community environments
• Providing long-term stability for families

Impact Goals:
• Secure housing for vulnerable families
• Safe spaces for children to grow
• Community support networks

How You Can Help:
• Donate your zakat to fund housing projects
• Spread awareness about the initiative
• Support families in their journey to stability`,
            imageUrl: '/home.jpg'
        },
        {
            id: 3,
            category: 'Medical',
            title: 'Medical Aid Support Program',
            description: 'Providing vital medical support to zakat-eligible patients in need of critical care and treatment.',
            fullStory: `NANMMA's Medical Aid Support Program ensures zakat-eligible patients receive essential medical care and treatment support.

Why We Help:
• Many families struggle with medical expenses
• Critical treatments often delayed due to costs
• Emergency medical needs create financial crisis

Our Support Includes:
• Funding for critical treatments
• Coverage for essential medications
• Support for surgical procedures
• Emergency medical assistance

Program Features:
• Transparent allocation of zakat funds
• Direct support to verified patients
• Regular progress reporting
• Partnership with healthcare providers

Join Our Mission:
• Donate zakat for medical support
• Share information with those in need
• Partner in saving lives`,
            imageUrl: '/medical.jpg'
        },
        {
            id: 4,
            category: 'Education',
            title: 'Student Education Support Initiative',
            description: 'Empowering deserving students with educational support through zakat funds.',
            fullStory: `NANMMA's Education Support Initiative helps bright, deserving students continue their education despite financial constraints.

What We Provide:
• College fee assistance
• Hostel accommodation support
• Learning devices (laptops, tablets)
• Educational materials

Program Impact:
• Direct support to zakat-eligible students
• 100% allocation to education needs
• Regular progress tracking
• Mentorship opportunities

How to Participate:
• Contribute your zakat
• Sponsor a student's education
• Share success stories
• Join our mentor network`,
            imageUrl: '/education.jpg'
        },
        {
            id: 5,
            category: 'Volunteering',
            title: 'NANMMA Volunteering Movement',
            description: 'Join our nationwide volunteering program making a difference across U.S. communities.',
            fullStory: `The NANMMA Volunteering Movement connects passionate individuals with meaningful community service opportunities across the United States.

Program Features:
• Flexible volunteering options
• Both virtual and in-person opportunities
• Skill-based volunteering
• Community outreach initiatives

Impact Areas:
• Local community support
• Educational programs
• Outreach initiatives
• Service projects

Benefits:
• Make meaningful impact
• Build community connections
• Gain leadership experience
• Flexible time commitment

Join Us:
• Register as a volunteer
• Choose your impact area
• Connect with local chapters
• Start making a difference`,
            imageUrl: '/volunteer.jpg'
        },
        {
            id: 6,
            category: 'Community',
            title: 'Community Building Initiative',
            description: 'Strengthening community bonds through collaborative programs and support networks.',
            fullStory: `NANMMA's Community Building Initiative focuses on creating stronger, more connected communities through various support programs.

Key Programs:
• Community support networks
• Cultural exchange activities
• Youth engagement programs
• Senior support services

Objectives:
• Foster community connections
• Support vulnerable members
• Create lasting impact
• Build sustainable networks

Get Involved:
• Join community programs
• Volunteer your skills
• Share resources
• Build local networks`,
            imageUrl: '/community.jpg'
        }
    ];

    const filteredInitiatives = initiatives.filter(initiative => {
        const matchesCategory = activeCategory === "All" || initiative.category === activeCategory;
        const matchesSearch = initiative.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            initiative.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                <div className="text-center mb-4">
                    <button
                        onClick={() => router.push("/")}
                        className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Back
                    </button>
                </div>

                <Modal
                    initiative={selectedInitiative}
                    isOpen={!!selectedInitiative}
                    onClose={() => setSelectedInitiative(null)}
                />

                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-amigoBold text-primary text-center mb-8"
                >
                    New Initiatives 2025
                </motion.h2>

                {/* Search and Filter Section */}
                <div className="mb-8 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search initiatives..."
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                                    ${activeCategory === category
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Initiatives Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    layout
                >
                    {filteredInitiatives.map((initiative, index) => (
                        <motion.div
                            key={initiative.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                        >
                            <div className="relative h-48">
                                <img
                                    src={initiative.imageUrl}
                                    alt={initiative.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <span className="absolute bottom-3 left-3 text-white px-3 py-1 rounded-full bg-black/30 text-sm">
                                    {initiative.category}
                                </span>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{initiative.title}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-3">{initiative.description}</p>
                                <button
                                    onClick={() => setSelectedInitiative(initiative)}
                                    className="text-primary font-medium hover:underline"
                                >
                                    Read full story
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {filteredInitiatives.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No initiatives found matching your criteria
                    </div>
                )}
            </div>
            <FooterNew />
        </div>
    );
};

export default NewInitiativesPage;