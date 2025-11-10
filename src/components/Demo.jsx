import React from 'react';
import { ArrowDownIcon } from '@heroicons/react/24/solid';

export default function Demo() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            See it in action
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Same message. Different voice. Yours.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-4xl">
          <div className="rounded-2xl bg-gray-50 p-8 ring-1 ring-inset ring-gray-900/10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Input */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900">
                  ❌ AI-Generated (Generic)
                </h4>
                <blockquote className="mt-4 border-l-4 border-gray-300 pl-4 italic text-gray-600">
                  "Our innovative platform leverages cutting-edge
                  technology to revolutionize the way businesses
                  approach content creation, driving unprecedented
                  efficiency and ROI."
                </blockquote>
              </div>
              
              {/* Output */}
              <div>
                <h4 className="text-lg font-semibold text-indigo-600">
                  ✅ Polished (Your Voice)
                </h4>
                <blockquote className="mt-4 border-l-4 border-indigo-600 pl-4 text-gray-900">
                  "Look, here's the truth: writing content takes 
                  forever. We built a tool that cuts that time by 
                  90%. You keep your voice. We handle the speed."
                </blockquote>
              </div>
            </div>
            
            <div className="flex flex-col items-center mt-8">
              <ArrowDownIcon className="h-6 w-6 text-gray-400" />
              <span className="text-sm font-semibold text-gray-500">
                Polished by ScriptPolish
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}