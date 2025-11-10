import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

// --- CONFIGURATION ---
const DISCORD_INVITE_LINK = 'https://discord.gg/your-invite-code';
// -------------------

// --- Survey Data ---
const useCaseOptions = [
  'Content creation (blog, social media)',
  'Sales emails',
  'Product descriptions',
  'LinkedIn posts',
  'Proposals/pitches',
];
const frequencyOptions = [
  'Daily',
  '3-5x per week',
  '1-2x per week',
  'Few times per month',
];
const payOptions = [
  'Yes, definitely',
  'Yes, probably',
  'Maybe',
  'No',
];
// -------------------

// ... (Checkbox and RadioButton helper components are unchanged) ...
function Checkbox({ label, value, checked, onChange }) {
  return (
    <label className="flex items-center space-x-3 p-3 rounded-md bg-gray-100/50 ring-1 ring-gray-200 hover:ring-indigo-500 cursor-pointer">
      <input
        type="checkbox"
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 rounded text-indigo-600 border-gray-300 focus:ring-indigo-500"
      />
      <span className="text-gray-900">{label}</span>
    </label>
  );
}
function RadioButton({ label, value, name, checked, onChange }) {
  return (
    <label className="flex items-center space-x-3 p-3 rounded-md bg-gray-100/50 ring-1 ring-gray-200 hover:ring-indigo-500 cursor-pointer">
      <input
        type="radio"
        value={value}
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 text-indigo-600 border-gray-300 focus:ring-indigo-500"
      />
      <span className="text-gray-900">{label}</span>
    </label>
  );
}


export default function ThankYou() {
  // THE FIX IS HERE: We now get the 'token', not the 'uid'
  const [token, setToken] = useState(null);
  
  const [selectedUseCases, setSelectedUseCases] = useState([]);
  const [frequency, setFrequency] = useState('');
  const [wouldPay, setWouldPay] = useState('');
  const [biggestConcern, setBiggestConcern] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // 1. Get the SECURE TOKEN from the URL on page load
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const surveyToken = params.get('token'); // <-- Changed from 'uid'
    if (surveyToken) {
      setToken(surveyToken);
    } else {
      setError('Invalid or missing survey token. Please sign up again.');
    }
  }, [location]);

  // 2. Handle Checkbox changes (unchanged)
  const handleUseCaseChange = (e) => {
    // ... (unchanged)
    const { value, checked } = e.target;
    if (checked) {
      setSelectedUseCases((prev) => [...prev, value]);
    } else {
      setSelectedUseCases((prev) => prev.filter((item) => item !== value));
    }
  };

  // 3. Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return; // Can't submit without a token

    setIsLoading(true);
    setError(null);

    try {
      // 4. Call our secure survey function
      const { error } = await supabase.functions.invoke('submit-survey', {
        body: {
          token: token, // <-- Send the token, not the user ID
          useCase: selectedUseCases,
          frequency: frequency,
          wouldPay: wouldPay,
          biggestConcern: biggestConcern,
        },
      });

      if (error) throw new Error(error.message);

      // 5. Success! Redirect to Discord
      window.location.href = DISCORD_INVITE_LINK;

    } catch (err) {
      console.error('Error submitting survey:', err);
      setError(
        err.message || 'An error occurred. Please try again.'
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="relative isolate min-h-screen bg-white px-6 py-24 sm:py-32 lg:px-8">
      {/* Background Gradient (unchanged) */}
      <div className="absolute inset-x-0 -top-40 -z-10 ...">
        {/* ... */}
      </div>

      {/* Form Content */}
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Success! You're on the list.
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          One final step: To help us build the perfect tool for you, please
          answer the 4 quick questions below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-16 max-w-xl sm:mt-20">
        <div className="space-y-12">
          {/* Question 1: Use Case */}
          <div>
            <h2 className="text-base font-semibold leading-7 text-gray-900">
              1. What would you use this for? (Select all that apply)
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {useCaseOptions.map((option) => (
                <Checkbox
                  key={option}
                  label={option}
                  value={option}
                  checked={selectedUseCases.includes(option)}
                  onChange={handleUseCaseChange}
                />
              ))}
            </div>
          </div>
          
          {/* Questions 2, 3, 4 (unchanged) */}
          {/* Question 2: Frequency */}
          <div>
            <h2 className="text-base font-semibold leading-7 text-gray-900">
              2. How often would you use this?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {frequencyOptions.map((option) => (
                <RadioButton
                  key={option}
                  label={option}
                  value={option}
                  name="frequency"
                  checked={frequency === option}
                  onChange={(e) => setFrequency(e.target.value)}
                />
              ))}
            </div>
          </div>

          {/* Question 3: Would Pay */}
          <div>
            <h2 className="text-base font-semibold leading-7 text-gray-900">
              3. Would you pay $29/month for this?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {payOptions.map((option) => (
                <RadioButton
                  key={option}
                  label={option}
                  value={option}
                  name="wouldPay"
                  checked={wouldPay === option}
                  onChange={(e) => setWouldPay(e.target.value)}
                />
              ))}
            </div>
          </div>

          {/* Question 4: Biggest Concern */}
          <div>
            <h2 className="text-base font-semibold leading-7 text-gray-900">
              4. What's your biggest concern with AI writing?
            </h2>
            <div className="mt-6">
              <textarea
                rows={4}
                name="biggestConcern"
                value={biggestConcern}
                onChange={(e) => setBiggestConcern(e.target.value)}
                className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                placeholder="e.g., 'It sounds too generic', 'It makes mistakes', etc."
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-10">
          <button
            type="submit"
            disabled={isLoading || !token} // Disabled if no token
            className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:bg-indigo-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Submitting...' : 'Submit & Join the Discord'}
          </button>
          {error && (
            <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
          )}
        </div>
      </form>
    </div>
  );
}