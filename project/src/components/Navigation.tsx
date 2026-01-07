import { Menu, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">T.S.C</div>
              <div className="text-xs text-gray-600">Recruitment Services</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Services
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Pricing
            </a>
            <a href="#recruitment" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Recruitment
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </a>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all">
              Get Started
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 py-2">
              Services
            </a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 py-2">
              Pricing
            </a>
            <a href="#recruitment" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 py-2">
              Recruitment
            </a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 py-2">
              About
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 py-2">
              Contact
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold mt-2 block text-center">
              Get Started
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
