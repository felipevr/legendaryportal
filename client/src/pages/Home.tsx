import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import EventsSection from "@/components/EventsSection";
import VideoSection from "@/components/VideoSection";
import GlobalStatsSection from "@/components/GlobalStatsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
        <EventsSection />
        <VideoSection />
        <GlobalStatsSection />
      </main>
      <Footer />
    </div>
  );
}