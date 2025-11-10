import React from 'react';
import { XCircleIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

const beforeItems = [
  'AI text sounds robotic',
  '30+ min editing every draft',
  'Inconsistent voice across team',
  "Can't scale personal brand",
];

const afterItems = [
  'Sounds exactly like you',
  '2 minutes from draft to done',
  'Entire team uses same voice',
  '10x your content output',
];

export default function Transformation() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            The Transformation
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Stop editing. Start publishing.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          {/* RESPONSIVENESS FIX: Added grid-cols-1 */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
            {/* Before */}
            <div className="rounded-2xl bg-gray-50 p-8 ring-1 ring-inset ring-gray-900/10">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                Before ScriptPolish
              </h3>
              <ul role="list" className="mt-8 space-y-4">
                {beforeItems.map((item) => (
                  <li key={item} className="flex gap-x-3">
                    {/* COLOR FIX: Changed from text-red-500 to text-gray-500 */}
                    <XCircleIcon
                      className="h-6 w-5 flex-none text-gray-500" 
                      aria-hidden="true"
                    />
                    <span className="text-base leading-7 text-gray-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-2xl bg-white p-8 ring-2 ring-indigo-600">
              <h3 className="text-2xl font-bold tracking-tight text-indigo-600">
                After ScriptPolish
              </h3>
              <ul role="list" className="mt-8 space-y-4">
                {afterItems.map((item) => (
                  <li key={item} className="flex gap-x-3">
                    {/* COLOR FIX: Changed from text-green-500 to text-indigo-600 */}
                    <CheckCircleIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    <span className="text-base font-semibold leading-7 text-gray-900">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}