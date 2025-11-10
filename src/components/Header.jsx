import React from 'react';

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        className="flex items-center justify-between p-6 lg:px-8 max-w-7xl mx-auto"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">ScriptPolish</span>
            {/* You can put your logo here */}
            <span className="text-xl font-bold text-gray-900">
              ScriptPolish
            </span>
          </a>
        </div>
        {/*
          FIX: Removed the duplicate "Join Waitlist" link
          per the senior dev's review.
        */}
      </nav>
    </header>
  );
}