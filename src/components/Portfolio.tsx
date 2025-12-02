export function Portfolio() {
  const examples = [
    {
      emoji: '✨',
      title: 'Minimalist Text Design',
      description: 'Simple black hat with white script text',
    },
    {
      emoji: '👥',
      title: 'Team Hat',
      description: 'Custom crew name with bold font',
    },
    {
      emoji: '🎂',
      title: 'Custom Gift Hat',
      description: 'Personalized birthday hat with inside joke',
    },
    {
      emoji: '🎨',
      title: 'Logo Hat for Creators',
      description: 'Small business logo embroidered front center',
    },
    {
      emoji: '🔥',
      title: 'Retro Design',
      description: 'Vintage-style graphic with distressed look',
    },
    {
      emoji: '💕',
      title: 'Matching Hats',
      description: 'Coordinated set for couples or friends',
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          Here's What People Are Designing Right Now
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Get inspired by real custom hats from our community.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {examples.map((example, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="text-7xl">{example.emoji}</div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {example.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {example.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 mb-6">
            Want to see more? Check out our{' '}
            <a href="#" className="text-blue-600 font-semibold hover:text-blue-700">
              TikTok for daily updates
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}