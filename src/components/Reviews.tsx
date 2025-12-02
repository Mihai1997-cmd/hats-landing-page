import { Star } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      name: 'Taylor M.',
      rating: 5,
      text: 'I ordered a hat with my podcast logo and it turned out PERFECT. The quality is insane and everyone asks where I got it.',
      avatar: '👩‍🦰',
    },
    {
      name: 'Jordan K.',
      rating: 5,
      text: 'Wanted something unique for my small business and these hats are a hit. Already ordered 10 more for my team.',
      avatar: '👨‍💼',
    },
    {
      name: 'Sam R.',
      rating: 5,
      text: 'Got this as a gift for my boyfriend and he wears it literally every day. Super fast shipping too.',
      avatar: '👩',
    },
    {
      name: 'Casey L.',
      rating: 5,
      text: 'I sent a rough sketch and they brought it to life exactly how I imagined. Can\'t recommend enough.',
      avatar: '👨',
    },
    {
      name: 'Alex P.',
      rating: 5,
      text: 'Best quality custom hat I\'ve found. Not cheap thin material like other places. This is the real deal.',
      avatar: '👱‍♀️',
    },
    {
      name: 'Morgan D.',
      rating: 5,
      text: 'Ordered matching hats for my whole friend group. They came out sick and everyone loves them.',
      avatar: '👩‍🦱',
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          Real People. Real Custom Hats.
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          See what our customers are saying about their custom hats.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{review.avatar}</div>
                <div className="flex-grow">
                  <p className="font-semibold text-slate-900">{review.name}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-lg border border-blue-200">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="font-semibold text-slate-900">4.9 out of 5 average rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}