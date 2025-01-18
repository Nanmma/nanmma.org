import CharityCards from '@/components/CharityCards'
import Navbar from '@/components/Navbar'
import Distribution from '@/components/Distribution'

import React from 'react'

const Charity = () => {
    return (
        <div className=''>
            <Navbar />
            <h1 className='text-6xl pt-24 text-primary text-center font-amigoBold'>Stories of Hope
            </h1>
            <CharityCards />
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

        </div>
    )
}

export default Charity