import { ArrowRight } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Pick Your Base Hat',
      description: 'Choose color, style, and fit. Trucker hat or baseball cap? Adjustable or fitted? You decide.',
    },
    {
      number: '02',
      title: 'Customize It',
      description: 'Add your design, logo, text, or upload inspiration. Use our design tool or describe your vision.',
    },
    {
      number: '03',
      title: 'We Make It By Hand',
      description: 'Your hat is created, quality-checked, packaged, and shipped to your door with care.',
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          Three Simple Steps to Your Perfect Hat
        </h2>
        <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
          From idea to reality in just a few clicks.
        </p>

        <div className="space-y-12 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-blue-600 text-white">
                  <span className="text-3xl font-bold">{step.number}</span>
                </div>
              </div>
              <div className="flex-grow pt-2">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:flex flex-col items-center">
                  <ArrowRight className="w-6 h-6 text-blue-400 transform -rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <button className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl group">
            Start Your Custom Hat
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}