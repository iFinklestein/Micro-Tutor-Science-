export class AchievementService {
  constructor(storageService) {
    this.storage = storageService;
  }

  getBadges() {
    return [
      {
        id: 'first100',
        name: 'First Century',
        description: 'Answer 100 questions correctly',
        icon: '💯',
        requirement: 'Reach 100 total attempts'
      },
      {
        id: 'tenInRow',
        name: 'Perfect Ten',
        description: 'Get 10 correct answers in a row',
        icon: '🔥',
        requirement: 'Streak of 10 correct in one session'
      },
      {
        id: 'sevenDayStreak',
        name: 'Week Warrior',
        description: 'Meet your daily goal for 7 days straight',
        icon: '🏆',
        requirement: 'Maintain 7-day streak'
      },
      {
        id: 'scienceWhiz50',
        name: 'Science Whiz',
        description: 'Master 50 hard-level questions',
        icon: '🧪',
        requirement: 'Answer 50 hard questions correctly'
      },
      {
        id: 'explorer',
        name: 'Science Explorer',
        description: 'Try questions from all skill areas',
        icon: '🔬',
        requirement: 'Answer questions from 6+ different skills'
      },
      {
        id: 'speedDemon',
        name: 'Speed Demon',
        description: 'Answer 20 questions in under 5 minutes',
        icon: '⚡',
        requirement: 'Complete session quickly'
      }
    ];
  }

  async checkAchievements(attempts, streaks) {
    const earned = await this.storage.getAchievements();
    const newBadges = [];

    // First Century - 100 total attempts
    if (!earned.includes('first100') && attempts.length >= 100) {
      await this.storage.addAchievement('first100');
      newBadges.push('first100');
    }

    // Seven Day Streak
    if (!earned.includes('sevenDayStreak') && streaks.currentDays >= 7) {
      await this.storage.addAchievement('sevenDayStreak');
      newBadges.push('sevenDayStreak');
    }

    // Science Whiz - 50 hard questions correct
    const hardCorrect = attempts.filter(a => a.levelAtAttempt === 'hard' && a.correct).length;
    if (!earned.includes('scienceWhiz50') && hardCorrect >= 50) {
      await this.storage.addAchievement('scienceWhiz50');
      newBadges.push('scienceWhiz50');
    }

    // Explorer - questions from 6+ skills
    const uniqueSkills = new Set(attempts.map(a => a.skillId)).size;
    if (!earned.includes('explorer') && uniqueSkills >= 6) {
      await this.storage.addAchievement('explorer');
      newBadges.push('explorer');
    }

    return newBadges;
  }

  async checkSessionAchievements(sessionAttempts) {
    const earned = await this.storage.getAchievements();
    const newBadges = [];

    // Ten in a row - check for 10 consecutive correct
    if (!earned.includes('tenInRow')) {
      let maxStreak = 0;
      let currentStreak = 0;
      
      for (const attempt of sessionAttempts) {
        if (attempt.correct) {
          currentStreak++;
          maxStreak = Math.max(maxStreak, currentStreak);
        } else {
          currentStreak = 0;
        }
      }
      
      if (maxStreak >= 10) {
        await this.storage.addAchievement('tenInRow');
        newBadges.push('tenInRow');
      }
    }

    // Speed Demon - 20 questions in under 5 minutes
    if (!earned.includes('speedDemon') && sessionAttempts.length >= 20) {
      const totalTime = sessionAttempts.reduce((sum, a) => sum + a.timeMs, 0);
      if (totalTime < 5 * 60 * 1000) { // 5 minutes
        await this.storage.addAchievement('speedDemon');
        newBadges.push('speedDemon');
      }
    }

    return newBadges;
  }
}

export const achievementService = new AchievementService();