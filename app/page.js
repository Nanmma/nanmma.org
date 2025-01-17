import { About } from "@/components/About";
import DonateDisplay from "@/components/DonateDisplay";
import Events from "@/components/Events";
import FooterNew from "@/components/FooterNew";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import Navbar from "@/components/Navbar";
import { Offers } from "@/components/Offers";

export default function Home() {
  return (
    <div className="h-[100svh] w-[100%]">
      <Navbar />
      <Hero />
      <Events />
      <DonateDisplay />
      <Initiatives />
      <FooterNew />
    </div>
  );
}
