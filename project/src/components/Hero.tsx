import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/6196299/pexels-photo-6196299.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Recruitment That Cleans Up<br />The Competition
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-blue-100">
            Fixed-Fee Placement of DBS-Checked, Safety-Trained Cleaning Staff
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href="#services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl">
              View Our Packages
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Speak to Our Team
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              <span>DBS Partner</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              <span>UK Registered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              <span>90-Day Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
