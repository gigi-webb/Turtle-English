import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Advantages } from "@/components/sections/Advantages";
import { Activities } from "@/components/sections/Activities";
import { Programs } from "@/components/sections/Programs";
import { Pricing } from "@/components/sections/Pricing";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";
import { FloatingMascot } from "@/components/FloatingMascot";

function App() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />
      <Hero />
      <TrustBar />
      <Advantages />
      <Activities />
      <Programs />
      <Pricing />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
      <FloatingMascot />
    </div>
  );
}

export default App;
