import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FleetCategories from "@/components/FleetCategories";
import BoatGrid from "@/components/BoatGrid";
import InstagramCTA from "@/components/InstagramCTA";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col">
        <Hero />
        <Features />
        <FleetCategories />
        <BoatGrid />
        <Testimonials />
        <InstagramCTA />
        <BlogPreview />
      </main>
      <Footer />
    </>
  );
}
