import Hero from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="w-[100%] h-[100%]">
      <Navbar />
      <Hero />
    </div>
  );
}
