import React from 'react'

const Donate = () => {
    return (
        <div className='bg-[url("/donate-home.png")] flex-col h-[200px]  lg:h-[384px] justify-center items-center flex'>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-amigoBold text-center text-white pb-5">
                Unite Through Giving: <br /> Make a&nbsp;
                <span className="relative inline-block">
                    <span className="relative z-10">Difference</span>
                    <img src="/red-underline.svg" alt="Brush underline" className="absolute left-1/2 transform -translate-x-1/2 -bottom-[10px] w-[100%]" />
                </span>
            </h1>

            <button className='bg-primary text-white px-5 py-2 rounded-3xl border border-secondary'>Donate</button>
        </div>
    )
}

export default Donate