import React from 'react'
import Navbar from '@/components/Navbar'
import FooterNew from '@/components/FooterNew'
import CharityStories from '@/components/Stories'

const page = () => {
    return (
        <div>
            <Navbar />
            <CharityStories />
            <FooterNew />
        </div>
    )
}

export default page