import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import About from '@/components/About';
import CoffeeBeans from '@/components/CoffeeBeans';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <About />
      <CoffeeBeans />
      <Footer />
    </main>
  );
}