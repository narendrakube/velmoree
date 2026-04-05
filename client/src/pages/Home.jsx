import React from 'react';
import Hero from '../components/Hero';
import MarqueeStrip from '../components/MarqueeStrip';
import ProductShowcase from '../components/ProductShowcase';
import WhyVelmoree from '../components/WhyVelmoree';
import DarkChocolateRange from '../components/DarkChocolateRange';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';

function Home() {
  return (
    <div className="home">
      <Hero />
      <MarqueeStrip />
      <main>
        <ProductShowcase />
        <WhyVelmoree />
        <DarkChocolateRange />
        <Testimonials />
        <CTASection />
      </main>
    </div>
  );
}

export default Home;
