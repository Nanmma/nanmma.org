"use client"


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation'; // Added import for router


const Modal = ({ story, isOpen, onClose }) => {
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
                            src={story.image}
                            alt={story.title}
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
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mb-4">
                            {story.category}
                        </span>
                        <h3 className="text-2xl font-semibold mb-4">{story.title}</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {story.fullStory}
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const CharityStories = () => {
    const router = useRouter(); // Initialize router
    const categories = ["All", "Medical", "Housing", "Education", "Emergency"];
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStory, setSelectedStory] = useState(null);


    const stories = [
        {
            title: "Supporting Dana's Educational Journey",
            content: "Dana Zahra, a young girl born blind and partially deaf, received vital assistance needed to thrive in her educational journey through NANMMA's community support. Despite her disabilities, she has shown great determination and is currently studying at a blind school.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&w=800&q=80",
            fullStory: "Dana Zahra, a young girl born blind and partially deaf, received the vital assistance she needed to thrive in her educational and personal journey through NANMMA's community support. Through the community's generous donations, NANMMA could fully cover the costs of Dana's hearing aids when her family reached out for assistance."
        },
        {
            title: "Helping Mahir Overcome Health Challenges",
            content: "Mahir Ashraf, a beloved member of his community, underwent a craniotomy to remove a tumor. Following the surgery, he was unable to work and support his family, including three young children who depend on him.",
            category: "Housing",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
            fullStory: "Mahir Ashraf, a beloved member of his community, recently underwent a craniotomy, changing his life in ways he never expected. Following the surgery, Mahir was left unable to work and support his family. With the help of community-driven initiatives through NANMMA, we raised the funds necessary to assist Muhammad in repaying his debts."
        },
        {
            title: "Building a Better Home for Jenya",
            content: "A hardworking single mother, Jenya now has a completed kitchen in her home. At 52, she tirelessly supports her two college-going children as a domestic cleaner and primary breadwinner.",
            category: "Housing",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
            fullStory: "Thanks to the generosity of the community and the efforts of NANMMA, Jenya, a hardworking single mother, now has a completed kitchen in her home. Previously, Jenya lacked the means to build a kitchen, essential for her family's well-being. With NANMMA's support, we successfully raised the necessary funds to make this a reality."
        },
        {
            title: "Supporting Ayesha's Medical Treatment",
            content: "Ayesha, a former teacher battling POEMS syndrome, received crucial support for her bone marrow transplant costing ₹6 lakh, which her family couldn't afford on a low-paying salary.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
            fullStory: "Ayesha, a former teacher, has been battling POEMS syndrome, a rare and debilitating disease. Her husband, who holds a low-paying job at a firm in Ernakulam, struggled to cover both medical and daily expenses. The estimated cost for a bone marrow transplant was ₹6 lakh—an overwhelming amount for the family. However, thanks to the generosity of NANMMA, the necessary funds were raised."
        },
        {
            title: "Providing Hope for Nadia",
            content: "Suffering from severe elephantiasis, Nadia struggled with mobility while living in deplorable conditions. NANMMA helped construct a modest yet functional home tailored to her needs.",
            category: "Housing",
            image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
            fullStory: "We helped Nadia regain hope when she had nowhere else to turn. Suffering from severe elephantiasis, she struggled to walk and faced immense health challenges, all while living in deplorable conditions at her sister's house—a space without even basic necessities like doors or a proper toilet. Through NANMMA's support, we funded and constructed a modest yet functional home tailored to her needs."
        },
        {
            title: "Supporting Mirza's Medical Education Dream",
            content: "A bright student, Mirza Faheema received support for her medical school coaching program, costing ₹2,14,000, helping her pursue her dream of becoming a doctor.",
            category: "Education",
            image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80",
            fullStory: "We helped Mirza Faheema take a crucial step toward her dream of becoming a doctor. A bright and hardworking student, Mirza excelled in her higher secondary school exams, but the path to medical school required intensive coaching that her family could not afford. NANMMA stepped in to bridge the gap, providing the financial assistance she needed to enroll in a top coaching program."
        },
        {
            title: "Peace Haven Transportation Initiative",
            content: "NANMMA supported Peace Haven's initiative to provide essential transportation for hundreds of patients with chronic illnesses and disabilities, ensuring access to medical treatments.",
            category: "Emergency",
            image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
            fullStory: "Peace Haven, a charitable initiative dedicated to serving individuals with chronic illnesses and disabilities, has been striving to provide essential transportation for hundreds of patients and their families. Through collaborative efforts and NANMMA's support, they secured necessary transportation, alleviating the burden on many families."
        },
        {
            title: "Supporting Nyra's Battle with Leukemia",
            content: "Two-year-old Nyra Mirza, battling B Acute Lymphoblastic Leukemia, received crucial support for her treatment when her father had to leave his job to care for her.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=800&q=80",
            fullStory: "Nyra Mirza, a two-year-old battling B Acute Lymphoblastic Leukemia, has been undergoing intensive treatment at the Regional Cancer Centre in Trivandrum. Her father, the sole breadwinner of the family, had to leave his job to care for her. Through the generosity of the community, NANMMA helped bring hope to a family fighting against all odds."
        },
        {
            title: "Brave Emergency Team Support",
            content: "NANMMA provided crucial support to the Brave Emergency Team (BET) in Wayanad, enabling them to procure essential rescue equipment following devastating landslides.",
            category: "Emergency",
            image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
            fullStory: "The Brave Emergency Team (BET), operating under Daya Pain and Palliative, has been at the forefront of disaster response efforts in Wayanad since 2018. Following a devastating landslide, NANMMA stepped in to provide crucial financial assistance, enabling BET to procure necessary rescue equipment including safety gear."
        },
        {
            title: "Life-Saving Heart Surgery Support",
            content: "NANMMA helped fund a critical coronary artery bypass surgery costing Rs. 4.5 lakhs for a patient who suffered two heart attacks during Ramadan.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1631815588090-d4bfef9b3a02?auto=format&fit=crop&w=800&q=80",
            fullStory: "A patient diagnosed with multivessel coronary heart disease required urgent coronary artery bypass surgery after suffering two heart attacks. The total cost of Rs. 4 to 4.5 lakhs was daunting, but thanks to NANMMA's compassionate efforts, along with community support, the necessary funds were raised."
        },
        {
            title: "Aiding Rayan's Recovery",
            content: "After a severe accident left Rayan hospitalized with leg injuries, NANMMA supported his family through the crisis, enabling his treatment and recovery journey.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
            fullStory: "We helped Rayan and his family when he suffered severe leg injuries that left him hospitalized for over two months. As the sole provider for his wife, children, ailing mother, and two sisters, his family was left without any source of income. NANMMA's support ensured that Rayan could receive the necessary treatment and begin his journey to recovery."
        },
        {
            title: "Supporting Zulaikha's Housing Needs",
            content: "A 56-year-old deaf and mute woman working as a daily wage laborer received support to build a proper home, replacing her makeshift tent-like shelter.",
            category: "Housing",
            image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=800&q=80",
            fullStory: "Zulaikha, a 56-year-old woman who is deaf and mute, has been working tirelessly as a daily wage laborer in nearby households. Despite her hard work, the family was living in dire conditions, sheltered only by a makeshift tent. Through the generosity of the community, NANMMA helped build them a proper 500 sq. ft. house."
        },
        {
            title: "Kadira's Home Completion Project",
            content: "A hardworking cleaning staff member received support to complete her half-built home, providing her family, including her deaf and mute father, with proper shelter.",
            category: "Housing",
            image: "https://images.unsplash.com/photo-1481253127861-534498168948?auto=format&fit=crop&w=800&q=80",
            fullStory: "Kadira, a hardworking cleaning staff member, struggled to make ends meet while caring for her deaf and mute father, all while living in a half-built home that was nearly unlivable. Thanks to the generosity of the NANMMA community, we supported her in making her home livable."
        },
        {
            title: "Supporting Suhara's Daughter's Nursing Education",
            content: "A single mother's talented daughter received financial assistance to pursue nursing education at Najath College of Nursing, ensuring a path to a stable future.",
            category: "Education",
            image: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80",
            fullStory: "Suhara, a single mother striving to make ends meet by working in neighboring homes, faced immense financial hardship. Her daughter secured admission to Najath College of Nursing through merit but struggled with fees. NANMMA's support enabled her to pursue her education without financial barriers."
        },
        {
            title: "Zeinab's Medical and Family Support",
            content: "A differently-abled woman with partial paralysis received support for medical expenses and home repairs while caring for extended family members.",
            category: "Medical",
            image: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=800&q=80",
            fullStory: "Zeinab faced immense financial hardship with no steady income while being responsible for supporting extended family members. Being differently abled with most of her body paralyzed, she required constant medical attention. NANMMA's support helped cover her medical costs and home repairs."
        }
    ];

    const filteredStories = stories.filter(story => {
        const matchesCategory = activeCategory === "All" || story.category === activeCategory;
        const matchesSearch = story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            story.content.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
            <div className="text-center mb-4">
                <button
                    onClick={() => router.push("/charity")}
                    className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    Back
                </button>
            </div>
            <Modal
                story={selectedStory}
                isOpen={!!selectedStory}
                onClose={() => setSelectedStory(null)}
            />

            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-amigoBold text-primary text-center mb-8"
            >
                Charity Stories
            </motion.h2>

            {/* Search and Filter Section */}
            <div className="mb-8 space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search stories..."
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

            {/* Stories Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                layout
            >
                {filteredStories.map((story, index) => (
                    <motion.div
                        key={story.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                    >
                        <div className="relative h-48">
                            <img
                                src={story.image}
                                alt={story.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <span className="absolute bottom-3 left-3 text-white px-3 py-1 rounded-full bg-black/30 text-sm">
                                {story.category}
                            </span>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-3">{story.content}</p>
                            <button
                                onClick={() => setSelectedStory(story)}
                                className="text-primary font-medium hover:underline"
                            >
                                Read full story
                            </button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {filteredStories.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No stories found matching your criteria
                </div>
            )}
        </div>
    );
};

export default CharityStories;



