import { Check, Star, Shield, Briefcase, Clock, Users } from 'lucide-react';

export default function ServiceTiers() {
  const tiers = [
    {
      name: 'Standard Placement',
      badge: 'Essential',
      price: '£900',
      subtitle: 'For basic, compliant hires',
      borderColor: 'border-blue-300',
      bgColor: 'bg-blue-50',
      badgeColor: 'bg-blue-600',
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      popular: false,
      features: [
        'Right to Work verification',
        '2 reference checks',
        'Basic screening interview',
        '90-day guarantee',
        'Up to 3 candidates'
      ],
      bestFor: 'Office cleans, low-risk environments, tight budgets'
    },
    {
      name: 'Trained & Vetted Placement',
      badge: '⭐ MOST POPULAR ⭐',
      price: '£1,500',
      subtitle: 'The complete "ready-to-work" package',
      borderColor: 'border-blue-600',
      bgColor: 'bg-blue-600',
      badgeColor: 'bg-amber-500',
      buttonColor: 'bg-blue-700 hover:bg-blue-800',
      popular: true,
      features: [
        '✓ Everything in Tier 1 PLUS:',
        'Standard DBS check',
        '5-year employment history',
        '3 Safety Certificates:',
        '  • Health & Safety Awareness',
        '  • Manual Handling',
        '  • COSHH',
        'Dedicated consultant',
        'Priority 5-day service'
      ],
      bestFor: 'Schools, clinics, offices – 80% of permanent hires'
    },
    {
      name: 'Managed Placement',
      badge: 'Premium',
      price: '£2,220',
      subtitle: 'Complete peace of mind service',
      borderColor: 'border-amber-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-blue-50',
      badgeColor: 'bg-amber-600',
      buttonColor: 'bg-amber-600 hover:bg-amber-700',
      popular: false,
      features: [
        '✓ Everything in Tier 2 PLUS:',
        'Enhanced DBS check',
        '7-year full verification',
        '5 Safety Certificates:',
        '  • Health & Safety Awareness',
        '  • Manual Handling',
        '  • COSHH',
        '  • Fire Safety',
        '  • First Aid Awareness',
        'On-site induction support',
        'Interview coordination',
        '180-day guarantee',
        '72-hour shortlist guaranteed'
      ],
      bestFor: 'Schools, healthcare, corporate HQs, hands-off hiring'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Service Tiers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package for your compliance and budget needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border-2 ${tier.borderColor} ${tier.popular ? 'shadow-2xl transform scale-105' : 'shadow-lg'} bg-white overflow-hidden transition-all hover:shadow-xl`}
            >
              {tier.popular && (
                <div className={`absolute top-0 left-0 right-0 ${tier.bgColor} text-white text-center py-3 font-bold text-sm`}>
                  {tier.badge}
                </div>
              )}
              {!tier.popular && (
                <div className={`${tier.badgeColor} text-white text-center py-2 font-semibold text-sm`}>
                  {tier.badge}
                </div>
              )}

              <div className={`p-8 ${tier.popular ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {tier.name}
                </h3>
                <p className="text-gray-600 mb-6">{tier.subtitle}</p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">{tier.price}</span>
                  <span className="text-gray-600 ml-2">(inc. VAT)</span>
                </div>

                <div className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      {!feature.startsWith('✓') && !feature.startsWith('  •') && (
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-gray-700 ${feature.startsWith('✓') ? 'font-semibold' : ''}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-1">Best For:</div>
                  <div className="text-sm text-gray-600">{tier.bestFor}</div>
                </div>

                <button className={`w-full ${tier.buttonColor} text-white py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-md`}>
                  {tier.popular ? 'Choose Most Popular' : `Choose ${tier.badge}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
