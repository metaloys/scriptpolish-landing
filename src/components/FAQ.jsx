import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/solid';

const faqs = [
  {
    id: 1,
    question: "What is a 'voice profile'?",
    answer:
      "A 'voice profile' is your unique writing style, captured by our AI. You train it by providing 3-5 examples of your best writing (like blog posts, emails, or scripts). ScriptPolish then analyzes your tone, vocabulary, and sentence structure to create a model of how you write.",
  },
  {
    id: 2,
    question: 'How much text do I need to train my voice?',
    answer:
      'Not much! You can create a great starting profile with just 3-5 writing samples. The more examples you provide, the more accurately the AI will capture your style, but you can get started in just a few minutes.',
  },
  {
    id: 3,
    question: 'What platforms will it work with?',
    answer:
      'Our goal is to be everywhere you write. We are planning a web editor and a browser extension that will work with popular platforms like Gmail, LinkedIn, and Medium. We"ll be asking our Discord community for feedback on which integrations to build first.',
  },
  {
    id: 4,
    question: 'When do you plan to launch?',
    answer:
      'We are currently building the product based on feedback from our early-adopter community. We are aiming for a private beta launch in the coming months. Join the waitlist and our Discord to be the first to get access!',
  },
];

export default function FAQ() {
  // State to track which FAQ item is open. null means all are closed.
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    // If the one clicked is already open, close it.
    if (openId === id) {
      setOpenId(null);
    } else {
      // Otherwise, open the new one.
      setOpenId(id);
    }
  };

  return (
    <div className="bg-gray-50 py-24 sm:py-32" id="faq">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Got Questions?
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently asked questions
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <dl className="space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="pt-6"
              >
                <dt>
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="flex w-full items-start justify-between text-left text-gray-900"
                  >
                    <span className="text-lg font-semibold leading-7">
                      {faq.question}
                    </span>
                    <span className="ml-6 flex h-7 items-center">
                      {openId === faq.id ? (
                        <MinusIcon className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <PlusIcon className="h-6 w-6" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </dt>
                {/* This is the collapsible panel */}
                {openId === faq.id && (
                  <dd className="mt-4 pr-12">
                    <p className="text-base leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}