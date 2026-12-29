import AboutHero from "../components/about/AboutHero";
import WhyChooseUsSection from "../components/about/WhyChooseUs";
import CompanyOverview from "../components/about/CompanyOverview";
import MissionVision from "../components/about/MissionVision";
import CoreValues from "../components/about/CoreValues";
import Leadership from "../components/about/Leadership";
import ExpertiseSolutions from "../components/about/ExpertiseSolutions";
import OurServices from "../components/about/OurServices";
import AboutContact from "../components/about/AboutContact";
import OurClients from "../components/about/OurClients";

function About() {
  return (
    <main className="md:pt-18">
      <AboutHero />
      <CompanyOverview />
      <WhyChooseUsSection />
      <MissionVision />
      <ExpertiseSolutions />
      <OurServices />
      <CoreValues />
      <OurClients />
      <AboutContact />
      <Leadership />
    </main>
  );
}

export default About;