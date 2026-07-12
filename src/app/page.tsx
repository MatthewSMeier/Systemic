import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturedProblems from "@/components/landing/FeaturedProblems";
import WhySystemic from "@/components/landing/WhySystemic";
import CTA from "@/components/landing/CTA";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B1120] text-white">
        <Hero />
        <HowItWorks />
        <FeaturedProblems />
        <WhySystemic />
        <CTA />
      </main>

      <Footer />
    </>
  );
}