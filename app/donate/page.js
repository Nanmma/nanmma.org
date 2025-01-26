import FooterNew from '@/components/FooterNew'
import Navbar from '@/components/Navbar'
import React from 'react'

// const Donate = () => {
//     return (
//         <div className='h-screen'>
//             <Navbar />
//             <div className='flex mx-32 gap-10 h-full justify-center items-center text-primary'>
//                 <div>

//                     <img src='/donation.png' className='w-[400px]' alt='donate' />
//                 </div>
//                 <div className='w-[500px]'>
//                     <h1 className="text-6xl text-center font-amigoBold pb-5">
//                         Help Us build&nbsp;
//                         <span className="relative inline-block">
//                             <span className="relative z-10">Unity</span>
//                             <img
//                                 src="/red-underline.svg"
//                                 alt="Brush underline"
//                                 className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
//                             />
//                         </span>
//                     </h1>
//                     <p className='text-3xl'>
//                         NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress. Learn about our vision, initiatives, and the positive impact we're creating together.
//                     </p>
//                     <div className='pt-5'>
//                         <button className='bg-primary text-white px-9 py-2 text-xl rounded-3xl border border-secondary'>Donate</button>

//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </div>
//     )
// }

// export default Donate


const Donate = () => {
    return (
        <>
            <Desktop />
            <Mobile />
        </>
    )
}

const Desktop = () => {
    return (
        <div className='hidden lg:block h-screen bg-gray-50'>
            <Navbar />
            <div className='flex mx-32 gap-10 h-full justify-center items-center text-primary'>
                <div>
                    <img src='/donation.png' className='w-[400px]' alt='donate' />
                </div>
                <div className='w-[500px]'>
                    <h1 className="text-6xl text-center font-amigoBold pb-5">
                        Help Us build&nbsp;
                        <span className="relative inline-block">
                            <span className="relative z-10">Unity</span>
                            {/* <img
                                src="/red-underline.svg"
                                alt="Brush underline"
                                className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
                            /> */}
                        </span>
                    </h1>
                    <p className='text-xl text-center'>
                        NANMMA invites you to join hands in transforming lives by contributing to our initiatives. Your generous donations help us provide education, build homes, support mental health recovery, and create sustainable futures for those in need. Every contribution, big or small, makes a lasting impact. Together, we can bring hope and change to countless lives. Donate today and be a part of our journey to make a difference!                    </p>
                    <div className='pt-5 flex justify-center'>
                        <a href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW' className='bg-primary text-white px-9 py-2 text-xl rounded-3xl border hover:bg-opacity-90 transition-all'>
                            Donate
                        </a>
                    </div>
                </div>
            </div>
            <FooterNew />
        </div>
    )
}

const Mobile = () => {
    return (
        <div className='lg:hidden bg-gray-50'>
            <Navbar />
            <div className='flex flex-col px-6 pt-24 pb-12 gap-8'>
                <img src='/donation.png' className='w-full max-w-[300px] mx-auto' alt='donate' />
                <div className='text-primary'>
                    <h1 className="text-4xl text-center font-amigoBold pb-4">
                        Help Us build&nbsp;
                        <span className="relative inline-block">
                            <span className="relative z-10">Unity</span>
                            <img
                                src="/red-underline.svg"
                                alt="Brush underline"
                                className="absolute left-1/2 transform -translate-x-1/2 bottom-[0px] w-[100%]"
                            />
                        </span>
                    </h1>
                    <p className='text-xl text-center'>
                        NANMMA is a vibrant community of Malayalee Muslims committed to empowerment, inclusivity, and progress.
                    </p>
                    <div className='pt-5 flex justify-center'>
                        <a href='https://www.paypal.com/donate/?hosted_button_id=QPMZJSVCCTHBW' className='bg-primary text-white px-8 py-2 text-lg rounded-3xl border border-secondary hover:bg-opacity-90 transition-all'>
                            Donate
                        </a>
                    </div>
                </div>
            </div>
            {/* <Footer /> */}
        </div>
    )
}

export default Donate