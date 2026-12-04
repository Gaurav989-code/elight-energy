import FinalCTA from "../components/sections/FinalCTA";
import Hero from "../components/sections/Hero";
import HowItWorks from "../components/sections/HowItWorks";
import SolarFAQ from "../components/sections/SolarFAQ";
import SolarLoans from "../components/sections/SolarLoans";
import SolarProjects from "../components/sections/SolarProjects";
import SolarSavingsCalculator from "../components/sections/SolarSavingsCalculator";
import SolarSolutions from "../components/sections/SolarSolutions";
import SubsidyHighlight from "../components/sections/SubsidyHighlight";
import Testimonials from "../components/sections/Testimonials";
import WhyChooseUs from "../components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <SolarSolutions />
      <WhyChooseUs />
      <HowItWorks />
      <SubsidyHighlight />
      <SolarSavingsCalculator />
      <SolarLoans />
      <SolarProjects />
      <Testimonials />
      <SolarFAQ />
      <FinalCTA />
      
    </>
  );
}
