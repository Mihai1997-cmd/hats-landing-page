import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How long does it take?',
      answer: '3–5 days to handcraft your custom hat. Shipping takes 2–4 days after that.',
    },
    {
      question: 'How does shipping work?',
      answer: 'Fast tracked shipping with real-time updates. You\'ll get a tracking number as soon as it ships.',
    },
    {
      question: 'Can I request changes?',
      answer: 'Yes! We\'ll send you a design preview before production. Request unlimited revisions until you love it.',
    },
    {
      question: 'Do you offer bulk orders?',
      answer: 'Absolutely. Contact us for team orders, events, or wholesale pricing.',
    },
    {
      question: 'What if I don\'t like it?',
      answer: 'We work with you on the design preview to make sure it\'s perfect before we make it. Your satisfaction is guaranteed.',
    },
    {
      question: 'What materials do you use?',
      answer: 'High-quality cotton, polyester, and mesh fabrics. Built to last and look good wash after wash.',
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">
          Common Questions
        </h2>
        <p className="text-center text-slate-600 mb-12">
          Everything you need to know about ordering your custom hat.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <h3 className="font-semibold text-slate-900 text-left">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-slate-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}