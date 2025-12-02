import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Ready To Create Your 1-of-1 Custom Hat?
        </h2>
        <p className="text-xl text-slate-300 mb-8">
          Join over 1,000 people rocking hats they designed themselves.
        </p>
        <button className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-xl hover:shadow-2xl group">
          Start Designing Now
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-16 pt-12 border-t border-slate-700">
          <p className="text-slate-400 text-sm">
            Questions? Email us at hello@customhats.com or DM us on Instagram
          </p>
        </div>
      </div>
    </section>
  );
}