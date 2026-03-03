import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Hero } from "@/components/sections/Hero";
import { Membership } from "@/components/sections/Membership";
import { Referral } from "@/components/sections/Referral";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { VideoIntro } from "@/components/sections/VideoIntro";
import { Reservation } from "@/components/sections/Reservation";
import { FoundingMember } from "@/components/sections/FoundingMember";
import { AppDownload } from "@/components/sections/AppDownload";
import { ChatWidget } from "@/components/features/ChatWidget";
import { Starfield } from "@/components/background/Starfield";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Starfield />
      <Navbar />
      <Hero />
      <Membership />
      <Referral />
      <Ecosystem />
      <Reservation />
      {/* <FoundingMember /> */}
      <VideoIntro />
      <AppDownload />
      <Footer />
      <ChatWidget />
    </main>
  );
}
