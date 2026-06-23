import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import WhyKBR from "@/components/home/WhyKBR";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>KBR - Luxury Beach Hut Rentals in Karachi | Karachi Beach Residence</title>
        <meta
          name="description"
          content="Experience luxury beachfront living at KBR. Discover premium beach huts and villas along Karachi's pristine coastline. Book your perfect coastal retreat today."
        />
        <meta
          name="keywords"
          content="beach hut rental karachi, luxury beach villa, sandspit beach, hawkes bay, french beach, karachi vacation rental"
        />
      </Helmet>

      <Navbar />
      
      <main>
        <Hero />
        <FeaturedProperties />
        <WhyKBR />
        <Testimonials />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
};

export default Index;
