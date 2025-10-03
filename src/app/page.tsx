import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Cases from '@/components/sections/cases';
import Testimonials from '@/components/sections/testimonials';
import Contact from '@/components/sections/contact';
import Header from '@/components/header';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Cases />
      <Testimonials />
      <Contact />
    </>
  );
}
