
import React, { useState, useEffect } from 'react';
import { storageService } from './components/services/storageService'; // Assuming storageService is in ./components/services

const BuildBadge = () => {
  const buildTime = new Date().toLocaleString();
  return (
    <div className="fixed bottom-4 right-4 text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded z-50">
      Build: Science {buildTime}
    </div>
  );
};

function Dashboard({ setCurrentPage }) {
  const [stats, setStats] = useState({
    dailyGoal: 20,
    attemptsToday: 0,
    correctToday: 0,
    totalAttempts: 0,
    accuracyToday: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      await storageService.init();
      const newStats = await storageService.getStats();
      setStats(newStats);
    };
    
    loadStats();
    
    const handleStatsUpdate = () => loadStats();
    window.addEventListener('attempt:saved', handleStatsUpdate);
    
    return () => {
      window.removeEventListener('attempt:saved', handleStatsUpdate);
    };
  }, []);

  return (
    <div className="p-8">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Micro Tutor — Science
        </h1>
        <p className="text-xl text-slate-400">Master science concepts for grades K-8</p>
      </header>

      {/* Stats Bar */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-400">
                {stats.attemptsToday}/{stats.dailyGoal}
              </div>
              <div className="text-sm text-slate-400">Daily Progress</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {stats.accuracyToday}%
              </div>
              <div className="text-sm text-slate-400">Today's Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">
                {stats.totalAttempts}
              </div>
              <div className="text-sm text-slate-400">Total Attempts</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Practice</h3>
            <p className="text-slate-400 mb-4">Answer science questions and improve your knowledge</p>
            <button 
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => setCurrentPage('practice')}
            >
              Start Practice
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Review</h3>
            <p className="text-slate-400 mb-4">Reinforce concepts with spaced repetition</p>
            <button 
              className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => setCurrentPage('review')}
            >
              Start Review
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Skills</h3>
            <p className="text-slate-400 mb-4">Track your mastery across science topics</p>
            <button 
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => setCurrentPage('skills')}
            >
              View Skills
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">Achievements</h3>
            <p className="text-slate-400 mb-4">Earn badges for your accomplishments</p>
            <button 
              className="bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded text-white font-semibold transition-colors"
              onClick={() => setCurrentPage('achievements')}
            >
              View Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Practice({ setCurrentPage, practiceSkillId, setPracticeSkillId }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState('');
  const [textAnswer, setTextAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const initPractice = async () => {
      await storageService.init();
      const { sampleQuestions } = await import('./components/data/scienceBank'); 
      const prefs = await storageService.getUserPrefs();
      
      // Ensure we use the correct session size
      const targetCount = Math.max(10, Math.min(40, prefs.dailyGoal || 20));
      
      const sessionQuestions = sampleQuestions({
        count: targetCount,
        gradeBand: prefs.gradeBand || '3-5',
        skillId: practiceSkillId || 'mixed'
      });
      
      setQuestions(sessionQuestions);
      setQuestionStartTime(Date.now());
      if (setPracticeSkillId) {
        setPracticeSkillId(null);
      }
    };
    
    initPractice();
  }, [practiceSkillId, setPracticeSkillId]);

  const currentQuestion = questions[currentIndex];
  // Determine if it's a multiple-choice question by checking for choices array
  const isMultipleChoice = currentQuestion?.choices && currentQuestion.choices.length > 0;

  const submitAnswer = async () => {
    if (!currentQuestion) return;
    
    const userAnswer = isMultipleChoice ? selectedChoice : textAnswer.trim();
    if (!userAnswer) return;
    
    // Use lenient matching for text answers
    let correct;
    if (isMultipleChoice) {
      correct = userAnswer === currentQuestion.correctAnswer;
    } else {
      // Import and use lenient matching
      const { isLenientMatch } = await import('./components/utils/answers');
      correct = isLenientMatch(userAnswer, currentQuestion.correctAnswer);
    }
    
    setIsCorrect(correct);
    setShowResult(true);
    
    // Save attempt
    const attempt = {
      qid: currentQuestion.id,
      skillId: currentQuestion.skillId,
      levelAtAttempt: currentQuestion.level,
      answer: userAnswer,
      correct,
      timeMs: Date.now() - questionStartTime
    };
    
    await storageService.saveAttempt(attempt);
    
    // Update session stats
    setSessionStats(prev => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsComplete(true);
      return;
    }
    
    setCurrentIndex(currentIndex + 1);
    setSelectedChoice('');
    setTextAnswer('');
    setShowResult(false);
    setQuestionStartTime(Date.now());
  };

  if (questions.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p className="text-slate-400">Loading questions...</p>
      </div>
    );
  }

  if (isComplete) {
    const accuracy = sessionStats.total > 0 ? Math.round((sessionStats.correct / sessionStats.total) * 100) : 0;
    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-6">Session Complete!</h1>
          
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-400">{sessionStats.correct}</div>
                <div className="text-slate-400">Correct Answers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">{accuracy}%</div>
                <div className="text-slate-400">Accuracy</div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-white font-semibold"
            >
              Back to Dashboard
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded text-white font-semibold"
            >
              Practice Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-white"
          >
            ← Back to Dashboard
          </button>
          <div className="text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-xl text-slate-100 mb-6">{currentQuestion.prompt}</h2>
          
          {isMultipleChoice ? (
            <div className="space-y-3 mb-6">
              {currentQuestion.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedChoice(choice)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedChoice === choice
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                  } ${showResult && choice === currentQuestion.correctAnswer
                      ? 'border-green-500 bg-green-500/10'
                      : ''
                  } ${showResult && selectedChoice === choice && choice !== currentQuestion.correctAnswer
                      ? 'border-red-500 bg-red-500/10'
                      : ''
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          ) : (
            <div className="mb-6">
              <input
                type="text"
                value={textAnswer}
                onChange={(e) => setTextAnswer(e.target.value)}
                disabled={showResult}
                placeholder="Type your answer..."
                className="w-full p-4 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>
          )}

          {showResult && (
            <div className={`p-4 rounded-lg mb-4 ${
              isCorrect ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'
            }`}>
              <p className={isCorrect ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              {!isCorrect && (
                <p className="text-slate-300 mt-1">
                  Correct answer: {currentQuestion.correctAnswer}
                </p>
              )}
              {currentQuestion.explain && (
                <p className="text-slate-300 text-sm mt-2">
                  {currentQuestion.explain}
                </p>
              )}
            </div>
          )}

          <div className="flex gap-4">
            {!showResult ? (
              <button
                onClick={submitAnswer}
                disabled={isMultipleChoice ? !selectedChoice : !textAnswer.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:opacity-50 px-6 py-2 rounded text-white font-semibold"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded text-white font-semibold"
              >
                {currentIndex + 1 >= questions.length ? 'Finish Session' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Review({ setCurrentPage }) {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setCurrentPage('dashboard')}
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
            onClick={() => setCurrentPage('practice')}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white"
          >
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
}

function Skills({ setCurrentPage, setPracticeSkillId }) {
  const skillCategories = [
    { id: 'lifesci-basics', name: 'Life Science Basics', grade: 'K-2', description: 'Living things, body parts, and basic needs' },
    { id: 'earthsci-weather', name: 'Earth Science Weather', grade: 'K-2', description: 'Weather, seasons, and water cycle' },
    { id: 'physical-properties', name: 'Physical Properties', grade: 'K-2', description: 'States of matter, magnets, and forces' },
    { id: 'lifesci-habitats', name: 'Life Science Habitats', grade: '3-5', description: 'Food chains, ecosystems, and adaptations' },
    { id: 'earthsci-systems', name: 'Earth Science Systems', grade: '3-5', description: 'Rock cycle, climate, and Earth patterns' },
    { id: 'lifesci-cells', name: 'Life Science Cells', grade: '6-8', description: 'Cell structure, heredity, and DNA' }
  ];

  const handlePracticeClick = async (skillId) => {
    // No need to update prefs here, just pass the skill to the practice page
    setPracticeSkillId(skillId); // Set the specific skill for the next practice session
    setCurrentPage('practice'); // Navigate to the practice page
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-white"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold">Skills Overview</h1>
        </div>

        <div className="grid gap-4">
          {skillCategories.map((skill) => (
            <div key={skill.id} className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-slate-100 mb-1">{skill.name}</h3>
                  <p className="text-blue-400 text-sm mb-2">Grade {skill.grade}</p>
                  <p className="text-slate-400">{skill.description}</p>
                </div>
                <button 
                  onClick={() => handlePracticeClick(skill.id)}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
                >
                  Practice
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Achievements({ setCurrentPage }) {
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
            onClick={() => setCurrentPage('dashboard')}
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
              onClick={() => setCurrentPage('practice')}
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

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [practiceSkillId, setPracticeSkillId] = useState(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'practice':
        return <Practice setCurrentPage={setCurrentPage} practiceSkillId={practiceSkillId} setPracticeSkillId={setPracticeSkillId} />;
      case 'review':
        return <Review setCurrentPage={setCurrentPage} />;
      case 'skills':
        return <Skills setCurrentPage={setCurrentPage} setPracticeSkillId={setPracticeSkillId} />;
      case 'achievements':
        return <Achievements setCurrentPage={setCurrentPage} />;
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {renderPage()}
      <BuildBadge />
    </div>
  );
}
