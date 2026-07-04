import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PricingSection from "@/components/PricingSection";
import StatsSection from "@/components/StatsSection";
import ProcessSection from "@/components/ProcessSection";
import TrustSection from "@/components/TrustSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle scrolling when navigating from other pages
    const scrollToSection = (sectionId: string) => {
      const scroll = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Account for fixed navbar height
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - navbarHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
          return true;
        }
        return false;
      };

      // Try scrolling immediately
      if (!scroll()) {
        // If element not found, try again after a short delay
        const timeoutId = setTimeout(() => {
          scroll();
        }, 100);
        return () => clearTimeout(timeoutId);
      }
    };

    // Check if we have scroll state from navigation
    if (location.state && (location.state as { scrollTo?: string }).scrollTo) {
      const sectionId = (location.state as { scrollTo: string }).scrollTo;
      scrollToSection(sectionId);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProcessSection />
        <PricingSection />
        <TrustSection />
        {/* <StatsSection /> */}
      </main>
      {/* <TestimonialsSection /> */}
      <Footer />
    </div>
  );
};

export default Index;
