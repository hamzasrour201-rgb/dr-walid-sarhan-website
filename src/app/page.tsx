import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Statistics from "@/components/sections/Statistics";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Articles from "@/components/sections/Articles";
import BookingCTA from "@/components/sections/BookingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <Statistics />
      <Team />
      <Testimonials />
      <Articles />
      <BookingCTA />
    </>
  );
}
