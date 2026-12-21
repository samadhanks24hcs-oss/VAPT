import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutVaptSection from './components/AboutVaptSection';
import ToolsSection from './components/ToolsSection';
import MethodologySection from './components/MethodologySection';
import VulnerabilitiesSection from './components/VulnerabilitiesSection';
import LabsAndEthicsSection from './components/LabsAndEthicsSection';
import ComplianceAndFaqSection from './components/ComplianceAndFaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutVaptSection />
        <ToolsSection />
        <MethodologySection />
        <VulnerabilitiesSection />
        <LabsAndEthicsSection />
        <ComplianceAndFaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
