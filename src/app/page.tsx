import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeaturedListings from "@/components/sections/FeaturedListings";
import Architecture from "@/components/sections/Architecture";
import Amenities from "@/components/sections/Amenities";
import Inquiries from "@/components/sections/Inquiries";

export default function Home() {
  return (
    <div className="bg-[#F7F6F2]">
      {/* 
        Main content canvas: 
        Higher z-index and solid background 'peels away' as you scroll down.
      */}
      <main className="relative z-10 bg-[#F7F6F2] shadow-2xl min-h-screen">
        <Navbar />

        <Hero />

        {/* Residences Section */}
        <FeaturedListings />

        {/* Architecture Section */}
       <Architecture />
       <Amenities />
       <Inquiries />
      </main>

      {/* 
        Fixed Parallax Footer:
        Positioned behind the main content (z-0 / clipped).
      */}
      <Footer />
    </div>
  );
}