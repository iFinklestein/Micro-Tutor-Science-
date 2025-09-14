import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const nav = useNavigate();

  return (
    <div className="p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Micro Tutor — Science
        </h1>
        <p className="text-xl text-slate-400">Master science concepts for grades K-8</p>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Practice</h3>
            <p className="text-slate-400 mb-4">Answer science questions and improve your knowledge</p>
            <button 
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => nav('/practice')}
            >
              Start Practice
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Review</h3>
            <p className="text-slate-400 mb-4">Reinforce concepts with spaced repetition</p>
            <button 
              className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => nav('/review')}
            >
              Start Review
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Skills</h3>
            <p className="text-slate-400 mb-4">Track your mastery across science topics</p>
            <button 
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => nav('/skills')}
            >
              View Skills
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Achievements</h3>
            <p className="text-slate-400 mb-4">Earn badges for your accomplishments</p>
            <button 
              className="bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => nav('/achievements')}
            >
              View Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}