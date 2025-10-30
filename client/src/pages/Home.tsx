import Header from "@/components/Header";
import Hero from "@/components/Hero";
import VehicleFleet from "@/components/VehicleFleet";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen pb-[80px] md:pb-0">
      <Header />
      <Hero />
      <VehicleFleet />
      <Features />
      <Stats />
      <Footer />
    </div>
  );
}
