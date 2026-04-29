import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { About } from './components/About';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import bgAutomotive from './assets/bg-automotive.png';

function App() {
  return (
    <div 
      className="min-h-screen bg-fixed bg-cover bg-center relative bg-black"
      style={{ backgroundImage: `url(${bgAutomotive})` }}
    >
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px]"></div>
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      </div>
    </div>
  );
}

export default App;
