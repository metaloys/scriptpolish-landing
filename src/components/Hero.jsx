import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { UserGroupIcon } from '@heroicons/react/24/solid'; // Import new icon

export default function Hero() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Bot trap
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [utmParams, setUtmParams] = useState({});

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setUtmParams({
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
    });
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (honeypot) {
      console.log('Bot detected. Faking success.');
      navigate('/thank-you?token=fake-bot-token');
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke(
        'join-waitlist',
        {
          body: {
            email: email,
            website: honeypot,
            ...utmParams,
          },
        }
      );

      if (error) {
        if (error.context && typeof error.context.json === 'function') {
          const jsonError = await error.context.json();
          throw new Error(jsonError.error); 
        } else {
          throw new Error(error.message);
        }
      }
      
      const token = data.token;
      if (!token) {
        throw new Error('Could not get a survey token. Please try again.');
      }

      navigate(`/thank-you?token=${token}`);

    } catch (err) {
      console.error('Error joining waitlist:', err.message);
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="relative isolate bg-white px-6 pt-24 pb-32 lg:px-8" id="waitlist">
      {/* Background */}
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      {/* NEW HERO LAYOUT (PER SENIOR DEV) */}
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Stop Sounding Like a Robot.
        </h1>
        <h2 className="mt-6 text-lg leading-8 text-gray-600">
          AI that learns YOUR writing style.
          Rewrite any draft to sound exactly like you—in seconds.
        </h2>
        
        {/* Social Proof */}
        <div className="mt-8 flex items-center justify-center gap-x-2">
          <UserGroupIcon className="h-6 w-6 text-gray-500" />
          <span className="text-base font-medium text-gray-700">
            Join 370+ people on the waitlist
          </span>
        </div>

        {/* New Secure React Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md mx-auto mt-8"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              name="email"
              required
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-auto rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 disabled:opacity-50"
              placeholder="Enter your email"
            />
            
            {/* THE HONEYPOT */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:bg-indigo-400"
            >
              {isLoading ? 'Joining...' : 'Join Waitlist →'}
            </button>
          </div>
          
          {/* Real-time Error Message */}
          {error && (
            <p className="mt-4 text-sm font-medium text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
              {error}
            </p>
          )}
        </form>

        {/* Trust Badges */}
        <ul className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-600">
          <li className="flex gap-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-indigo-500 flex-shrink-0">
              <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
            </svg>
            No credit card required
          </li>
          <li className="flex gap-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-indigo-500 flex-shrink-0">
              <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
            </svg>
            50% launch discount
          </li>
          <li className="flex gap-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-indigo-500 flex-shrink-0">
              <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
            </svg>
            Unsubscribe anytime
          </li>
        </ul>
      </div>
    </div>
  );
}