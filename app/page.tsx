import { About } from "@/components/About";
import { FeaturedSteaks } from "@/components/FeaturedSteaks";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { OpeningHours } from "@/components/OpeningHours";
import { Reservation } from "@/components/Reservation";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { SignatureDishes } from "@/components/SignatureDishes";
import { SpecialOffers } from "@/components/SpecialOffers";
import { Testimonials } from "@/components/Testimonials";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <OpeningHours />
      <FeaturedSteaks />
      <About />
      <SignatureDishes />
      <Gallery />
      <Testimonials />
      <SpecialOffers />
      <Reservation />
      <Footer />
    </>
  );
};

export default HomePage;
