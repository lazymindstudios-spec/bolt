import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import ServiceTiers from './components/ServiceTiers';
import ComparisonTable from './components/ComparisonTable';
import IndustryRecommendations from './components/IndustryRecommendations';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CVUpload from './components/CVUpload';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Introduction />
      <ServiceTiers />
      <ComparisonTable />
      <IndustryRecommendations />
      <Testimonials />
      <FAQ />
      <CVUpload />
      <CTABanner />
      <Footer />
    </div>
  );
}

export default App;
