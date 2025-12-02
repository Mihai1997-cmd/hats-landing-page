import { useState } from 'react';
import { Upload, Lightbulb } from 'lucide-react';

export function Customizer() {
  const [hatStyle, setHatStyle] = useState('trucker');
  const [hatColor, setHatColor] = useState('black');
  const [fontStyle, setFontStyle] = useState('classic');
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');

  const colors = [
    { name: 'Black', value: 'black', bg: 'bg-black' },
    { name: 'White', value: 'white', bg: 'bg-white border-2 border-slate-300' },
    { name: 'Navy', value: 'navy', bg: 'bg-blue-900' },
    { name: 'Gray', value: 'gray', bg: 'bg-slate-500' },
    { name: 'Pink', value: 'pink', bg: 'bg-pink-500' },
    { name: 'Olive', value: 'olive', bg: 'bg-green-800' },
    { name: 'Red', value: 'red', bg: 'bg-red-600' },
    { name: 'Cream', value: 'cream', bg: 'bg-yellow-50 border-2 border-slate-300' },
  ];

  const fonts = [
    'Classic Block',
    'Script',
    'Modern Sans',
    'Vintage Serif',
    'Bold Athletic',
    'Handwritten',
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-slate-900">
          Build Your Hat
        </h2>
        <p className="text-slate-600 mb-12 text-lg">
          Customize every detail exactly how you want it.
        </p>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-8">
            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Hat Style
              </label>
              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 border-slate-200 rounded-lg cursor-pointer hover:border-blue-400 transition-colors" style={{borderColor: hatStyle === 'trucker' ? '#2563eb' : undefined}}>
                  <input
                    type="radio"
                    name="style"
                    value="trucker"
                    checked={hatStyle === 'trucker'}
                    onChange={(e) => setHatStyle(e.target.value)}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <span className="ml-3 font-medium">Trucker Hat (mesh back)</span>
                </label>
                <label className="flex items-center p-4 border-2 border-slate-200 rounded-lg cursor-pointer hover:border-blue-400 transition-colors" style={{borderColor: hatStyle === 'baseball' ? '#2563eb' : undefined}}>
                  <input
                    type="radio"
                    name="style"
                    value="baseball"
                    checked={hatStyle === 'baseball'}
                    onChange={(e) => setHatStyle(e.target.value)}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <span className="ml-3 font-medium">Baseball Cap (solid back)</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Hat Color
              </label>
              <div className="grid grid-cols-4 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setHatColor(color.value)}
                    className={`h-12 rounded-lg transition-all border-2 ${color.bg} ${
                      hatColor === color.value
                        ? 'ring-4 ring-blue-400 ring-offset-2'
                        : 'border-slate-300'
                    }`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Font Style
              </label>
              <select
                value={fontStyle}
                onChange={(e) => setFontStyle(e.target.value)}
                className="w-full p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none"
              >
                {fonts.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Your Text
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, 25))}
                placeholder="Enter text for your hat (up to 25 characters)"
                maxLength={25}
                className="w-full p-4 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none text-lg"
              />
              <p className="text-sm text-slate-500 mt-2">
                {text.length}/25 characters
              </p>
            </div>

            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Upload Your Design (Optional)
              </label>
              <button className="w-full p-8 border-2 border-dashed border-slate-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors flex flex-col items-center justify-center">
                <Upload className="w-8 h-8 text-slate-400 mb-2" />
                <span className="font-medium text-slate-700">Add logo, image, or inspiration photo</span>
              </button>
            </div>

            <div>
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Design Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe your idea or leave us notes about colors, placement, vibe, etc."
                rows={4}
                className="w-full p-4 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none resize-none"
              />
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
              <div className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Not sure what to design?
                  </p>
                  <p className="text-slate-600 text-sm mt-1">
                    Tell us your idea and we'll create it for you. We'll send you a preview before we make it.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl p-8 h-fit sticky top-20">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Your Hat Preview
            </h3>
            <div className="bg-white rounded-lg p-6 mb-6 aspect-square flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">👒</div>
              <div className="text-center">
                <p className="text-sm text-slate-500 mb-2">
                  {hatColor === 'white' ? 'White' : hatColor === 'cream' ? 'Cream' : hatColor.charAt(0).toUpperCase() + hatColor.slice(1)} {hatStyle === 'trucker' ? 'Trucker' : 'Baseball'} Cap
                </p>
                <p className="text-lg font-semibold text-slate-900">
                  {text || 'Your text here'}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Font: {fontStyle}
                </p>
              </div>
            </div>
            <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
              Add to Cart — $39
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}