/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';

import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { Testimonials } from './components/Testimonials';
import { TaxCalculator } from './components/TaxCalculator';
import { FAQ } from './components/FAQ';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { MobileCTA } from './components/MobileCTA';
import { BackToTop } from './components/ui/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col pb-[68px] md:pb-0">
      <CustomCursor />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBadges />

        <Services />
        <WhyUs />
        <Testimonials />
        <Team />
        <TaxCalculator />
        <FAQ />
        <Contact />
      </main>
      <WhatsAppWidget />
      <MobileCTA />
      <BackToTop />
      <Footer />
      <SpeedInsights />
    </div>
  );
}
