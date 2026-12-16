import { useRef } from 'react';
import Trace from './components/Trace';
import { Contact, Experience, Hero, Toolkit, Work } from './components/Sections';

export default function App() {
  const sheet = useRef<HTMLDivElement>(null);

  return (
    <div className="sheet" ref={sheet}>
      <a className="skip" href="#work">Skip to work</a>
      <Trace host={sheet} />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Toolkit />
      </main>
      <Contact />
    </div>
  );
}
