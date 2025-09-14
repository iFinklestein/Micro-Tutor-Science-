import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Achievements() {
  const nav = useNavigate();

  const badges = [
    { id: 'first100', name: 'First Century', description: 'Answer 100 questions correctly', icon: '💯', unlocked: false },
    { id: 'perfectTen', name: 'Perfect Ten', description: 'Get 10 correct answers in a row', icon: '🔥', unlocked: false },
    { id: 'weekWarrior', name: 'Week Warrior', description: 'Meet your daily goal for 7 days straight', icon: '🏆', unlocked: false },
    { id: 'scienceWhiz', name: 'Science Whiz', description: 'Master 50 hard-level questions', icon: '🧪', unlocked: false }
  ];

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
          <h1 className="text-3xl font-bold">Achievements</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge) => (
            <div 
              key={badge.id} 
              className={`border rounded-lg p-6 ${
                badge.unlocked 
                  ? 'bg-slate-800 border-yellow-500' 
                  : 'bg-slate-800/50 border-slate-700'
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-2 grayscale">{badge.icon}</div>
                <h3 className={`text-xl font-semibold mb-2 ${badge.unlocked ? 'text-yellow-400' : 'text-slate-400'}`}>
                  {badge.name}
                </h3>
                <p className="text-slate-400 text-sm">{badge.description}</p>
                {!badge.unlocked && (
                  <p className="text-slate-500 text-xs mt-2">Not yet unlocked</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {badges.every(b => !b.unlocked) && (
          <div className="text-center mt-8">
            <p className="text-slate-400 mb-4">Complete some practice questions to start earning achievements!</p>
            <button 
              onClick={() => nav('/practice')}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white"
            >
              Start Practice
            </button>
          </div>
        )}
      </div>
    </div>
  );
}