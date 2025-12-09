import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Location from "@/components/home/Location";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Testimonials />
      <Location />
    </main>
  );
}
