import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-900">
            Design Your Own Custom Hat — Made By Hand, Worn By Everyone.
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed">
            Choose your colors, fonts, text, and design. Your hat is made 1-of-1 just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl group">
              Start Your Design
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold rounded-lg transition-all duration-200 hover:bg-slate-50">
              See Examples
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-blue-100 to-slate-100 rounded-2xl flex items-center justify-center overflow-hidden shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-slate-200 via-blue-100 to-slate-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-6xl">👒</span>
                </div>
                <p className="text-slate-600 font-medium">Hero Video/Image Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}