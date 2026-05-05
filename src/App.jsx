import Notice from './components/Notice.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import WhatItIs from './components/WhatItIs.jsx';
import Bento from './components/Bento.jsx';
import Empathy from './components/Empathy.jsx';
import Origin from './components/Origin.jsx';
import Rules from './components/Rules.jsx';
import Community from './components/Community.jsx';
import Waitlist from './components/Waitlist.jsx';
import Footer from './components/Footer.jsx';
import Tweaks from './tweaks/Tweaks.jsx';
import { useSmoothScroll, useNavScroll, useReveal, useRatingCycle, useBentoTyping } from './hooks.js';

export default function App() {
  useSmoothScroll();
  useNavScroll();
  useReveal();
  useRatingCycle();
  useBentoTyping();

  return (
    <>
      <Notice />
      <Hero />
      <WhatItIs />
      <Bento />
      <Empathy />
      <Origin />
      <Rules />
      <Community />
      <Waitlist />
      <Footer />
      <Tweaks />
    </>
  );
}
