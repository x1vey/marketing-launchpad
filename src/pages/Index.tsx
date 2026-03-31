import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoBar from "@/components/LogoBar";
import QuizSection from "@/components/QuizSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import FounderSection from "@/components/FounderSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProgramsSection from "@/components/ProgramsSection";
import FreebiesSection from "@/components/FreebiesSection";
import YouTubeSection from "@/components/YouTubeSection";
import HireSection from "@/components/HireSection";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <LogoBar />
      <QuizSection />
      <AboutSection />
      <StatsSection />
      <FounderSection />
      <TestimonialsSection />
      <ProgramsSection />
      <FreebiesSection />
      <YouTubeSection />
      <HireSection />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
};

export default Index;
