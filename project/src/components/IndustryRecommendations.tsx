import { GraduationCap, Heart, Building2, ShoppingBag } from 'lucide-react';

export default function IndustryRecommendations() {
  const industries = [
    {
      icon: GraduationCap,
      name: 'Schools',
      recommended: 'Tier 2 or 3',
      description: 'DBS checks mandatory, training essential',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Heart,
      name: 'Healthcare',
      recommended: 'Tier 3',
      description: 'Enhanced DBS required for patient areas',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: Building2,
      name: 'Office',
      recommended: 'Tier 1 or 2',
      description: 'Basic compliance to full training packages',
      color: 'bg-gray-100 text-gray-600'
    },
    {
      icon: ShoppingBag,
      name: 'Retail/Hospitality',
      recommended: 'Tier 1 or 2',
      description: 'Flexible options for commercial cleaning',
      color: 'bg-amber-100 text-amber-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Which Tier Is Right For Your Sector?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 ${industry.color} rounded-full flex items-center justify-center mb-6 mx-auto`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                  {industry.name}
                </h3>
                <div className="bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-semibold mb-4">
                  {industry.recommended}
                </div>
                <p className="text-gray-600 text-center text-sm">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
