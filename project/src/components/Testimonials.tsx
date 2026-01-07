import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "As a Birmingham school, compliance is non-negotiable. T.S.C's Tier 2 package gave us DBS-checked, trained cleaners for less than half what agencies quoted. The certificates alone saved us £500.",
      author: 'Sarah J.',
      role: 'School Business Manager'
    },
    {
      quote: "The fixed fee meant accurate budgeting. No surprises when our cleaner negotiated higher pay. The replacement guarantee proved invaluable when our first hire didn't work out.",
      author: 'Mark T.',
      role: 'Office Facilities Manager'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="w-12 h-12 text-blue-600 opacity-20 absolute top-6 right-6" />
              <div className="relative">
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
