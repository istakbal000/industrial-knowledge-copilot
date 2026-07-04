import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Features from "./components/Features";
import ProductShowcase from "./components/ProductShowcase";
import Benefits from "./components/Benefits";
import Statistics from "./components/Statistics";
import HowItWorks from "./components/HowItWorks";
import Integrations from "./components/Integrations";
import UseCases from "./components/UseCases";
import Testimonials from "./components/Testimonials";
import CaseStudies from "./components/CaseStudies";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

/**
 * LandingPage — main orchestrator.
 * Refined for Enterprise Sleek / Cyber Industrial Grid style.
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-x-hidden font-sans industrial-grid selection:bg-brand-orange/30">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <ProductShowcase />
        <Benefits />
        <Statistics />
        <HowItWorks />
        <Integrations />
        <UseCases />
        <Testimonials />
        <CaseStudies />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
