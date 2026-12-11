import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Gallery from './sections/Gallery';
import Appointment from './sections/Appointment';
import Contact from './sections/Contact';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
    const section = document.getElementById('zakazivanje');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#141416]">
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <Gallery />
        <Appointment preselectedService={selectedService} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
