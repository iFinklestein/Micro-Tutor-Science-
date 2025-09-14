import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Skills() {
  const nav = useNavigate();

  const skillCategories = [
    { id: 'lifesci-basics', name: 'Life Science Basics', grade: 'K-2', description: 'Living things, body parts, and basic needs' },
    { id: 'earthsci-weather', name: 'Earth Science Weather', grade: 'K-2', description: 'Weather, seasons, and water cycle' },
    { id: 'physical-properties', name: 'Physical Properties', grade: 'K-2', description: 'States of matter, magnets, and forces' },
    { id: 'lifesci-habitats', name: 'Life Science Habitats', grade: '3-5', description: 'Food chains, ecosystems, and adaptations' },
    { id: 'earthsci-systems', name: 'Earth Science Systems', grade: '3-5', description: 'Rock cycle, climate, and Earth patterns' },
    { id: 'lifesci-cells', name: 'Life Science Cells', grade: '6-8', description: 'Cell structure, heredity, and DNA' }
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
                  onClick={() => nav(`/practice?skillId=${skill.id}`)}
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