import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import React from 'react'

const Contact = () => {
    return (
        <div className='h-screen'>
            <Navbar />
            <div className='flex w-full h-full'>
                <div className='w-[40%] bg-primary flex items-center flex-col justify-center text-white'>
                    <div className='w-[70%] gap-3 flex flex-col'>
                        <h2 className='text-5xl text-center'>Connect With Nanmma</h2>
                        <p className='text-2xl text-center'>Reach out for inquiries, feedback, or to be part of our vision. Our team is ready to assist and share insights.</p>
                    </div>
                </div>
                <div className='w-[60%] flex justify-center items-center'>
                    <div className='w-[70%] h-[65%] border border-primary'>
                        <form className='flex flex-col p-8 gap-6 h-full'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-lg text-gray-700'>Name</label>
                                <input
                                    type='text'
                                    className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
                                    placeholder='Enter your name'
                                />
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label className='text-lg text-gray-700'>Email</label>
                                <input
                                    type='email'
                                    className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
                                    placeholder='Enter your email'
                                />
                            </div>

                            <div className='flex flex-col gap-2 flex-grow'>
                                <label className='text-lg text-gray-700'>Message</label>
                                <textarea
                                    className='border border-gray-300 rounded-md p-2 h-full resize-none focus:outline-none focus:border-primary'
                                    placeholder='Type your message here'
                                />
                            </div>

                            <button
                                type='submit'
                                className='bg-primary text-white py-3 rounded-md hover:bg-opacity-90 transition-all'
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Contact