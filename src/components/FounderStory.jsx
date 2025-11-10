import React from 'react';
import { LockClosedIcon, CommandLineIcon, HeartIcon } from '@heroicons/react/24/solid';

const badges = [
  {
    name: 'Your writing is private',
    description: 'Your voice profile is yours. We never share it or use it to train other models.',
    icon: LockClosedIcon,
  },
  {
    name: 'Built on world-class AI',
    description: 'We use the latest models (like Claude 3 and GPT-4) to ensure the highest quality rewrites.',
    icon: CommandLineIcon,
  },
  {
    name: 'Built by a creator',
    description: 'This tool was built to solve a real problem, not just by a faceless company.',
    icon: HeartIcon,
  },
]

export default function FounderStory() {
  return (
    <div className="bg-indigo-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg">
              <h2 className="text-base font-semibold leading-7 text-indigo-400">
                Our Story
              </h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built by a user, for users.
              </p>
              <p className="mt-6 text-lg leading-8 text-indigo-200">
                I'm a [content creator / developer / your background] who 
                got tired of spending hours editing AI drafts.
                I built ScriptPolish because I wanted AI that sounds 
                like ME, not a generic bot. This tool is built to
                solve the *real* problem with AI writing.
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-indigo-200 lg:max-w-none">
                {badges.map((badge) => (
                  <div key={badge.name} className="relative pl-9">
                    <dt className="inline font-semibold text-white">
                      <badge.icon className="absolute left-1 top-1 h-5 w-5 text-indigo-400" aria-hidden="true" />
                      {badge.name}
                    </dt>
                    <dd className="inline">: {badge.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          {/*
            THIS IS THE FIX:
            I've replaced the placeholder 'src' with your new image URL.
          */}
          <img
            src="https://i.ibb.co/7tCGP0yQ/Orange-And-Red-Modern-Minimalist-The-Most-Attractive-You-Tube-Banner.png"
            alt="Founder of ScriptPolish"
            className="w-[30rem] max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-[40rem] md:-ml-4 lg:-ml-0"
            width={2432}
            height={1442}
          />
        </div>
      </div>
    </div>
  );
}