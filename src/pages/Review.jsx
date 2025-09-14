import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Review() {
  const nav = useNavigate();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => nav('/')}
            className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-white"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold">Review Mode</h1>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center">
          <h2 className="text-xl text-slate-100 mb-4">No reviews due yet</h2>
          <p className="text-slate-400 mb-6">
            Complete some practice questions first, then incorrect answers will appear here for review.
          </p>
          <button 
            onClick={() => nav('/practice')}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white"
          >
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
}