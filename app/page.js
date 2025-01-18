import { About } from "@/components/About";
import DonateDisplay from "@/components/DonateDisplay";
import Events from "@/components/Events";
import FooterNew from "@/components/FooterNew";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="h-[100svh] w-[100%]">
      <Navbar />
      <Hero />
      <About />
      <Events />
      <DonateDisplay />
      <Initiatives />
      <FooterNew />
    </div>
  );
}
