import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';

const perks = [
  '50% off your first 3 months',
  'Lock in a lifetime discount (never pay full price)',
  'Early access (2 weeks before the public)',
];

export default function Pricing() {
  return (
    <div className="bg-white py-24 sm:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Pricing Preview
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Join the waitlist for a massive discount
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
          We're finalizing pricing based on your survey feedback.
          The expected range is $29-99/month, but waitlist members
          get a special deal.
        </p>

        {/* Waitlist Perks Box */}
        <div className="mx-auto mt-16 max-w-2xl">
          <div className="rounded-3xl bg-indigo-900 p-8 text-center ring-1 ring-inset ring-indigo-900/10 sm:p-10">
            <h3 className="text-2xl font-bold tracking-tight text-white">
              🎁 Waitlist Perks
            </h3>
            <p className="mt-4 text-lg text-indigo-200">
              Sign up today and you'll get:
            </p>
            <ul
              role="list"
              className="mt-8 space-y-3 text-sm leading-6 text-indigo-100"
            >
              {perks.map((perk) => (
                <li key={perk} className="flex gap-x-3">
                  <CheckIcon
                    className="h-6 w-5 flex-none text-white"
                    aria-hidden="true"
                  />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}