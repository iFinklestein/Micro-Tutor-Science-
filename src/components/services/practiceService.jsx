import { questionBank } from '../data/questionBank';

export class PracticeService {
  getSkillsByGradeBand(gradeBand) {
    const skillMap = {
      'K-2': [
        { id: 'lifesci-basics', label: 'Life Science Basics', description: 'Living things, body parts, and basic needs' },
        { id: 'earthsci-weather', label: 'Earth Science Weather', description: 'Weather, seasons, and water cycle' },
        { id: 'physical-properties', label: 'Physical Properties', description: 'States of matter, magnets, and forces' }
      ],
      '3-5': [
        { id: 'lifesci-habitats', label: 'Life Science Habitats', description: 'Food chains, ecosystems, and adaptations' },
        { id: 'earthsci-systems', label: 'Earth Science Systems', description: 'Rock cycle, climate, and Earth patterns' },
        { id: 'physical-forces', label: 'Physical Forces', description: 'Motion, friction, and simple machines' }
      ],
      '6-8': [
        { id: 'lifesci-cells', label: 'Life Science Cells', description: 'Cell structure, heredity, and DNA' },
        { id: 'earthsci-geology', label: 'Earth Science Geology', description: 'Plate tectonics, layers, and astronomy' },
        { id: 'physical-matter', label: 'Physical Matter', description: 'Atoms, periodic table, and energy' }
      ]
    };
    
    return skillMap[gradeBand] || [];
  }

  getQuestionsBySkillAndBand(skillId, gradeBand) {
    const skillsForBand = this.getSkillsByGradeBand(gradeBand);
    const validSkills = skillsForBand.map(s => s.id);
    
    if (skillId === 'mixed') {
      return questionBank.filter(q => validSkills.includes(q.skillId));
    }
    
    return questionBank.filter(q => q.skillId === skillId);
  }

  selectNextQuestion(skillId, gradeBand, currentLevel = 'med', recentQuestions = []) {
    const availableQuestions = this.getQuestionsBySkillAndBand(skillId, gradeBand)
      .filter(q => q.level === currentLevel)
      .filter(q => !recentQuestions.includes(q.id));
    
    if (availableQuestions.length === 0) {
      // Fall back to any level if none available at current level
      const allQuestions = this.getQuestionsBySkillAndBand(skillId, gradeBand)
        .filter(q => !recentQuestions.includes(q.id));
      
      if (allQuestions.length === 0) {
        // Reset if we've exhausted all questions
        return this.getQuestionsBySkillAndBand(skillId, gradeBand)[0];
      }
      
      return allQuestions[Math.floor(Math.random() * allQuestions.length)];
    }
    
    return availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  }

  adjustDifficulty(currentLevel, consecutiveCorrect, consecutiveWrong) {
    if (consecutiveCorrect >= 3 && currentLevel === 'easy') {
      return 'med';
    }
    if (consecutiveCorrect >= 3 && currentLevel === 'med') {
      return 'hard';
    }
    if (consecutiveWrong >= 2 && currentLevel === 'hard') {
      return 'med';
    }
    if (consecutiveWrong >= 2 && currentLevel === 'med') {
      return 'easy';
    }
    
    return currentLevel;
  }

  checkAnswer(question, userAnswer) {
    const correct = question.correctAnswer.toLowerCase().trim();
    const user = userAnswer.toLowerCase().trim();
    
    return correct === user;
  }

  shuffleChoices(choices) {
    const shuffled = [...choices];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

export const practiceService = new PracticeService();