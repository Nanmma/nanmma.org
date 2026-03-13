// This file contains event data that can be shared between components
// Both the Events component and the dedicated events page can import from here

export const events = [
    {
        id: "quranic-spelling-bee-2026",
        title: "Global Quranic Spelling Bee 2026",
        date: "2026-12-31", // Far future date to keep event as "upcoming"
        dateTBA: true, // Flag to hide date display
        location: "Online (Zoom)",
        image: "/images/initiatives/quranic-spelling-bee.jpg",
        description: "A unique initiative designed to help children engage with the Qur'an through learning, reflection, and meaningful connection. In collaboration with MeeM. Register by Feb 17th, 5 PM EST!",
        details: "NANMMA is pleased to announce Global Quranic Spelling Bee — a unique initiative designed to help children engage with the Qur'an through learning, reflection, and meaningful connection. May Allah (The Most High) make us among those who learn the Qur'an, reflect upon it, and apply it in our daily lives — Aameen.\n\nThrough this program, NANMMA, in collaboration with MeeM, continues its commitment to nurturing the next generation with a strong bond to the Holy Qur'an.\n\nThe Quranic Spelling Bee is an online competition where participants spell selected Qur'anic words from designated Juz', with varying levels of difficulty. Contestants prepare by memorizing correct spellings and reciting them accurately with proper Quranic Arabic pronunciation. Top 3 winners will win a prize!\n\nThe competition is open to all students within the following age groups:\n• Junior Division: Ages 8 – 11\n• Senior Division: Ages 12 – 15\n\nSample Words:\nحَامِيَةٌ — حَا فَتَحَة | الف سكون | مِيمْ كَسْرَة | يَا فَتَحَة | تَا ضَمَة | نوم سكون\n\nNote: Answers must include Arabic letters and signs only.\n\nLimited spots available — Register early to secure your place!",
        organizer: "NANMMA in collaboration with MeeM",
        featured: true,
        registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSda94ExP2yruQgIJcYhVYdriOz_LDYzouOiCqsMKc7LE147MQ/viewform",
        registrationDeadline: "February 17, 2026 — 5:00 PM EST",
        ageGroups: [
            { division: "Junior Division", ages: "Ages 8 – 11" },
            { division: "Senior Division", ages: "Ages 12 – 15" }
        ],
        sampleWords: [
            { word: "حَامِيَةٌ", breakdown: "حَا فَتَحَة | الف سكون | مِيمْ كَسْرَة | يَا فَتَحَة | تَا ضَمَة | نوم سكون" }
        ]
    },
    {
        id: "youth-mentorship-2025",
        title: "NANMMA Youth Mentorship Program",
        date: "2025-11-09",
        location: "Virtual Event",
        image: "/youth_mentership.png",
        description: "A roadmap to success connecting students and young professionals with experienced mentors in the community.",
        details: "The NANMMA Youth Mentorship Program is an opportunity designed to bring our community together. We connect students of all ages and young professionals with experienced individuals in the community. Whether you're seeking guidance or ready to share your roadmap to success, this program offers meaningful connections that extend beyond school or work.",
        organizer: "NANMMA Youth",
        featured: true,
        registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSeRjgrAQ3s48IUfXfPc7WPs9sOtPK9SU1DoWgTZ83e2DJlYRw/viewform?usp=header",
        keyDates: [
            {
                date: "October 27",
                description: "Deadline to Fill Out the Form (Required for all potential mentors and mentees)"
            },
            {
                date: "November 3",
                description: "Matches Sent Out (You will be notified of your program partner)"
            },
            {
                date: "November 9",
                description: "Program Kickoff Event (virtual gathering to meet the cohort and review guidelines)"
            }
        ],
        benefits: {
            mentee: [
                "Gain Direction: Get the inside track and practical advice from someone who has successfully navigated the challenges you face today.",
                "Expand Your Network: Form a valuable, personal connection within the community that extends beyond school or work.",
                "Boost Confidence: Receive personalized guidance that empowers you to make informed decisions about your future."
            ],
            mentor: [
                "Share Your Roadmap: Leave a lasting legacy by helping the next generation avoid common roadblocks and detours.",
                "Develop Leadership Skills: Hone your coaching, communication, and leadership abilities.",
                "Give Back: Make a meaningful, direct impact on the life and future of a community member."
            ]
        }
    },
    {
        id: "ramadan-kids-2025",
        title: "NANMMA Ramadan Kids Activities",
        date: "2025-03-16",
        location: "Online",
        image: "/kids.jpg",
        description: "Weekly activities for children during Ramadan including Quran recitation, Islamic stories, and fun educational games.",
        details: "Join us every Saturday and Sunday at 12 PM EST for a series of engaging activities designed to help children learn about Ramadan in a fun and interactive way. Activities include Quran recitation sessions, Islamic storytelling, educational games, and creative projects. Open to children of all ages with separate sessions for different age groups.",
        organizer: "NANMMA Education Committee",
        featured: true
    },
    {
        id: "community-meetup-2025",
        title: "Annual Community Meetup",
        date: "2025-03-08",
        location: "New Jersey Convention Center",
        image: "/convention.jpg",
        description: "Our annual gathering bringing together Malayalee Muslim families from across North America for networking, cultural programs, and community building.",
        details: "The Annual Community Meetup is NANMMA's flagship event where Malayalee Muslim families from across North America come together for a day of connection, learning, and celebration. The event features keynote speeches from community leaders, cultural performances, networking opportunities, and activities for all age groups. Registration includes meals and access to all sessions.",
        organizer: "NANMMA Executive Committee",
        featured: true,
        speakers: [
            {
                name: "Dr. Aisha Rahman",
                title: "Professor of Islamic Studies",
                organization: "Georgetown University"
            },
            {
                name: "Imam Samyr El-Refaie",
                title: "Imam",
                organization: "Millard Islamic Foundation, Omaha, NE"
            }
        ]
    },
    {
        id: "charity-gala-2025",
        title: "Charity Fundraising Gala",
        date: "2025-05-25",
        location: "Marriott Hotel, Chicago",
        image: "/donation.jpg",
        description: "An elegant evening dedicated to raising funds for our community initiatives including education scholarships and humanitarian relief efforts.",
        details: "Join us for an elegant evening of dinner, entertainment, and fundraising to support NANMMA's charitable initiatives. This year's gala will focus on raising funds for education scholarships and humanitarian relief efforts. The event includes a three-course dinner, keynote speakers, silent auction, and cultural performances. Formal attire requested.",
        organizer: "NANMMA Charity Committee",
        ticketPrice: "$75 per person, $700 for a table of 10"
    },
    {
        id: "sisters-mehendi-competition",
        title: "Sisters Mehendi Competition",
        date: "2025-03-30",
        location: "Virtual Event",
        image: "/mehandi.jpg",
        description: "Show off your Mehendi skills and win exciting prizes in this virtual competition open to all sisters in the community.",
        details: "The NANMMA Sisters Mehendi Competition is open to all age groups with separate categories for under 14 and 15+ participants. Submit photos of your original Mehendi designs for a chance to win cash prizes. First place: $100, Second place: $50, Third place: $25 in each age category. Submission deadline is March 30, 2025.",
        organizer: "NANMMA Sisters Committee",
        prizes: [
            {
                category: "14 & Below",
                places: [
                    { position: "1st Place", amount: "$100" },
                    { position: "2nd Place", amount: "$50" },
                    { position: "3rd Place", amount: "$25" }
                ]
            },
            {
                category: "15 & Above",
                places: [
                    { position: "1st Place", amount: "$100" },
                    { position: "2nd Place", amount: "$50" },
                    { position: "3rd Place", amount: "$25" }
                ]
            }
        ]
    },
    {
        id: "ramadan-trivia-night",
        title: "Ramadan Trivia Night",
        date: "2025-04-05",
        location: "Zoom Meeting",
        image: "/ramadan_trivia.jpeg",
        description: "Test your knowledge of Islamic history, Quran, and Ramadan traditions in this fun and educational virtual event for the whole family.",
        details: "Join us for an evening of Islamic knowledge and fun! Our Ramadan Trivia Night will feature questions about Islamic history, Quranic knowledge, Ramadan traditions, and more. Open to participants of all ages with special categories for children, teens, and adults. Exciting prizes for winners including gift cards and Islamic books.",
        organizer: "NANMMA Youth Committee",
        prizes: [
            { position: "1st Place", amount: "$50" },
            { position: "2nd Place", amount: "$30" },
            { position: "3rd Place", amount: "$20" }
        ]
    },
    {
        id: "zakath-seminar",
        title: "Zakath: Purpose and Practice",
        date: "2025-03-15",
        location: "Zoom Meeting",
        image: "/latestEvent.jpg",
        description: "Learn about the principles and practical aspects of Zakath from Islamic finance expert P. N. Abdurahman Abdullatheef.",
        details: "This educational seminar will cover the fundamentals of Zakath in Islam, including who should pay, how to calculate it correctly, and where to distribute it. Our speaker, P. N. Abdurahman Abdullatheef, is an Islamic finance expert with degrees from Kuwait University. The session will include a Q&A portion where participants can get answers to their specific questions about Zakath.",
        organizer: "Wisdom North America & NANMMA",
        speaker: {
            name: "P. N. Abdurahman Abdullatheef",
            credentials: "BA & M.phil in Usulul fiqh, Kuwait University",
            title: "Islamic finance expert & trainer"
        }
    },
    {
        id: "embassy-consular-camp",
        title: "Embassy at Your Doorstep",
        date: "2025-04-12",
        location: "Adams Center (Sterling) Community Hall",
        address: "46903 Sugarland Rd, Sterling, VA 20164",
        image: "/embassy.jpg",
        description: "A Consular Camp offering Indian passport and visa services in collaboration with the Embassy of India Washington DC.",
        details: "The Embassy at Your Doorstep program brings consular services directly to the community. Services offered include Indian Passport renewal, Visa applications, OCI (Overseas Citizenship of India) processing, Renunciation certificates, Indian GEP (Global Entry Program), Applications and Attestations, and Power of Attorney services. Appointments are required and can be booked through the provided link.",
        organizer: "Embassy of India Washington DC & VFS Global in collaboration with Adams Civic Engagement (ACE)",
        services: [
            "Indian Passport",
            "Visa",
            "OCI (Overseas Citizenship of India)",
            "Renunciation",
            "Indian GEP (Global Entry Program)",
            "Applications and Attestations",
            "Power of Attorney"
        ],
        contacts: [
            { name: "Syed Ashraf", phone: "(571) 209-8999" },
            { name: "Iqbal Ismailwala", phone: "(240) 463-5544" },
            { name: "Imtiaz Ahmed", phone: "(202) 549-9175" }
        ],
        registrationLink: "https://bit.ly/AdamsApr12"
    }
];

// Function to get upcoming events (events that haven't happened yet)
export const getUpcomingEvents = () => {
    const now = new Date();
    return events.filter(event => new Date(event.date) >= now)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
};

// Function to get a specific event by ID
export const getEventById = (id) => {
    return events.find(event => event.id === id);
};

// Function to get featured events
export const getFeaturedEvents = () => {
    return events.filter(event => event.featured)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
};

// Function to get past events
export const getPastEvents = () => {
    const now = new Date();
    return events.filter(event => new Date(event.date) < now)
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by most recent first
}; 
