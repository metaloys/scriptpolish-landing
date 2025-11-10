import React from 'react';

// ... (const testimonials array is unchanged) ...
const testimonials = [
  {
    body: "This is exactly what I've been looking for. ChatGPT is great but doesn't sound like me.",
    author: {
      name: 'Alex R.',
      handle: 'Content Marketer',
    },
  },
  {
    body: 'If this works as described, it"s a game-changer for our sales team.',
    author: {
      name: 'Marcus T.',
      handle: 'VP Sales',
    },
  },
  {
    body: 'Finally someone solving the REAL problem with AI. The "last mile" of editing is the worst.',
    author: {
      name: 'Priya K.',
      handle: 'Freelance Writer',
    },
  },
];

export default function SocialProof() {
  return (
    // COLOR FIX: Changed from bg-gray-900 to bg-indigo-900
    <div className="bg-indigo-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-400">
            Join 370+ on the waitlist
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Here's what they're saying...
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl lg:mx-0 lg:max-w-none">
          {/* RESPONSIVENESS FIX: Added grid-cols-1 */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author.handle}
                className="flex flex-col gap-y-4 rounded-2xl bg-white/5 p-8"
              >
                <div className="text-base leading-7 text-gray-300">
                  <p>"{testimonial.body}"</p>
                </div>
                <div className="flex items-center gap-x-3">
                  <div className="font-semibold text-white">
                    {testimonial.author.name}
                  </div>
                  <div className="text-gray-400">
                    | {testimonial.author.handle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}