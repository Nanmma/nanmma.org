import Navbar from '@/components/Navbar';
import Image from 'next/image';

const Charity = () => {
    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <main className="pt-16"> {/* Add padding for navbar */}
                <CharityPortal />
            </main>
        </div>
    )
}

const CharityPortal = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-8">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                {/* Left content */}
                <div className="flex-1 space-y-4 md:space-y-6 text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary font-amigoBold leading-tight">
                        Your Bridge to Support and Hope
                    </h1>

                    <p className="text-gray-700 pb-10 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">
                        At NANMMA, we believe in extending a helping hand to those in need. This portal is
                        dedicated to individuals seeking assistance, providing a platform to submit their charity
                        requests. Our mission is to support and empower communities by offering relief and
                        resources to those facing hardships. Together, we can make a difference.
                    </p>

                    <a href='https://forms.gle/Gev7H4pPiyRQ42kW8' className="bg-primary text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-base sm:text-lg font-semibold hover:bg-navy-800 transition-colors">
                        Charity Request
                    </a>
                </div>

                {/* Right content */}
                <div className="flex-1 relative w-full max-w-sm md:max-w-md">
                    <div className="rounded-3xl overflow-hidden aspect-square w-[280px] sm:w-[320px] md:w-[384px] mx-auto">
                        <Image
                            src="/donate.png"
                            alt="People helping with charity donations"
                            width={384}
                            height={384}
                            priority
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Charity;