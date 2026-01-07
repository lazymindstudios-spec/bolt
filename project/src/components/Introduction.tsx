import { CheckCircle2 } from 'lucide-react';

export default function Introduction() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              T.S.C Recruitment: The Cleaning Industry's Specialist Agency
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Unlike general agencies, our sole focus is professional cleaning recruitment. We understand the job inside and out because we're cleaners too. We replace expensive percentage fees with transparent, fixed-price packages that include vetting and training, delivering compliance-ready staff to businesses from offices to healthcare facilities.
            </p>

            <div className="space-y-4">
              {[
                'Fixed fees – no percentage calculations',
                'DBS checks included in price',
                'Safety training provided',
                '90-180 day replacement guarantee',
                'Part of T.S.C Cleaning family'
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sm:p-12 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Traditional Agency vs T.S.C
            </h3>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-sm text-gray-600 mb-2">Traditional Agency</div>
                <div className="text-2xl font-bold text-red-600 mb-2">£4,800</div>
                <div className="text-sm text-gray-500">20% of £24k salary</div>
              </div>

              <div className="text-center py-2">
                <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
                  Save £3,300
                </div>
              </div>

              <div className="bg-blue-600 text-white rounded-xl p-6 shadow-md">
                <div className="text-sm text-blue-100 mb-2">T.S.C Tier 2</div>
                <div className="text-2xl font-bold mb-2">£1,500</div>
                <div className="text-sm text-blue-100">Fixed fee (inc. VAT)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
