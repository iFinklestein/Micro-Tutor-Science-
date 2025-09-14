import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Practice() {
  const nav = useNavigate();
  const [selectedChoice, setSelectedChoice] = useState('');
  const [showResult, setShowResult] = useState(false);

  const sampleQuestion = {
    prompt: 'Which is a living thing?',
    choices: ['Rock', 'Tree', 'Car', 'Cloud'],
    correctAnswer: 'Tree'
  };

  const submitAnswer = () => {
    if (!selectedChoice) return;
    setShowResult(true);
  };

  const nextQuestion = () => {
    setSelectedChoice('');
    setShowResult(false);
  };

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
          <h1 className="text-3xl font-bold">Practice Mode</h1>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-xl text-slate-100 mb-6">{sampleQuestion.prompt}</h2>
          
          <div className="space-y-3 mb-6">
            {sampleQuestion.choices.map((choice, index) => (
              <button
                key={index}
                onClick={() => setSelectedChoice(choice)}
                disabled={showResult}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedChoice === choice
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                } ${showResult && choice === sampleQuestion.correctAnswer
                    ? 'border-green-500 bg-green-500/10'
                    : ''
                } ${showResult && selectedChoice === choice && choice !== sampleQuestion.correctAnswer
                    ? 'border-red-500 bg-red-500/10'
                    : ''
                }`}
              >
                {choice}
              </button>
            ))}
          </div>

          {showResult && (
            <div className={`p-4 rounded-lg mb-4 ${
              selectedChoice === sampleQuestion.correctAnswer ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'
            }`}>
              <p className={selectedChoice === sampleQuestion.correctAnswer ? 'text-green-400' : 'text-red-400'}>
                {selectedChoice === sampleQuestion.correctAnswer ? 'Correct!' : 'Incorrect.'}
                {selectedChoice !== sampleQuestion.correctAnswer && ` The correct answer is: ${sampleQuestion.correctAnswer}`}
              </p>
            </div>
          )}

          <div className="flex gap-4">
            {!showResult ? (
              <button
                onClick={submitAnswer}
                disabled={!selectedChoice}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 px-6 py-2 rounded text-white"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded text-white"
              >
                Next Question
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}