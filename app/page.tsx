import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Statistics from '@/components/sections/Statistics';
import About from '@/components/sections/About';
import Experiences from '@/components/sections/Experiences';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Statistics />
      <About />
      <Experiences />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
