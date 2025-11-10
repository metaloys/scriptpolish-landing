import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Hook from './Hook';
import HowItWorks from './HowItWorks';
import Demo from './Demo'; // <-- IMPORTING NEW
import UseCases from './UseCases';
import Transformation from './Transformation';
import FounderStory from './FounderStory'; // <-- IMPORTING NEW
import SocialProof from './SocialProof';
import FAQ from './FAQ'; // <-- MOVED
import Pricing from './Pricing';
import FinalCTA from './FinalCTA';
import Footer from './Footer';

// This assembles all the sections in the new strategic order
export default function LandingPage() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Header />
      <main>
        <Hero />
        <Hook />
        <HowItWorks />
        <Demo /> {/* <-- NEW SECTION */}
        <UseCases />
        <Transformation />
        <FounderStory /> {/* <-- NEW SECTION */}
        <SocialProof />
        <FAQ /> {/* <-- MOVED UP, BEFORE CTA/PRICING */}
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}