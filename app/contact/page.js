"use client"

import FooterNew from '@/components/FooterNew'
import Navbar from '@/components/Navbar'
import React, { useState } from 'react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
        setLoading(false);
    };

    return (
        <div className='min-h-screen flex flex-col bg-gray-50'>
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
                                disabled={loading}
                                className='bg-primary text-white py-3 rounded-md hover:bg-opacity-90 transition-all disabled:opacity-50'
                            >
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>

                            {status === 'success' && (
                                <p className="text-green-600 text-center">Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-600 text-center">Failed to send message. Please try again.</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
            {/* <FooterNew /> */}
        </div>
    )
}

export default Contact