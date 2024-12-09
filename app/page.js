import { About } from "@/components/About";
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
    </div>
  );
}
