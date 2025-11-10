import React from 'react';

const steps = [
  {
    name: '1. Upload 3 samples of YOUR writing',
    description:
      '(Could be emails, posts, articles)',
    emoji: '📝',
  },
  {
    name: '2. AI learns YOUR voice in 2 minutes',
    description:
      '(Analyzes your tone, style, rhythm, patterns)',
    emoji: '🧠',
  },
  {
    name: '3. Paste any AI-generated draft',
    description:
      '(Get it rewritten in YOUR voice instantly)',
    emoji: '✨',
  },
];

export default function HowItWorks() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What if AI could write exactly like YOU?
          </h2>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Not just "human-like."
            <br />
            But YOUR specific voice. YOUR patterns. YOUR style.
          </p>
          <p className="mt-8 text-base font-semibold leading-7 text-indigo-600">
            Here's how ScriptPolish works
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {steps.map((step) => (
              <div key={step.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                    <span className="text-xl">{step.emoji}</span>
                  </div>
                  {step.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  {step.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}