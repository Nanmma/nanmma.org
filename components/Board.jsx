import React from 'react'

const Board = () => {
    return (
        <div className="max-w-6xl mx-auto p-8">
            <h1 className="text-center text-4xl font-amigoBold text-primary mb-8">Board of Directors</h1>

            {/* Top Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
                    {['Ahammed Rizwan', 'Aleena Haris', 'Fathima Nuflan'].map((name, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="w-32 h-32 bg-gray-200 rounded-full mb-4"></div>
                            <h3 className="font-medium text-center">{name}</h3>
                            <p className="text-sm text-gray-600 text-center">
                                {index === 0 ? 'President' : index === 1 ? 'Youth Rep' : 'Women\'s Rep'}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Grid Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    {
                        title: 'Midwest Rep',
                        members: [
                            { name: 'Moha Mohammed', position: 'Secretary' },
                            { name: 'Ahmed Hassan', position: 'Vice President' }
                        ]
                    },
                    {
                        title: 'Northeast Rep',
                        members: [
                            { name: 'Fatima Ali', position: 'Joint Treasurer' },
                            { name: 'Omar Farooq', position: 'Public Relations Officer' }
                        ]
                    },
                    {
                        title: 'South Rep',
                        members: [
                            { name: 'Aisha Rahman', position: 'Event Coordinator' },
                            { name: 'Yusuf Ibrahim', position: 'Outreach Director' }
                        ]
                    },
                    {
                        title: 'West Rep',
                        members: [
                            { name: 'Zainab Malik', position: 'Membership Manager' },
                            { name: 'Khalid Patel', position: 'Community Liaison' }
                        ]
                    }
                ].map((section, index) => (
                    <div key={index} className="relative">
                        <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-center px-3 py-1 text-sm text-white bg-primary font-amigoBold rounded-md whitespace-nowrap">
                            {section.title}
                        </span>
                        <div className="bg-white rounded-2xl shadow-lg p-6 pt-8">
                            <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                                {section.members.map((member, idx) => (
                                    <div key={idx} className="flex flex-col items-center">
                                        <div className="w-32 h-32 bg-gray-200 rounded-full mb-4"></div>
                                        <h3 className="font-medium text-center">{member.name}</h3>
                                        <p className="text-sm text-gray-600 text-center">{member.position}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Board

