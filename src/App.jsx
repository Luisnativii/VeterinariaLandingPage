import React from "react";
import { useState } from "react";
import Header from "./components/Header";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import {
  About,
  Contact,
  FAQ,
  Footer,
  Gallery,
  Hero,
  Location,
  Services,
  Specialties,
  Testimonials,
  VisionValues
} from "./components/Sections";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div>
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main>
        <Hero />
        <About />
        <Services />
        <Specialties />
        <Testimonials />
        <Gallery />
        <VisionValues />
        <Location />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
