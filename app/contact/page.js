// import Footer from '@/components/Footer'
// import Navbar from '@/components/Navbar'
// import React from 'react'

// const Contact = () => {
//     return (
//         <div className='h-screen'>
//             <Navbar />
//             <div className='flex w-full h-full'>
//                 <div className='w-[40%] bg-primary flex items-center flex-col justify-center text-white'>
//                     <div className='w-[70%] gap-3 flex flex-col'>
//                         <h2 className='text-5xl text-center'>Connect With Nanmma</h2>
//                         <p className='text-2xl text-center'>Reach out for inquiries, feedback, or to be part of our vision. Our team is ready to assist and share insights.</p>
//                     </div>
//                 </div>
//                 <div className='w-[60%] flex justify-center items-center'>
//                     <div className='w-[70%] h-[65%] border border-primary'>
//                         <form className='flex flex-col p-8 gap-6 h-full'>
//                             <div className='flex flex-col gap-2'>
//                                 <label className='text-lg text-gray-700'>Name</label>
//                                 <input
//                                     type='text'
//                                     className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
//                                     placeholder='Enter your name'
//                                 />
//                             </div>

//                             <div className='flex flex-col gap-2'>
//                                 <label className='text-lg text-gray-700'>Email</label>
//                                 <input
//                                     type='email'
//                                     className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
//                                     placeholder='Enter your email'
//                                 />
//                             </div>

//                             <div className='flex flex-col gap-2 flex-grow'>
//                                 <label className='text-lg text-gray-700'>Message</label>
//                                 <textarea
//                                     className='border border-gray-300 rounded-md p-2 h-full resize-none focus:outline-none focus:border-primary'
//                                     placeholder='Type your message here'
//                                 />
//                             </div>

//                             <button
//                                 type='submit'
//                                 className='bg-primary text-white py-3 rounded-md hover:bg-opacity-90 transition-all'
//                             >
//                                 Send Message
//                             </button>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </div>
//     )
// }

// export default Contact

"use client"

import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import React, { useState } from 'react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your form submission logic here
        console.log(formData);
    };

    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar />
            <div className='flex-grow flex flex-col md:flex-row w-full'>
                {/* Blue section - hidden on mobile */}
                <div className='hidden md:flex w-full md:w-[40%] bg-primary items-center flex-col justify-center text-white'>
                    <div className='w-[70%] gap-3 flex flex-col'>
                        <h2 className='text-4xl md:text-5xl text-center'>Connect With Nanmma</h2>
                        <p className='text-xl md:text-2xl text-center'>Reach out for inquiries, feedback, or to be part of our vision. Our team is ready to assist and share insights.</p>
                    </div>
                </div>

                {/* Form section - full width on mobile */}
                <div className='w-full md:w-[60%] flex justify-center items-center pt-24 py-6 px-4 md:px-0'>
                    <div className='w-full md:w-[70%] border border-primary'>
                        <form onSubmit={handleSubmit} className='flex flex-col p-4 md:p-8 gap-4 md:gap-6'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-base md:text-lg text-gray-700'>Name</label>
                                <input
                                    type='text'
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
                                    placeholder='Enter your name'
                                    required
                                />
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label className='text-base md:text-lg text-gray-700'>Email</label>
                                <input
                                    type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    className='border border-gray-300 rounded-md p-2 focus:outline-none focus:border-primary'
                                    placeholder='Enter your email'
                                    required
                                />
                            </div>

                            <div className='flex flex-col gap-2 flex-grow'>
                                <label className='text-base md:text-lg text-gray-700'>Message</label>
                                <textarea
                                    name='message'
                                    value={formData.message}
                                    onChange={handleChange}
                                    className='border border-gray-300 rounded-md p-2 h-32 md:h-48 resize-none focus:outline-none focus:border-primary'
                                    placeholder='Type your message here'
                                    required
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
            {/* <Footer /> */}
        </div>
    )
}

export default Contact