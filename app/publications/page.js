"use client"
import React from 'react';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';


export default function Publications() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto pt-32 pb-20 px-4">
        <h1 className="text-3xl md:text-4xl font-amigoBold text-center mb-4 text-primary">NANMMA Publications</h1>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          Explore our latest publications to learn more about NANMMA's initiatives, achievements, and community impact.
        </p>
        
        <div className="max-w-5xl mx-auto rounded-lg overflow-hidden shadow-lg">
          <iframe 
            allowFullScreen="allowfullscreen" 
            scrolling="no" 
            className="fp-iframe w-full" 
            src="https://heyzine.com/flip-book/e8330c026c.html" 
            style={{ border: '1px solid lightgray', width: '100%', height: '600px' }}
          ></iframe>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-700 max-w-2xl mx-auto">
            This publication showcases our organization's work, events, and the impact of your generous support. 
            Thank you for being part of our community and mission.
          </p>
        </div>
      </div>
      <FooterNew />
    </>
  );
}