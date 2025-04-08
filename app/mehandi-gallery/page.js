"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const MehandiGallery = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This is a static array of all the mehndi designs with their file paths and designer names
    // In a real application, you might fetch this data from an API
    const mehandiDesigns = [
      { path: '/Mehandi/IMG_5214 - Thamanna Nazar.jpeg', designer: 'Thamanna Nazar', winner: '1st Prize (15 & up)' },
      { path: '/Mehandi/DSCF7697_Original - farhana farook.jpeg', designer: 'Farhana Farook', winner: '2nd Prize (15 & up)' },
      { path: '/Mehandi/PXL_20250130_024617288_exported_0 - Hanna Salim.jpg', designer: 'Hanna Salim', winner: '3rd Prize (15 & up)' },
      { path: '/Mehandi/PXL_20250328_235459033 - babli Rasheed.jpg', designer: 'Babli Rasheed', winner: '1st Prize (14 & below)' },
      { path: '/Mehandi/IMG_2798 - Shamnad MA.jpeg', designer: 'Shamnad MA', winner: '2nd Prize (14 & below)' },
      { path: '/Mehandi/IMG_6343 - Safeeda Thaha.jpeg', designer: 'Safeeda Thaha', winner: '3rd Prize (14 & below)' },
      { path: '/Mehandi/IMG_0019 - SHAMEENA SHAHEEM.jpeg', designer: 'Shameena Shaheem' },
      { path: '/Mehandi/IMG_0393 - Thania Rastham.jpeg', designer: 'Thania Rastham' },
      { path: '/Mehandi/IMG_6795 - nazia mohammed.jpeg', designer: 'Nazia Mohammed' },
      { path: '/Mehandi/IMG_1126 - Rajah Sameer.jpeg', designer: 'Rajah Sameer' },
      { path: '/Mehandi/IMG_2579 - Shabna Nasser.jpeg', designer: 'Shabna Nasser' },
      { path: '/Mehandi/IMG_7398 - Sherin Rizwan.jpeg', designer: 'Sherin Rizwan' },
      { path: '/Mehandi/IMG_0382 - Jasi Abdulla.jpeg', designer: 'Jasi Abdulla' },
      { path: '/Mehandi/20250329_075257 - Jafeera Jafi.jpg', designer: 'Jafeera Jafi' },
      { path: '/Mehandi/IMG_7137 - Fathima Shanavas.jpeg', designer: 'Fathima Shanavas' },
      { path: '/Mehandi/13194130-26e9-4761-abff-ac8cbbc67ffb - Shafa Zafrin.jpeg', designer: 'Shafa Zafrin' },
      { path: '/Mehandi/20250330_193701 - Aasiya Sathar.jpg', designer: 'Aasiya Sathar' },
      { path: '/Mehandi/5e27c312-ad71-41a7-b56d-5b8f9ea9bd97 - saeeda fathima.jpeg', designer: 'Saeeda Fathima' },
      { path: '/Mehandi/IMG_2492 - Murshida Anvar.jpeg', designer: 'Murshida Anvar' },
      { path: '/Mehandi/IMG_1728 - Mohamed Rabbani.jpeg', designer: 'Mohamed Rabbani' },
      { path: '/Mehandi/PXL_20250328_031539347.PORTRAIT.ORIGINAL - Josheela Azeez.jpg', designer: 'Josheela Azeez' },
      { path: '/Mehandi/IMG_9428 - Naaz Rahman.jpeg', designer: 'Naaz Rahman' },
      { path: '/Mehandi/IMG_4561 - Dr Faheema Hassan.jpeg', designer: 'Dr Faheema Hassan' },
      { path: '/Mehandi/IMG_0302 - 3—Murshida Banu.jpg', designer: 'Murshida Banu' },
      { path: '/Mehandi/IMG_2703 - Nasma Vellekat.jpeg', designer: 'Nasma Vellekat' },
      { path: '/Mehandi/IMG_4600 - Fahima Emin shirwan.jpeg', designer: 'Fahima Emin Shirwan' },
      { path: '/Mehandi/IMG_4781 - jebin thathath.jpeg', designer: 'Jebin Thathath' },
      { path: '/Mehandi/IMG_6500 - Shifa Yousuf.jpeg', designer: 'Shifa Yousuf' },
      { path: '/Mehandi/IMG-20241003-WA0089 - Siji Salim.jpg', designer: 'Siji Salim' },
      { path: '/Mehandi/IMG-20250329-WA0153 - Abdul Muneer.jpg', designer: 'Abdul Muneer' },
      { path: '/Mehandi/dbbb01d5-f590-4993-a15b-ce49e8e8fb3e - Aysha Lubna.jpeg', designer: 'Aysha Lubna' }
    ];

    setDesigns(mehandiDesigns);
    setLoading(false);
  }, []);

  // For animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-4">
            Mehandi Design Gallery
          </h1>
          <div className="h-1 w-24 bg-primary mt-1 rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore all the beautiful mehndi designs from our talented participants. Each design showcases the unique style and creativity of the artist.
          </p>
          <Link 
            href="/" 
            className="mt-6 inline-flex items-center text-primary hover:text-primary-dark transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Home
          </Link>
        </motion.div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {designs.map((design, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                variants={itemVariants}
              >
                <div className="relative h-auto w-full">
                  <Image
                    src={design.path}
                    alt={`Mehandi design by ${design.designer}`}
                    width={500}
                    height={500}
                    style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                    className="rounded-md"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {design.designer}
                  </h3>
                  {design.winner && (
                    <div className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-white">
                      {design.winner}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MehandiGallery;