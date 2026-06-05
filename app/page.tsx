import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experiences from '@/components/sections/Experiences';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import Faqs from '@/components/sections/Faqs';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Experiences />
      <WhyChooseUs />
      <Testimonials />
      <Faqs />
      <Contact />
      <Footer />
    </>
  );
}
