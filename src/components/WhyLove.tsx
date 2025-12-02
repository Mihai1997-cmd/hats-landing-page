import { Sparkles, Hammer, Zap } from 'lucide-react';

export function WhyLove() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          What Makes Our Hats Different
        </h2>
        <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
          Quality, customization, and speed — all in one place.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 p-8 rounded-xl border border-blue-100">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              1-of-1 Personal Design
            </h3>
            <p className="text-slate-600 leading-relaxed">
              You choose every detail. No two hats are the same. This is YOUR vision brought to life.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-50 p-8 rounded-xl border border-slate-200">
            <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center mb-6">
              <Hammer className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Handmade Quality
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Crafted by a real creator, not mass-produced in a factory. Each stitch matters.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-slate-50 p-8 rounded-xl border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Fast Delivery
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Orders ship within 3–5 days. No waiting weeks for your custom piece.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-8 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">1,000+</div>
            <p className="text-slate-300">Custom hats created</p>
          </div>
          <div className="text-center border-l border-r border-slate-700">
            <div className="text-4xl font-bold text-white mb-2">4.9★</div>
            <p className="text-slate-300">Average rating</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">Viral</div>
            <p className="text-slate-300">Featured on TikTok</p>
          </div>
        </div>
      </div>
    </section>
  );
}