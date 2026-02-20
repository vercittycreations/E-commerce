'use client';

import { Suspense } from 'react';
import SuccessPageContent from './SuccessPageContent';

export default function SuccessPage() {
  return (
    <Suspense fallback={<SuccessPageLoading />}>
      <SuccessPageContent />
    </Suspense>
  );
}

function SuccessPageLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-16 md:h-20" /> {/* Navbar spacer */}
      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto animate-pulse">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6" />
            <div className="h-10 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto" />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/3" />
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}