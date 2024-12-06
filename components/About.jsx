import React from 'react'

export const About = () => {
    return (
        <div className='h-screen'>
            <div className='bg-primary text-white w-full divide-x h-52 flex items-center'>
                <div className='text-4xl w-1/3 flex flex-col items-center'>
                    <h3>
                        500+
                    </h3>
                    <p>
                        Members
                    </p>
                </div>
                <div className='text-4xl w-1/3 flex flex-col items-center'>
                    <h3>
                        10+
                    </h3>
                    <p>
                        Years
                    </p>
                </div>
                <div className='text-4xl w-1/3 flex flex-col items-center'>
                    <h3>
                        800+
                    </h3>
                    <p>
                        Reviews
                    </p>
                </div>
            </div>

            <div className=''>
                <h2 className=''>Exploring Our Community and Vision</h2>
            </div>
        </div>
    )
}
