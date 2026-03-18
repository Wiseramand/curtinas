import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Collections from '@/components/Collections';
import Products from '@/components/Products';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Scheduling from '@/components/Scheduling';
import Testimonials from '@/components/Testimonials';
import { CtaBanner, Footer } from '@/components/FooterCta';
import CartSidebar from '@/components/CartSidebar';
import FloatingButtons from '@/components/FloatingButtons';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Products />
        <Services />
        <Gallery />
        <Scheduling />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
      <CartSidebar />
      <FloatingButtons />
    </>
  );
}
