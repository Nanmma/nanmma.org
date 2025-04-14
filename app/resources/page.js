import Image from 'next/image';
import Link from 'next/link';
import { FiDownload, FiFile, FiCalendar } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import Footer from '@/components/FooterNew';

export const metadata = {
    title: 'Resources | NANMMA',
    description: 'Download resources and documents from NANMMA including meeting minutes, reports, and more.',
};

const ResourcesPage = () => {
    const resources = [
        {
            id: 1,
            title: 'How to save on TAX with Donor Advised Fund (DAF)',
            description: 'Learn how to maximize your tax benefits through strategic giving with Donor Advised Funds. This guide provides essential information for tax-efficient charitable contributions.',
            fileType: 'PDF',
            date: 'April 2024',
            link: 'https://drive.google.com/file/d/1LVbXXm50Bf2_OOO_ANnSW7OimuA0wZjV/view',
            directDownload: 'https://drive.google.com/uc?export=download&id=1LVbXXm50Bf2_OOO_ANnSW7OimuA0wZjV',
            featured: true,
        },
        {
            id: 2,
            title: 'Annual General Body Meeting',
            description: 'Minutes and presentations from the Annual General Body Meeting.',
            fileType: 'PDF',
            date: 'January 15, 2025',
            link: 'https://drive.google.com/file/d/1bZuiuQxG6rvEXBmNuOwSlKtT0zts1zQw/view?usp=drive_link',
            directDownload: 'https://drive.google.com/uc?export=download&id=1bZuiuQxG6rvEXBmNuOwSlKtT0zts1zQw',
        },
        // More resources can be added here later
    ];

    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-amigoBold text-primary mb-4">Resources</h1>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Access and download important documents, presentations, and resources from NANMMA.
                        </p>
                    </div>

                    {/* WhatsApp Group Etiquette Section */}
                    <div className="bg-white rounded-xl shadow-md p-8 mb-16">
                        <h2 className="text-3xl font-amigoBold text-primary mb-6">WhatsApp Group Etiquette</h2>
                        <div className="prose max-w-none">
                            <p className="text-gray-600 mb-6">Please follow these guidelines to maintain a respectful and productive environment in our WhatsApp group:</p>
                            
                            <div className="space-y-4">
                                <ul className="list-disc pl-6 text-gray-600">
                                    <li>Forwards are not encouraged to avoid unnecessary clutter in the group.</li>
                                    <li>Links to online articles with comments are permissible, including links to the NANMMA website.</li>
                                    <li>Debates should be lively but constructive and respectful.</li>
                                    <li>Do not incite hatred based on race, religion, gender, nationality, sexuality, or other personal characteristics.</li>
                                    <li>Do not use swear words, hate-speech, or make obscene or vulgar comments.</li>
                                    <li>Do not break the law, including libel, condoning illegal activity, and contempt of court.</li>
                                    <li>Do not engage in 'spamming.'</li>
                                    <li>Do not advertise products or services without permission from administrators.</li>
                                    <li>Do not impersonate or falsely claim to represent a person or organization.</li>
                                    <li>Post only in English or Malayalam.</li>
                                </ul>

                                <div className="mt-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Violation Consequences</h3>
                                    <ul className="list-disc pl-6 text-gray-600">
                                        <li>A warning will be issued and recorded.</li>
                                        <li>After two consecutive warnings, the person will be removed from the group.</li>
                                        <li>Re-entry after removal requires waiting in line (in case of a full group, re-entry is allowed only after a new person has been added).</li>
                                        <li>Members can notify administrators about violations for immediate action.</li>
                                        <li>Decisions can be appealed to the regional NANMMA admins.</li>
                                    </ul>
                                </div>

                                <div className="mt-6">
                                    <p className="text-sm text-gray-500 italic">
                                        Note: The views and opinions expressed in the Facebook group are solely those of the original authors and contributors. 
                                        These views and opinions do not necessarily represent those of NANMMA or NANMMA Board of Directors.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Resources Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resources.map((resource) => (
                            <div
                                key={resource.id}
                                className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 
                                ${resource.featured ? 'border-2 border-primary ring-2 ring-blue-200 transform hover:-translate-y-1' : ''}`}
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`${resource.featured ? 'bg-blue-200' : 'bg-blue-100'} rounded-full p-3`}>
                                            <FiFile className="h-6 w-6 text-primary" />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            {resource.featured && (
                                                <span className="bg-yellow-100 text-yellow-800 text-sm py-1 px-3 rounded-full flex items-center">
                                                    <FaStar className="mr-1 text-yellow-500" /> Featured
                                                </span>
                                            )}
                                            <span className="bg-primary bg-opacity-10 text-primary text-sm py-1 px-3 rounded-full">
                                                {resource.fileType}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="font-bold text-xl mb-2 text-gray-800">{resource.title}</h3>
                                    <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>

                                    <div className="flex items-center text-sm text-gray-500 mb-5">
                                        <FiCalendar className="mr-2" />
                                        <span>{resource.date}</span>
                                    </div>

                                    <div className="flex space-x-3">
                                        <a
                                            href={resource.directDownload}
                                            className={`flex items-center justify-center ${resource.featured ? 'bg-blue-700 hover:bg-blue-900' : 'bg-primary hover:bg-blue-800'} text-white py-2 px-4 rounded-lg transition-colors duration-300 flex-1`}
                                            download
                                        >
                                            <FiDownload className="mr-2" />
                                            Download
                                        </a>
                                        <a
                                            href={resource.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition-colors duration-300"
                                        >
                                            View
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ResourcesPage;
