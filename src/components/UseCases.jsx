import React from 'react';

// ... (const personas array is unchanged) ...
const personas = [
  {
    emoji: '💼',
    name: 'Sales Teams',
    description: "Clone your top rep's email style across your entire team.",
    testimonial:
      '"Our response rates increased 35% in 2 weeks."',
    author: '— Mike, Sales Director',
  },
  {
    emoji: '📱',
    name: 'Content Creators',
    description: 'Keep your YouTube, blog, and social media voice consistent.',
    testimonial:
      '"I cut my editing time from 2 hours to 15 minutes."',
    author: '— Sarah, YouTube Creator (180K subs)',
  },
  {
    emoji: '🛍️',
    name: 'E-commerce Stores',
    description: 'Generate 500 product descriptions in your brand voice.',
    testimonial:
      '"Did this in one afternoon. Conversion stayed high."',
    author: '— Tom, Shopify Store Owner',
  },
  {
    emoji: '👔',
    name: 'Executives',
    description: 'Maintain your LinkedIn personal brand voice, 10x faster.',
    testimonial:
      '"I post 3x/week now in 10 minutes each."',
    author: '— Jennifer, CEO',
  },
];


export default function UseCases() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Who Is This For?
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Perfect for anyone who wants to scale their voice
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          {/* RESPONSIVENESS FIX: Added grid-cols-1 */}
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {personas.map((persona) => (
              <div key={persona.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-2xl font-semibold leading-7 text-gray-900">
                  <span className="text-3xl">{persona.emoji}</span>
                  {persona.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{persona.description}</p>
                  <blockquote className="mt-6 border-l-4 border-indigo-600 pl-4 italic text-gray-800">
                    <p>{persona.testimonial}</p>
                    <cite className="mt-2 block not-italic font-semibold">
                      {persona.author}
                    </cite>
                  </blockquote>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}