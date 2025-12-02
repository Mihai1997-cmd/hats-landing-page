import { Check, ArrowRight } from 'lucide-react';

export function Pricing() {
  const features = [
    'Free design revisions before production',
    'Handmade by real creator',
    '3–5 day production time',
    'Quality materials that last',
    'Tracked shipping included',
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          One Simple Price
        </h2>
        <p className="text-center text-slate-600 mb-12">
          No hidden fees. Just great custom hats.
        </p>

        <div className="bg-white border-2 border-slate-200 rounded-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-block">
              <span className="text-5xl font-bold text-slate-900">$39</span>
              <span className="text-slate-600 ml-2">per hat</span>
            </div>
          </div>

          <p className="text-center text-slate-600 mb-8 text-lg">
            Includes all personalization. No hidden fees.
          </p>

          <div className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-slate-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <button className="w-full md:w-auto mx-auto block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl group">
            <span className="flex items-center justify-center">
              Start My Design
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <p className="text-center text-sm text-slate-600">
              <span className="font-semibold">Bulk orders available</span> for teams, events, or businesses.{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                Contact us
              </a>{' '}
              for pricing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}