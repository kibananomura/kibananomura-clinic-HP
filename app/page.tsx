import Hero from "./components/Hero";
import SurveyBanner from "./components/SurveyBanner";
import KansenHomeStrip from "./components/KansenHomeStrip";
import Features from "./components/Features";
import Director from "./components/Director";
import PurposeBand from "./components/PurposeBand";
import Services from "./components/Services";
import Access from "./components/Access";
import BlogTeaser from "./components/BlogTeaser";
import RegisterCTA from "./components/RegisterCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <SurveyBanner />
      <KansenHomeStrip />
      <PurposeBand />
      <Director />
      <BlogTeaser />
      <Services />
      <Features />
      <Access />
      <RegisterCTA />
    </>
  );
}
