import React from 'react';
import Curtain from './components/Curtain';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Akcssc2025 from './components/Akcssc2025';
import Chapter from './components/Chapter';
import Host from './components/Host';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Tickets from './components/Tickets';
import PoweredBy from './components/PoweredBy';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { siteContent } from './data/content';
import { useAnimeEffects } from './hooks/useAnimeEffects';

export default function App() {
  useAnimeEffects();

  return (
    <>
      <Curtain data={siteContent.preloader} />
      <Navbar data={siteContent.navigation} />
      <Hero data={siteContent.hero} />
      <main>
        <About data={siteContent.about} />
        <Akcssc2025 data={siteContent.akcssc2025} />
        <Chapter data={siteContent.chapter} />
        <Host data={siteContent.host} />
        <Events data={siteContent.events} />
        <Schedule data={siteContent.schedule} />
        <Tickets data={siteContent.tickets} />
        <PoweredBy data={siteContent.poweredBy} />
        <Gallery data={siteContent.gallery} />
      </main>
      <Footer data={siteContent.footer} />
    </>
  );
}
