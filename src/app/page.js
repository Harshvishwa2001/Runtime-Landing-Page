import BrandSwiper from "@/Components/BrandSwiper";
import Digital from "@/Components/Digital";
import EnhancedBlog from "@/Components/Blog";
import Hero from "@/Components/Hero";
import MarketingServices from "@/Components/MarketingServices";
import ProcessSection from "@/Components/ProcessSection";
import Contact from "@/Components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandSwiper />
      <Digital />
      <MarketingServices />
      <EnhancedBlog />
      <ProcessSection />
      <Contact />
    </>
  );
}
