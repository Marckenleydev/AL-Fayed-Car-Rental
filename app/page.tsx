
import HeroSection from "./sections/HeroSection";
import { AboutUs } from "./sections/AboutUs";
import { WhyChooseUs } from "./sections/WhyChooseUs";
import FleetSection from "./sections/FleetSection";
import HowItWorksSection from "./sections/HowitWorksSection";
import { VisionMissionSection } from "./sections/VisionMissionSection";
import { StatisticsSection } from "./sections/StatisticsSection";
import { FaqSection } from "./sections/FaqSection";
import Footer from "./components/Footer";
import { Navbar } from "./sections/Navbar";

export default function Home() {
  return (
    <main className="">
   <Navbar /> 
    <HeroSection/>
    <AboutUs/>
    <WhyChooseUs/>
    <FleetSection/>
    <HowItWorksSection/>
    <VisionMissionSection/>
    <StatisticsSection/>
    <FaqSection/>
    <Footer/>
    </main>
  );
}
