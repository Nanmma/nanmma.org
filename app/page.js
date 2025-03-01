import About from "@/components/About";
import DonateDisplay from "@/components/DonateDisplay";
import Events from "@/components/Events";
import FooterNew from "@/components/FooterNew";
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import Navbar from "@/components/Navbar";
import RamadanGreeting from "@/components/Ramadan";
import TestimonialsSection from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="h-[100svh] w-[100%]">
      <Navbar />
      <Hero />
      <RamadanGreeting />
      <About />
      <Events />
      <DonateDisplay />
      <Initiatives />
      <TestimonialsSection />
      <FooterNew />
    </div>
  );
}
