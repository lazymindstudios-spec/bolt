import { useState } from 'react';
import { Phone, Mail } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function CTABanner() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <section id="contact" className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready for Compliance-Ready Staff?
            </h2>
            <p className="text-xl text-blue-100">
              Book a FREE 15-minute consultation with our recruitment team.
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Book Free Call
            </button>
        </div>

        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <Phone className="w-5 h-5" />
            <span className="text-blue-100">Call:</span>
            <a href="tel:+441234567890" className="hover:underline font-semibold">
              01234 567 890
            </a>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Mail className="w-5 h-5" />
            <span className="text-blue-100">Email:</span>
            <a href="mailto:recruitment@tsccleaning.co.uk" className="hover:underline font-semibold">
              recruitment@tsccleaning.co.uk
            </a>
          </div>
        </div>
      </div>
    </section>

    <EnquiryForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  );
}
