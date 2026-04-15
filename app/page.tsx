import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroCarousel from "@/components/HeroCarousel";
import Categories from "@/components/Categories";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <Categories />
        <HeroCarousel />
        <Hero />
      </div>
    </main>
  );
}