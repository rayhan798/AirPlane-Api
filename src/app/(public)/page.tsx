import Hero from "@/components/home/Hero";
import Logo from "@/components/home/LogoMarquee";
import Features from "@/components/home/HowItWorks";
import DashboardFeatures from "@/components/home/DashboardFeaturesGrid";
import CardSlider from "@/components/home/TestimonialSlider";
import PricingCard from "@/components/home/PricingSection";
import Integrations from "@/components/home/IntegrationsSection";
import Faq from "@/components/home/FaqSection";
import Banner from "@/components/home/BannerSection";
 

export default async function HomePage() {
  return (
    <>
      <Hero />
      <Logo />
      <Features />
      <DashboardFeatures />
      <CardSlider />
      <PricingCard />
      <Integrations />
      <Faq />
      <Banner />
  
    </>
  );
}