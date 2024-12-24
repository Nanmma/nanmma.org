import React from 'react'

const Donate = () => {
    return (
        <div className='bg-[url("/donate-home.png")] bg-cover bg-center bg-no-repeat 
            flex flex-col h-[200px] sm:h-[250px] md:h-[300px] lg:h-[384px] 
            justify-center items-center px-4 sm:px-6 md:px-8 lg:px-10'>

            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl 
                font-amigoBold text-center text-white 
                pb-3 sm:pb-4 md:pb-5 max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
                Unite Through Giving: <br className="md:hidden" /> Make a&nbsp;
                <span className="relative inline-block">
                    <span className="relative z-10">Difference</span>
                    <img
                        src="/red-underline.svg"
                        alt="Brush underline"
                        className="absolute left-1/2 transform -translate-x-1/2 
                            -bottom-[8px] sm:-bottom-[10px] 
                            w-[100%] sm:w-[105%] md:w-[110%]"
                    />
                </span>
            </h1>

            <button className='bg-primary text-white 
                px-4 sm:px-5 md:px-6 lg:px-8
                py-1.5 sm:py-2 md:py-2.5 lg:py-3 
                text-sm sm:text-base md:text-lg
                rounded-3xl border border-secondary 
                hover:bg-secondary hover:text-primary transition-colors duration-300
                transform hover:scale-105'>
                Donate
            </button>
        </div>
    )
}

export default Donate