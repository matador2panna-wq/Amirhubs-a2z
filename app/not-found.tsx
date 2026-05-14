import React from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-neutral-200 p-8 text-center shadow-sm">
        <h1 className="text-6xl font-black text-neutral-900 mb-4 tracking-tighter">404</h1>
        <p className="text-neutral-500 font-medium mb-8">
          The tool you are looking for has been moved or doesn't exist.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-neutral-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-neutral-800 transition-all hover:scale-105"
        >
          <Home className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
