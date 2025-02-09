import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Users, DollarSign, HeartHandshake, Building } from 'lucide-react';

const DonationDashboard = () => {
    const [activeSection, setActiveSection] = useState('overview');

    const data = {
        total_beneficiaries: 56,
        total_amount_provided: 50615,
        Sadaqa: {
            donations: [
                { beneficiaries: 1, amount: 500, category: "Debt Relief", location: "Kerala" },
                { beneficiaries: 2, amount: 2250, category: "Education", location: "Kerala" },
                { beneficiaries: 6, amount: 7100, category: "Medical", location: "Kerala" },
                { beneficiaries: 5, amount: 2605, category: "Shelter", location: "Kerala" }
            ],
            total: { beneficiaries: 14, amount: 12455 }
        },
        Zakat: {
            donations: [
                { beneficiaries: 4, amount: 4860, category: "Debt Relief", location: "Kerala" },
                { beneficiaries: 2, amount: 3410, category: "Education", location: "Kerala" },
                { beneficiaries: 2, amount: 1300, category: "Livelihood", location: "Kerala" },
                { beneficiaries: 22, amount: 18340, category: "Medical", location: "Kerala" },
                { beneficiaries: 12, amount: 10250, category: "Shelter", location: "Kerala" }
            ],
            total: { beneficiaries: 42, amount: 38160 }
        }
    };

    const categoryImpact = {
        "Medical": {
            total: data.Sadaqa.donations.filter(d => d.category === "Medical")[0].amount +
                data.Zakat.donations.filter(d => d.category === "Medical")[0].amount,
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80"
        },
        "Education": {
            total: data.Sadaqa.donations.filter(d => d.category === "Education")[0].amount +
                data.Zakat.donations.filter(d => d.category === "Education")[0].amount,
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80"
        },
        "Shelter": {
            total: data.Sadaqa.donations.filter(d => d.category === "Shelter")[0].amount +
                data.Zakat.donations.filter(d => d.category === "Shelter")[0].amount,
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80"
        }
    };

    const ImpactCard = ({ number, label, icon: Icon }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-white rounded-3xl p-6 shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-50" />
            <div className="relative z-10">
                <Icon className="w-8 h-8 mb-4 text-gray-600" />
                <h3 className="text-4xl font-bold mb-2">{number}</h3>
                <p className="text-gray-600">{label}</p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-gray-900 opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500" />
        </motion.div>
    );

    const CategoryCard = ({ category, total, image }) => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            className="relative rounded-3xl overflow-hidden h-64"
        >
            <img
                src={image}
                alt={category}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category}</h3>
                <p className="text-3xl font-bold">${total.toLocaleString()}</p>
            </div>
        </motion.div>
    );

    const DonationSection = ({ title, data, color }) => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
        >
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold mb-2">{title}</h2>
                    <p className="text-gray-600">Supporting {data.total.beneficiaries} beneficiaries</p>
                </div>
                <p className="text-4xl font-bold text-gray-900">${data.total.amount.toLocaleString()}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.donations.map((donation, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 ${color}`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-semibold">{donation.category}</h3>
                            <span className="text-2xl font-bold">${donation.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                            <Users className="w-4 h-4 mr-2" />
                            <span>{donation.beneficiaries} beneficiaries</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen pt-24 bg-gray">
            {/* Header */}
            <div className="text-center pt-16 border-b border-gray-100">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="lg:text-5xl text-4xl font-amigoBold text-primary mb-4">Community Impact</h1>
                    <p className="text-gray-600 text-sm lg:text-lg">Tracking Our Journey of Giving Together</p>
                </motion.div>
            </div>

            {/* Hero Section */}
            <div className="">
                <div className="max-w-6xl mx-auto px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ImpactCard
                            number={`$${data.total_amount_provided.toLocaleString()}`}
                            label="Total Impact"
                            icon={DollarSign}
                        />
                        <ImpactCard
                            number={data.total_beneficiaries}
                            label="Lives Touched"
                            icon={Users}
                        />
                        <ImpactCard
                            number="2"
                            label="Active Programs"
                            icon={HeartHandshake}
                        />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-8 py-16">
                {/* Category Impact */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold mb-8">Category Impact</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {Object.entries(categoryImpact).map(([category, { total, image }]) => (
                            <CategoryCard
                                key={category}
                                category={category}
                                total={total}
                                image={image}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Program Details */}
                <div className="space-y-12">
                    <div className="flex justify-center space-x-8 mb-12">
                        <button
                            onClick={() => setActiveSection('overview')}
                            className={`px-6 py-2 rounded-full ${activeSection === 'overview' ? 'bg-primary text-white' : 'text-gray-600'}`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveSection('sadaqa')}
                            className={`px-6 py-2 rounded-full ${activeSection === 'sadaqa' ? 'bg-primary text-white' : 'text-gray-600'}`}
                        >
                            Sadaqa
                        </button>
                        <button
                            onClick={() => setActiveSection('zakat')}
                            className={`px-6 py-2 rounded-full ${activeSection === 'zakat' ? 'bg-primary text-white' : 'text-gray-600'}`}
                        >
                            Zakat
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeSection === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-16"
                            >
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold">Sadaqa Overview</h3>
                                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                                        <p className="text-4xl font-bold mb-4">${data.Sadaqa.total.amount.toLocaleString()}</p>
                                        <p className="text-gray-600">{data.Sadaqa.total.beneficiaries} beneficiaries supported</p>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold">Zakat Overview</h3>
                                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                                        <p className="text-4xl font-bold mb-4">${data.Zakat.total.amount.toLocaleString()}</p>
                                        <p className="text-gray-600">{data.Zakat.total.beneficiaries} beneficiaries supported</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                        {activeSection === 'sadaqa' && (
                            <DonationSection
                                title="Sadaqa Programs"
                                data={data.Sadaqa}
                                color="border-emerald-500"
                            />
                        )}
                        {activeSection === 'zakat' && (
                            <DonationSection
                                title="Zakat Programs"
                                data={data.Zakat}
                                color="border-blue-500"
                            />
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default DonationDashboard;