import React from 'react';

export default function Hook() {
  return (
    // Replaced bg-gray-900 with branded dark blue
    <div className="bg-indigo-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You use ChatGPT to write faster.
          </h2>
          <p className="mt-6 text-2xl leading-8 text-gray-300">
            But the output sounds... robotic. Generic.
            <br />
            <span className="font-bold text-white">
              Nothing like YOU.
            </span>
          </p>
          <p className="mt-8 text-xl leading-8 text-gray-300">
            So you spend 30 minutes editing every draft to sound human again.
          </p>
          <p className="mt-4 text-xl font-bold leading-8 text-indigo-400"> {/* Changed from yellow to indigo-400 */}
            That defeats the whole purpose of using AI.
          </p>
        </div>
      </div>
    </div>
  );
}