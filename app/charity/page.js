import CharityCards from '@/components/CharityCards'
import Navbar from '@/components/Navbar'
import Distribution from '@/components/Distribution'

import React from 'react'

const Charity = () => {
    return (
        <div className=''>
            <Navbar />
            {/* <h1 className='text-6xl pt-24 text-primary text-center font-amigoBold'>Stories of Hope
            </h1> */}
            {/* <CharityCards /> */}
            {/* <Distribution />
            <h1 className='text-6xl pt-24 text-primary text-center font-amigoBold'>NANMMA is unlike other charity <br /> organizations</h1>
            <div className='flex justify-center '>
                <div className='px-20' >
                    <p>
                        Thanks to a community of supporters who find the neediest and most underprivileged  families who are not looked upon. We strive to support these families by providing shelter, medical and education so they can focus on the livelihood.
                    </p>
                </div>
                <img className='w-1/2' src="/req.png" alt="" />
            </div> */}

            <CharityPortal />

        </div>
    )
}


const CharityPortal = () => {
    return (
        <div className="max-w-6xl pt-24 mx-auto px-8 pb-8 flex flex-col md:flex-row items-center gap-8">
            {/* Left content */}
            <div className="flex-1 space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-navy-900 leading-tight">
                    Your Bridge<br />
                    to Support<br />
                    and Hope
                </h1>

                <p className="text-gray-700 text-lg leading-relaxed">
                    At NANMMA, we believe in extending a helping hand to those in need. This portal is
                    dedicated to individuals seeking assistance, providing a platform to submit their charity
                    requests. Our mission is to support and empower communities by offering relief and
                    resources to those facing hardships. Together, we can make a difference.
                </p>

                <button className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-navy-800 transition-colors">
                    Charity Request
                </button>
            </div>

            {/* Right content */}
            <div className="flex-1 relative">
                <div className="rounded-3xl overflow-hidden">
                    <img
                        src="donate.png"
                        alt="People helping with charity donations"
                        className="w-96 h-auto object-cover"
                    />
                </div>

                <button className="absolute bottom-6 right-6 bg-primary text-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-navy-800 transition-colors">
                    <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                    >
                        <path
                            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    Donate
                </button>
            </div>
        </div>
    );
};



export default Charity