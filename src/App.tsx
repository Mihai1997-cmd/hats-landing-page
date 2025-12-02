import { Hero } from './components/Hero';
import { WhyLove } from './components/WhyLove';
import { HowItWorks } from './components/HowItWorks';
import { Customizer } from './components/Customizer';
import { Portfolio } from './components/Portfolio';
import { Reviews } from './components/Reviews';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';

function App() {
  return (
    <div className="bg-white">
      <Hero />
      <WhyLove />
      <HowItWorks />
      <Portfolio />
      <Reviews />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </div>
  );
}

export default App;