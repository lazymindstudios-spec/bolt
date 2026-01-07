import { Check, X } from 'lucide-react';

export default function ComparisonTable() {
  const features = [
    { name: 'Right to Work Check', tier1: true, tier2: true, tier3: true },
    { name: 'Reference Checks', tier1: '2 written', tier2: '2 written', tier3: '2 detailed written' },
    { name: 'DBS Check', tier1: false, tier2: 'Standard', tier3: 'Enhanced' },
    { name: 'Safety Training', tier1: false, tier2: '3 certificates', tier3: '5 certificates' },
    { name: 'Employment History', tier1: false, tier2: '5 years', tier3: '7 years + gaps' },
    { name: 'Consultant', tier1: 'Basic', tier2: 'Dedicated', tier3: 'Account Manager' },
    { name: 'On-Site Support', tier1: false, tier2: '✓ 1 hour included', tier3: '✓ 2 hours' },
    { name: 'Guarantee Period', tier1: '90 days', tier2: '90 days', tier3: '180 days' },
    { name: 'Shortlist Time', tier1: 'Standard', tier2: '5 working days', tier3: '72 hours guaranteed' }
  ];

  const renderCell = (value: boolean | string) => {
    if (value === true) {
      return <Check className="w-6 h-6 text-green-600 mx-auto" />;
    } else if (value === false) {
      return <X className="w-6 h-6 text-gray-300 mx-auto" />;
    } else {
      return <span className="text-gray-700">{value}</span>;
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Compare All Features Side-by-Side
          </h2>
        </div>

        <div className="overflow-x-auto shadow-lg rounded-xl">
          <table className="w-full bg-white">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="py-4 px-6 text-left font-semibold text-lg">Feature</th>
                <th className="py-4 px-6 text-center font-semibold text-lg">
                  <div>Tier 1</div>
                  <div className="text-sm font-normal text-blue-200">£900</div>
                </th>
                <th className="py-4 px-6 text-center font-semibold text-lg bg-blue-800">
                  <div>Tier 2</div>
                  <div className="text-sm font-normal text-blue-200">£1,500</div>
                  <div className="text-xs bg-amber-500 text-white px-2 py-1 rounded mt-1 inline-block">POPULAR</div>
                </th>
                <th className="py-4 px-6 text-center font-semibold text-lg">
                  <div>Tier 3</div>
                  <div className="text-sm font-normal text-blue-200">£2,220</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr
                  key={index}
                  className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-b border-gray-200 hover:bg-blue-50 transition-colors`}
                >
                  <td className="py-4 px-6 font-medium text-gray-900">{feature.name}</td>
                  <td className="py-4 px-6 text-center">{renderCell(feature.tier1)}</td>
                  <td className="py-4 px-6 text-center bg-blue-50">{renderCell(feature.tier2)}</td>
                  <td className="py-4 px-6 text-center">{renderCell(feature.tier3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
