import { About } from "@/components/About";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Offers } from "@/components/Offers";

export default function Home() {
  return (
    <div className="h-[100svh] w-[100%]">
      <Navbar />
      <Hero />
      <About />
      <Offers />
      <Gallery />
      <Donate />
      <Footer />
    </div>
  );
}
