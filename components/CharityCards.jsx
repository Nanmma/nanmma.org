import React from 'react';

const CharityCards = () => {
    const charityItems = [
        {
            id: 1,
            title: "Struggling Worker",
            description: "A humble daily wage worker is struggling to help his family. He works tirelessly round the clock but his poverty and illness prevents him from completing his home repairs efficiently.",
            imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=800&fit=crop",
        },
        {
            id: 2,
            title: "Struggling Worker",
            description: "A humble daily wage worker is struggling to help his family. He works tirelessly round the clock but his poverty and illness prevents him from completing his home repairs efficiently.",
            imageUrl: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&h=800&fit=crop",
        },
        {
            id: 3,
            title: "Struggling Worker",
            description: "A humble daily wage worker is struggling to help his family. He works tirelessly round the clock but his poverty and illness prevents him from completing his home repairs efficiently.",
            imageUrl: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&h=800&fit=crop",
        },
        {
            id: 4,
            title: "Struggling Worker",
            description: "A humble daily wage worker is struggling to help his family. He works tirelessly round the clock but his poverty and illness prevents him from completing his home repairs efficiently.",
            imageUrl: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=800&fit=crop",
        }
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {charityItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg relative">
                        <div className="flex flex-col sm:flex-row gap-6">
                            <div className="w-full sm:w-48 h-64 sm:h-48 overflow-hidden rounded-xl sm:rounded-2xl flex-shrink-0">
                                <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-800 text-xl sm:text-lg mb-3">{item.title}</h3>
                                <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                        {/* <div className="absolute bottom-4 right-4">
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="transform rotate-45 w-6 h-6"
                            >
                                <path
                                    d="M5 19L19 5M19 5V19M19 5H5"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div> */}
                    </div>
                ))}
            </div>

            {/* More Stories Button */}
            <div className="flex justify-center mt-12">
                <button className="group flex items-center gap-2 bg-primary text-white px-5 rounded-3xl py-2 text-lg font-semibold hover:opacity-80 transition-opacity">
                    More Stories
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transform w-6 h-6 group-hover:translate-x-1 transition-transform"
                    >
                        <path
                            d="M5 19L19 5M19 5V19M19 5H5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default CharityCards;