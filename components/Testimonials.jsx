"use client"

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';

const testimonials = [
    {
        id: 1,
        content: `അസ്സലാമുഅലൈകും വറഹ്മത്തുല്ലാഹ്... "നന്മക്ക്" നന്മകളുടെ പൂക്കാലമുണ്ടാകട്ടെ. ജീവനോപാതിക്കായി ഏതെങ്കിലും ഒരു തൊഴിലെടുത്ത് ജീവിക്കാൻ സാധിക്കാത്ത ഒരു മനുഷ്യൻ പള്ളികൾക്കുമുമ്പിലിരുന്നു യാചനയിലാണ്. അന്നന്ന് മനുഷ്യ സ്നേഹികൾ നൽകുന്നനാണയത്തുട്ടുകൾ അയാൾക്കും കുടുംബത്തിനും ഭക്ഷണത്തിന് പോലും തികയില്ല. വീടില്ലാത്തതിനാൽ വാടക വീട്ടിലാണ് താമസം. മാസവസാനം ഓരോ ദിവസവും പുലരുന്നത് വാടകക്കാരനെ മുന്നിൽ കാണുന്ന ഉൾഭയത്തോടെയാണ്. ആയിടക്കാണ് മുറിഞ്ഞ് വീഴുന്ന അക്ഷരങ്ങൾ കൊണ്ടും, ആങ്ങ്യ ഭാഷകൾ കൊണ്ടും അദ്ദേഹം അനുഭവിക്കുന്ന വേദനകൾ നമുക്കു മുന്നിലെത്തുന്നത്. ഭൂമിയും വേണം അതിലൊരു വീടും വേണം. സാധിക്കും, സർവ്വശക്തൻ എല്ലാം സാധിപ്പിച്ചു തരും എന്ന ദൃഡ വിശ്വാസത്തോടെയാണ് ഇറങ്ങി പുറപ്പെട്ടത്. പലരോടെന്നപോലെ കമാൽ സാഹിബിലൂടെ "നന്മ" യിലേക്കും അപേക്ഷ നൽകി. അൽഹംദുലില്ലാഹ് നിങ്ങളുടെ നീക്കിയിരിപ്പിൽ നിന്ന് നിങ്ങളയച്ചതായ അമ്പതിനായിരം രൂപ (50000) നമ്മളുടെ ഇടയിലുള്ള ആസഹോദരനുവേണ്ടി അവരുടെ എക്കൗണ്ടിൽ എത്തിക്കഴിഞ്ഞു. വീടിൻ്റെ പ്രവൃത്തികൾ നടന്നുവരുന്നു. പൂർത്തികരിച്ചിട്ടില്ല. ഇനിയും സഹായങ്ങളൾ ലഭിക്കുമെന്ന് തന്നെയാണ് പ്രതീക്ഷ. ഇൻശാ അല്ലാഹ്. സാഹചര്യങ്ങൾ അനുകൂലമാക്കി ആ വീടിൻ്റെ പണി പൂർത്തീകരിച്ചു തന്നെ ആസഹോദരനെ ഏൽപിക്കും. (ഇൻശാ അല്ലാഹ്) ഈ പ്രവർത്തനത്തിൻ്റെ ഒപ്പം ചേരാൻ സന്മനസ്സ് കാണിച്ച "നന്മയുടെ" എല്ലാ സഹോദരക്കൾക്കും അല്ലാഹുവിൻ്റെ അറ്റമില്ലാത്ത അനുഗ്രഹങ്ങൾ ഇരുലോകത്തും ലഭിക്കുമാറാകട്ടെ. ആമീൻ.`,
        author: "സഹോദരൻ അബ്ദുല്ല കരുവഞ്ചേരി",
        location: "Kerala"
    },
    {
        id: 2,
        content: "Assalamualaikum Nanma Families, I would like to share a heartfelt story of the impact Nanma families have had in supporting those going through difficult times. This particular family hails from my hometown in Chavakkad, Trichur. They have seven children --- six daughters and one son. Their father passed away many years ago, and the family has been surviving on the modest income their mother earns from her tailoring work. The family primarily relies on the Zakat they receive during the month of Ramadan, along with assistance from neighboring families. Five of the six daughters have been married with the support of the local community and the Mahallu committee. Recently, their son, who is studying in Aluva, was involved in a serious accident while working part-time as a food delivery driver. He required multiple surgeries, and the family found themselves in a dire situation due to the mounting hospital expenses. Thanks to the generous contributions from local families and Nanma Charity, they were able to cover the majority of the medical debts. I would like to express my deepest gratitude to everyone who has been a part of this compassionate initiative. May Allah bless you all abundantly and grant you the ability to continue reaching out to those in need. Ameen.",
        author: "Community Member",
        location: "Chavakkad, Trichur"
    },
    {
        id: 3,
        content: "അസ്സലാമു അലൈകും, എന്റെ മകന്റെ ചികിത്സക്കും സർജറി ഉൾപ്പടെ 3 ലക്ഷം രൂപയോളം കടം വാങ്ങിയും പണ്ടം പണയം വച്ചും ചികിത്സിച്ചു. ആ ചികിത്സാ ചിലവിലേക് നൻമ്മ യൂസ് ഭാരവാഹികളോട് സഹായം അഭ്യർത്തിച്ചിരുന്നു. 5/02/25 ന്  എന്റെ അക്കൗണ്ടിലേക് 101,636 രൂപ താഹ ഷെരിഫ് വഴി ക്രെഡിറ്റ് ആയിട്ടുണ്ട്. ഇതിന് വേണ്ടി പ്രവർത്തിച്ച നൻമ്മ യൂസ് ലെ എല്ലാ അംഗങ്ങൾക്കും ഞങ്ങൾ ഹൃദയപൂർവം നന്ദി പറയുന്നതോടൊപ്പം അല്ലാഹു ദീർഗ്ഗയുസും ആരോഗ്യവും ആഫിയത്തും ബറകത്തും നൽകുമാറാകട്ടെ. ആമീൻ.",
        author: "സുബൈദ അഹമ്മദ്",
        location: "Kerala",
        isVisual: true
    },
    {
        id: 4,
        content: "Assalamu alaikum. Last year, I had reached out for financial help to assist a non-Muslim neighbor in renovating her kitchen, which was in really bad shape. NANMMA responded immediately, providing financial assistance, and with additional help from the local community, the renovation was successfully completed. The beneficiary is truly grateful and has asked me to pass along her heartfelt thanks to everyone who contributed. Sharing some before and after pictures/videos so you can see the impact of your support.",
        author: "Community Helper",
        location: "Local Community"
    },
    {
        id: 5,
        content: "This is a food kit program run by an organization in my hometown. I know the organizers very well. They are doing an amazing work by vetting the beneficiaries for the eligibility and delivering the kit every month. Nanmma has sponsored 100 kits.",
        author: "Local Organizer",
        location: "Hometown Community"
    },
    {
        id: 6,
        content: "Assalamualaikum all. With your generous help, the sister was able to complete all the major work for their house and house is in a good living condition now. Rooms and toilets are built, concrete roofing is done, doors and windows are installed and the plastering of the walls are done. They said they are constantly making dua for everyone who made this happen. Seattle MMAS, NANMMA and Bay Area MM community were the primary contributors for this project.",
        author: "Project Coordinator",
        location: "Seattle & Bay Area"
    },
    {
        id: 7,
        content: "Salam, I just want to Thank NANMMA for supporting a zakat eligible charity request for a family that I shared. The beneficiary is a women from Cherppulasseri, Palakkad DT who is a breast cancer patient. Her husband is having mental health issues and not able to work or generate any income for the family. They along with their children are living in rental properties for years. The elder daughter of the couple got married on October 20th and family was looking for financial support to meet family and Marriage expenses. NANMMA charity approved the support request that I submitted and made necessary payments to the family on time. It was critical help for the family to meet some essential marriage expenses. In addition to that few individuals from Seattle also made individual contributions which was passed on to the family. The family has expressed their sincere gratitude to NANMMA and the individual who supported them at this important time.",
        author: "Community Member",
        location: "Cherppulasseri, Palakkad"
    },
    {
        id: 8,
        content: "Assalamu Alaikkum WRWB, Thank you so much Nanmma families for helping Rahath K N, to pay her college fees for 2nd year BSc Nursing course! Alhamdulillah close to 1 lakh, this is such a great help for students like her to build her career and dream. May Allah bless you all in your wealth and health and with greater rewards here and hereafter!",
        author: "Education Supporter",
        location: "Kerala"
    },
    {
        id: 9,
        content: "To The President NANMMA - USA, I am Ashtami, a third-year Physiotherapy student at Excel College, Erode, and I have successfully passed all my exams with good grades. My annual tuition fee is ₹93,000, plus ₹65,000 for hostel expenses. Due to my family's financial difficulties and the high-interest rates on education loans, funding my studies has been challenging. However, with NANMMA's generous support, I received ₹90,331 in educational aid from NANMMA this week, which helped me pay my fees for this year. I sincerely thank NANMMA for its invaluable support. On behalf of myself and my family, I extend my heartfelt gratitude and best wishes to NANMMA and its dedicated team. Your consideration has made a significant difference in my education and future.",
        author: "Ashtami PS",
        location: "Eranellur, Thrissur"
    },
    {
        id: 10,
        content: `അസ്സലാമു അലൈക്കും

ബഹുമാനപ്പെട്ട നന്മ കൂട്ടായിമയ്ക്,

ഞാൻ ഒരു ബി. എസ്‌സി. നഴ്‌സിംഗ് രണ്ടാം വർഷ വിദ്യാർത്ഥിനിയാണ്. എനിക്ക് പഠിക്കാണുള്ള ആഗ്രഹം കൊണ്ടാണ് ഈ കോഴസ് തിരഞ്ഞെടുത്തത്. വളരെയധികം സാമ്പത്തിക ബുദ്ധിമുട്ടുകൾ അനുദവിക്കുന്ന കുടുംബമാണ് എൻറ്റത്. ഉമ്മയും അനിയത്തിയും അടങ്ങുന്ന കുടുംബമാണെന്റേതു. വളരെ  പ്രായാസം നിറണ സമയത്താണ്  ഈ കോഴ്‌സിന് അഡിഷൻ എടുത്തത്. കടം വാങ്ങിയാണ് എൻ്റെ ആദ്യവർഷ ഫീസൊക്കെ  അടച്ചത്. ഇങ്ങനെയുള്ള സന്ദർഭത്തിലാണ് നന്മ കൂട്ടായ്‌മയെ പറ്റി അറിയുന്നത്. അങ്ങനെ- ഈ സ്കോളർഷിപ്പിന് അപേക്ഷിച്ചത്. ഈ സ്കോളർഷിപ്പ് ലഭിച്ചതിലൂടെയാണ് രണ്ടാം വർഷ - ഫീസും ഒന്നാം വർഷ ഫീസ് അടച്ച കടങ്ങളും ഞങ്ങൾ ക്ക് വീട്ടാൻ സാധിച്ചത്. അത്രയും പയാനം നിറഞ്ഞ സാഹചര്യത്തിലാണ് ഈ സ്കോളർഷിപ്പ് ലദിച്ചത്. ആ ഒരു സഹായം കൊണ്ടാണ് ഞാൻ ഇന്ന് പഠിക്കുന്നത്. 

ഞങ്ങളുടെ പ്രയാസം മനസ്സി ലാക്കി ഞങ്ങളെ സഹായിച്ച എല്ലാ വ്യക്തികളെയും പടച്ചോൻ അന്നുഗ്രഹിക്കട്ടെ. ഞങ്ങളുടെ ദുആയിൽ എല്ലാവരെയും ഞങ്ങൾ ഉൾപ്പെടുത്തടുന്നുണ്ട്. എല്ലാവർക്കും ദീർഘായുസ്സും ആഫിയത്തും പടച്ചോൻ നൽകി അനുഗ്രഹിക്കട്ടെ. ഇനിയും എന്നെ പോലെയുള്ള കുട്ടികളെ സഹായിക്കാൻ ഈ കൂട്ടായ് മക്ക കഴിക്കട്ടെ, പടച്ചോൻ അനുഗ്രഹിക്കട്ടെ. ആമീൻ യാ റബ്ബൽ ആലമിൽ`,
        author: "ബി.എസ്‌സി നഴ്‌സിംഗ് വിദ്യാർത്ഥിനി",
        location: "Kerala"
    },
    {
        id: 11,
        content: `ബഹുമാന്യരെ
നൻമ എന്ന സംഘടനയുടെ കൂട്ടായ പ്രവൃത്ത ഫലമായി കഴിഞ്ഞ വർഷം എൻ്റെ മകൻ്റെ കുട്ടി [ റയാൻ യാസീർ ] 5 വയസ്സ് BRON MARO CANCER ആയിട്ട് RCC തിരുവനന്തപുരം ചികിത്സയി ലാ യി രു ന്ന സമയത്ത് ഞങ്ങളുടെ കുടുബത്തിൻ്റെ പ്രയാസം അറിഞ്ഞപ്പോൾ എന്നോട് ഒരു ആ പേക്ഷ സമർപ്പിക്കാൻ പറയുകയും ഞാൻ ആപേക്ഷ വെച്ചതിൻ്റെ ഫലമായി എൻ്റെ കുടുബത്തിന് 50000 രൂപയുടെ അടുത്ത് നൻന്മ സഘടനക്ക് എത്തിച്ച് തരാൻ സാധിച്ചു
ഇങ്ങനെയുള്ള ഒരു സംഘടനക്ക് ഇനിയും രോഗം കൊണ്ട് ബുദ്ധിമുട്ടുന്നവർക്ക് താങ്ങും തണലുമാവും മാവാൻ കഴിയും
റബ്ബ് റമളാമസത്തിൽ വലിയ പ്രവൃത്തനം എത്തിക്കാൻ കഴിയട്ടെ ..... ഇതിൽ പ്രവ്യത്തിക്കുന്ന എ.ല്ലാ അഗo ങ്ങൾക്കും റബ്ബ് അർഹമായ പ്രതിഫലം നൽകട്ടെ`,
        author: "അബുബക്കർ",
        location: "മുള്ളൂർക്കര"
    },
    {
        id: 12,
        content: "Assalamu Allaikum. This is one of the projects we did via NANMA. A widow of young age with 2 little kids some how managed to build a skeleton of the house, but unable to complete the house and was left as is since all their funds were dried out. Through NANMA we sponsored to finish up the project so that they can move in. Alhamdullilah and with our support they are ready to move in. May Allah bless everyone in this group for their contribution.",
        author: "Musthafa",
        location: "NANMMA Volunteer"
    },
    {
        id: 13,
        content: "എന്റെ പേര് മുഹ്സിന (30 വയസ്സ്). 2 കുട്ടികൾ ആൺ ഉള്ളത്. ഒരാൾക് 10 വയസ്സും രണ്ടാമത്തിന് 2 വയസ്സും. ഞങ്ങളുടെ അത്താണിയും കുടുംബനാഥനുമായ ഭർത്താവ് കോവിഡ് വന്നു മരണപെട്ടു. ഞങ്ങൾക്ക് ജീവിക്കാൻ വീട് എന്ന് ഉള്ളത് ഞങ്ങളുടെ സ്വപ്നമായിരുന്നു. ആഗ്രഹം കൊണ്ട് വീടിന്റെ താരപ്പണി തുടങ്ങി കഴിഞ്ഞിരുന്നു. സുമനസുകളുടെ സഹായം കൊണ്ട് വീട് പണി തുടങ്ങി, എനിക്ക് ജോലി ഒന്നും തന്നെ ഇല്ല. തണൽ എന്ന സംഘടന ഞങ്ങള്ക് തന്ന സാമ്പത്തിക സഹായം കൊണ്ടാണ് വീടിന്റെ തേപ്പും മറ്റ് കാര്യങ്ങളും ചെയ്ത വന്നത്, തണൽ തന്ന സഹായം ഒരിക്കലും മറക്കില്ല. ഞനും എന്റെ മക്കളും അതിയായി സന്തോഷിക്കുന്നു. ഞങ്ങളുടെ പ്രാർത്ഥനയിൽ നിങ്ങൾ ഇപ്പോഴും ഉണ്ടാവും. എല്ലാ വിത നന്ദിയും രേഖപെടുത്തുന്നു.",
        author: "മുഹ്സിനയും കുട്ടികളും",
        location: "Kerala",
        image: "/muhsina.jpeg"
    },
    {
        id: 14,
        content: "This is the story of a dear friend and classmate of mine, a man who once led a humble yet content life with his family. He made his living selling fish on his two-wheeler, working hard every day to provide for his loved ones. A few years ago, he faced a severe medical crisis, one that drained nearly all of his family's savings. Alhamdulillah, he recovered, but his physical condition no longer allowed him to continue his work as before. Despite these challenges, he held onto a dream—he had purchased a small piece of land and had begun laying its foundation. Seeing his struggle, we, his classmates from 10A (The legendary Arabic-first-language division, known for our 'fluency' in both Arabic and mischief :)-2000 batch ), made a commitment: we would not let him stand alone. We promised to complete his home for him. With only our trust in Allah as our capital, we moved forward. At first, generous pledges poured in, and the work progressed smoothly. But we literally got stuck at some point and at that critical moment, I reached out to NANMMA. Their team conducted a thorough background check and, recognizing the genuine need, approved a donation to help us continue the effort. Alhamdulillah, I had the privilege of visiting his completed home just days before the housewarming last January. Standing there, I could see the joy and gratitude in his eyes. He conveyed his heartfelt thanks and endless duas to the entire NANMMA family. Today, I pass along that message to all my brothers and sisters here.",
        author: "Community Member",
        location: "Class of 2000",
        image: "/friend-house.jpeg"
    },
    {
        id: 15,
        content: "Assalamu Alaikum all, On behalf of needy families, I extend heartfelt gratitude to Nanmma organization for zakat contributions, which have played a pivotal role in building homes for underprivileged families in Kerala. Alhamdulillah, your support has truly transformed lives and brought hope to many families. May Allah (SWT) bless and reward you abundantly for your kindness and continued dedication to this noble cause. Below are some of the homes Nanmma contributed to.",
        author: "Housing Project Coordinator",
        location: "Kerala",
        image: "/new-home.jpeg",
        additionalImages: ["/new-home1.jpeg"]
    }
];


const TestimonialsSection = () => {
    const [selectedTestimonial, setSelectedTestimonial] = useState(null);
    const [filter, setFilter] = useState('all');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useRef(null);
    const sliderRef = useRef(null);
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Generate location filters from testimonials
    const locations = ['all', ...new Set(testimonials.map(t => t.location))];

    useEffect(() => {
        // Check if we're on mobile
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    useEffect(() => {
        // Check if the URL has a hash and if it's for testimonials
        if (typeof window !== 'undefined') {
            const hash = window.location.hash;
            if (hash === '#testimonials' && sectionRef.current) {
                // Add a slight delay to ensure DOM is ready
                setTimeout(() => {
                    sectionRef.current.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [pathname, searchParams]);

    const filteredTestimonials = filter === 'all'
        ? testimonials
        : testimonials.filter(t => t.location === filter);

    // For mobile slider navigation
    const nextSlide = () => {
        setCurrentSlide(prev => (prev === filteredTestimonials.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide(prev => (prev === 0 ? filteredTestimonials.length - 1 : prev - 1));
    };

    // Handle touch swipe for mobile slider
    const handleTouchStart = (e) => {
        const touchDown = e.touches[0].clientX;
        sliderRef.current = touchDown;
    };

    const handleTouchMove = (e) => {
        if (!sliderRef.current) return;

        const touchDown = sliderRef.current;
        const currentTouch = e.touches[0].clientX;
        const diff = touchDown - currentTouch;

        // If swiped enough (more than 5px)
        if (diff > 5) {
            nextSlide();
        } else if (diff < -5) {
            prevSlide();
        }

        sliderRef.current = null;
    };

    return (
        <div id="testimonials" ref={sectionRef} className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl lg:text-5xl font-amigoBold text-primary mb-4"
                    >
                        Voices of Impact
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto"
                    >
                        Real stories from the lives touched by NANMMA's community initiatives and charitable work
                    </motion.p>

                    {/* Filter section */}
                    <div className="mt-6 relative">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex items-center gap-2 mx-auto px-4 py-2 bg-white rounded-full shadow-md text-primary font-medium hover:bg-gray-50 transition-colors"
                        >
                            <Filter size={16} />
                            <span>{filter === 'all' ? 'All Stories' : filter}</span>
                        </button>

                        {isFilterOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute z-10 mt-2 left-1/2 transform -translate-x-1/2 bg-white shadow-xl rounded-lg py-2 px-1 w-64 max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20"
                            >
                                <div className="flex justify-between items-center px-3 pb-2 border-b border-gray-100">
                                    <p className="text-sm font-medium">Filter by location</p>
                                    <button onClick={() => setIsFilterOpen(false)} className="text-gray-400 hover:text-gray-600">
                                        <X size={16} />
                                    </button>
                                </div>
                                {locations.map(location => (
                                    <button
                                        key={location}
                                        className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${filter === location ? 'bg-primary/10 text-primary font-medium' : 'text-gray-600'}`}
                                        onClick={() => {
                                            setFilter(location);
                                            setIsFilterOpen(false);
                                        }}
                                    >
                                        {location === 'all' ? 'All Stories' : location}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Mobile Slider View */}
                {isMobile && (
                    <>
                        <div className="relative mb-12">
                            <div
                                className="overflow-hidden"
                                onTouchStart={handleTouchStart}
                                onTouchMove={handleTouchMove}
                            >
                                {filteredTestimonials.length > 0 ? (
                                    <div className="px-2">
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={currentSlide}
                                                initial={{ opacity: 0, x: 100 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                transition={{ duration: 0.3 }}
                                                className="bg-white rounded-xl shadow-lg overflow-hidden"
                                            >
                                                {filteredTestimonials[currentSlide].image && (
                                                    <div className="relative h-48 overflow-hidden">
                                                        <Image
                                                            src={filteredTestimonials[currentSlide].image}
                                                            alt={`Testimonial from ${filteredTestimonials[currentSlide].author}`}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                                        <div className="absolute bottom-3 left-4 right-4">
                                                            <p className="text-white font-medium text-lg">{filteredTestimonials[currentSlide].author}</p>
                                                            <p className="text-white/80 text-sm">{filteredTestimonials[currentSlide].location}</p>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="p-5">
                                                    {!filteredTestimonials[currentSlide].image && (
                                                        <div className="flex items-start mb-3">
                                                            <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center mr-2">
                                                                <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-primary">{filteredTestimonials[currentSlide].author}</p>
                                                                <p className="text-xs text-gray-500">{filteredTestimonials[currentSlide].location}</p>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="relative">
                                                        <p className="text-gray-700 text-sm leading-relaxed max-h-36 overflow-hidden">
                                                            {filteredTestimonials[currentSlide].content.length > 250
                                                                ? filteredTestimonials[currentSlide].content.substring(0, 250) + "..."
                                                                : filteredTestimonials[currentSlide].content}
                                                        </p>
                                                        {filteredTestimonials[currentSlide].content.length > 250 && (
                                                            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent"></div>
                                                        )}
                                                    </div>

                                                    {filteredTestimonials[currentSlide].content.length > 250 && (
                                                        <div className="mt-3 text-right">
                                                            <button
                                                                onClick={() => setSelectedTestimonial(filteredTestimonials[currentSlide])}
                                                                className="text-primary text-sm font-medium hover:underline"
                                                            >
                                                                Read more
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <div className="text-center py-16">
                                        <p className="text-xl text-gray-500">No testimonials found for this location.</p>
                                        <button
                                            onClick={() => setFilter('all')}
                                            className="mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                                        >
                                            View all testimonials
                                        </button>
                                    </div>
                                )}
                            </div>

                            {filteredTestimonials.length > 1 && (
                                <>
                                    <button
                                        onClick={prevSlide}
                                        className="absolute top-1/2 -left-2 transform -translate-y-1/2 h-10 w-10 bg-white/80 rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
                                        aria-label="Previous testimonial"
                                    >
                                        <ChevronLeft size={20} className="text-primary" />
                                    </button>
                                    <button
                                        onClick={nextSlide}
                                        className="absolute top-1/2 -right-2 transform -translate-y-1/2 h-10 w-10 bg-white/80 rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
                                        aria-label="Next testimonial"
                                    >
                                        <ChevronRight size={20} className="text-primary" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Pagination dots for mobile */}
                        {filteredTestimonials.length > 1 && (
                            <div className="flex justify-center gap-2 mb-8">
                                {filteredTestimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`h-2 rounded-full transition-all ${index === currentSlide ? "w-6 bg-primary" : "w-2 bg-gray-300"
                                            }`}
                                        aria-label={`Go to slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* Desktop Grid Layout */}
                {!isMobile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, staggerChildren: 0.1 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                    >
                        {filteredTestimonials.map((testimonial) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                                onClick={() => setSelectedTestimonial(testimonial)}
                                className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer
                                    ${testimonial.content.length > 300 ? 'row-span-2' : ''}
                                    ${testimonial.image ? 'md:col-span-1' : ''}
                                `}
                            >
                                {testimonial.image && (
                                    <div className="relative h-48 overflow-hidden">
                                        <Image
                                            src={testimonial.image}
                                            alt={`Testimonial from ${testimonial.author}`}
                                            fill
                                            className="object-cover transition-transform hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-3 left-4 right-4">
                                            <p className="text-white font-medium text-lg">{testimonial.author}</p>
                                            <p className="text-white/80 text-sm">{testimonial.location}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="p-5">
                                    {!testimonial.image && (
                                        <div className="flex items-start mb-3">
                                            <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center mr-2">
                                                <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-primary">{testimonial.author}</p>
                                                <p className="text-xs text-gray-500">{testimonial.location}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="max-h-32 overflow-hidden relative">
                                        <p className="text-gray-700 text-sm leading-relaxed">
                                            {testimonial.content.length > 250
                                                ? testimonial.content.substring(0, 250) + "..."
                                                : testimonial.content}
                                        </p>
                                        {testimonial.content.length > 250 && (
                                            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent"></div>
                                        )}
                                    </div>

                                    {testimonial.content.length > 250 && (
                                        <div className="mt-3 text-right">
                                            <span className="text-primary text-sm font-medium hover:underline">Read more</span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {/* Empty state for desktop if no testimonials match the filter */}
                {!isMobile && filteredTestimonials.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500">No testimonials found for this location.</p>
                        <button
                            onClick={() => setFilter('all')}
                            className="mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                        >
                            View all testimonials
                        </button>
                    </div>
                )}

                {/* Modal for full testimonial */}
                <AnimatePresence>
                    {selectedTestimonial && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
                            onClick={() => setSelectedTestimonial(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="p-6 flex justify-between items-center border-b">
                                    <h3 className="text-xl font-bold text-primary">Testimonial</h3>
                                    <button
                                        onClick={() => setSelectedTestimonial(null)}
                                        className="p-1 rounded-full hover:bg-gray-100"
                                    >
                                        <X size={20} className="text-gray-500" />
                                    </button>
                                </div>

                                <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                                    {selectedTestimonial.image && (
                                        <div className="relative h-64 sm:h-80 mb-6 rounded-lg overflow-hidden">
                                            <Image
                                                src={selectedTestimonial.image}
                                                alt={`Testimonial from ${selectedTestimonial.author}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <div className="mb-6">
                                            <svg className="h-8 w-8 text-primary/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                            </svg>
                                            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                                                {selectedTestimonial.content}
                                            </p>
                                        </div>

                                        {selectedTestimonial.additionalImages && (
                                            <div className="grid grid-cols-2 gap-4 my-6">
                                                {selectedTestimonial.additionalImages.map((img, idx) => (
                                                    <div key={idx} className="relative h-48 rounded-lg overflow-hidden">
                                                        <Image
                                                            src={img}
                                                            alt={`Additional image ${idx + 1}`}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="mt-6 pt-6 border-t border-gray-100">
                                            <p className="font-amigoBold text-primary text-lg">{selectedTestimonial.author}</p>
                                            <p className="text-gray-500">{selectedTestimonial.location}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                                    <button
                                        onClick={() => setSelectedTestimonial(null)}
                                        className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default TestimonialsSection;