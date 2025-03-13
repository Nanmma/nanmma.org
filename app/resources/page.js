import Image from 'next/image';
import Link from 'next/link';
import { FiDownload, FiFile, FiCalendar } from 'react-icons/fi';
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

                    {/* Resources Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="bg-blue-100 rounded-full p-3">
                                            <FiFile className="h-6 w-6 text-primary" />
                                        </div>
                                        <span className="bg-primary bg-opacity-10 text-primary text-sm py-1 px-3 rounded-full">
                                            {resource.fileType}
                                        </span>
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
                                            className="flex items-center justify-center bg-primary hover:bg-blue-800 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex-1"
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
