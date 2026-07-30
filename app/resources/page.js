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
            title: 'NANMMA Elections 2024 - FAQ',
            description: 'A guide to the 2024 NANMMA Board of Directors election, covering elected positions, regional representation, staggered terms, candidate qualifications, nominations, and key election dates.',
            fileType: 'PDF',
            date: 'January 1, 2024',
            link: '/resources/nanmma-elections-2024-faq.pdf',
            directDownload: '/resources/nanmma-elections-2024-faq.pdf',
            featured: true,
        },
        {
            id: 2,
            title: 'How to save on TAX with Donor Advised Fund (DAF)',
            description: 'Learn how to maximize your tax benefits through strategic giving with Donor Advised Funds. This guide provides essential information for tax-efficient charitable contributions.',
            fileType: 'PDF',
            date: 'April 2025',
            link: 'https://drive.google.com/file/d/1LVbXXm50Bf2_OOO_ANnSW7OimuA0wZjV/view',
            directDownload: 'https://drive.google.com/uc?export=download&id=1LVbXXm50Bf2_OOO_ANnSW7OimuA0wZjV',
        },
        {
            id: 3,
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
                            <div className="space-y-8">
                                {/* Communication and Content Principles */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Communication and Content Principles</h3>
                                    <ul className="list-disc pl-6 text-gray-600 space-y-2">
                                        <li>
                                            <span className="font-medium">Mindful Sharing:</span> Please be thoughtful about the content you share. In the current digital environment, let's all aim for communications that are respectful, considerate of diverse perspectives, and unlikely to cause offense or misinterpretation. Please exercise caution and consideration when posting. Avoid anything that could be misconstrued or may negatively impact our members, especially given increased attention on online content.
                                        </li>
                                        <li>
                                            <span className="font-medium">Constructive Engagement:</span> Lively discussions are welcome, but please ensure all debates remain constructive and respectful of differing viewpoints.
                                        </li>
                                    </ul>
                                </div>

                                {/* Content Guidelines */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Content Guidelines</h3>
                                    <ul className="list-disc pl-6 text-gray-600 space-y-2">
                                        <li><span className="font-medium">Forwards:</span> To minimize clutter, direct forwards are generally discouraged.</li>
                                        <li><span className="font-medium">Respectful Conduct:</span> Do not incite hatred.</li>
                                        <li><span className="font-medium">Appropriate Language:</span> Please refrain from using swear words, hate speech, or making obscene or vulgar comments.</li>
                                        <li><span className="font-medium">Legality:</span> Do not post anything that breaks the law, including libel, condoning illegal activity, or content that could be considered contempt of court.</li>
                                        <li><span className="font-medium">No Spam or Unauthorized Advertising:</span> Avoid spamming or advertising products or services without explicit permission from the administrators (admins).</li>
                                        <li><span className="font-medium">Authenticity:</span> Do not impersonate or falsely claim to represent any person or organization.</li>
                                        <li><span className="font-medium">Language:</span> Please post only in English or Malayalam.</li>
                                    </ul>
                                </div>

                                {/* Enforcement of Guidelines */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Enforcement of Guidelines</h3>
                                    <ul className="list-disc pl-6 text-gray-600 space-y-2">
                                        <li><span className="font-medium">Violation Procedure:</span> A first violation will result in a warning and a record in our group logs. A second consecutive violation will lead to removal from the group. Members removed after two warnings will need to rejoin the queue for group entry. In a full group, re-entry is only possible when a new member is added, and your original waiting list position will be maintained.</li>
                                        <li><span className="font-medium">Community Monitoring:</span> As this is a volunteer-driven group, members are encouraged to notify administrators (admins) directly about any violations for prompt action. Regional admins will be consulted before a final decision is made.</li>
                                        <li><span className="font-medium">Appeals Process:</span> Decisions regarding violations can be appealed to the regional NANMMA admins for review.</li>
                                    </ul>
                                </div>

                                {/* Disclaimer */}
                                <div className="mt-6">
                                    <p className="text-sm text-gray-500 italic">
                                        <span className="font-medium">Disclaimer:</span> The views and opinions expressed by individual members in this group are solely their own and do not necessarily reflect the views or opinions of NANMMA or the NANMMA Board of Directors.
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
