"use client"

import { useEffect } from "react";
import About from "@/components/About";
import DonateDisplay from "@/components/DonateDisplay";
import Events from "@/components/Events";
import FooterNew from "@/components/FooterNew";
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import Navbar from "@/components/Navbar";
import MehandiCompetition from "@/components/MehandiCompetition";
import TestimonialsSection from "@/components/Testimonials";

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 500); // Give components time to render fully
    }
  }, []);

  return (
    <div className="h-[100svh] w-[100%]">
      <Navbar />
      <Hero />
      {/* <MehandiCompetition /> */}
      <About />
      <Events />
      <DonateDisplay />
      <Initiatives />
      <TestimonialsSection />
      <FooterNew />
    </div>
  );
}
