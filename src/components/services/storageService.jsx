
// Simple localStorage-based storage service
class StorageService {
  constructor() {
    this.isInitialized = false;
  }

  async init() {
    if (this.isInitialized) return;
    
    // Initialize default data if not exists
    if (!localStorage.getItem('science-userPrefs')) {
      await this.setUserPrefs({
        dailyGoal: 20,
        gradeBand: '3-5'
      });
    }

    if (!localStorage.getItem('science-attempts')) {
      localStorage.setItem('science-attempts', JSON.stringify([]));
    }

    this.isInitialized = true;
  }

  // User Preferences
  async getUserPrefs() {
    const data = localStorage.getItem('science-userPrefs');
    return data ? JSON.parse(data) : {
      dailyGoal: 20,
      gradeBand: '3-5'
    };
  }

  async setUserPrefs(prefs) {
    localStorage.setItem('science-userPrefs', JSON.stringify(prefs));
  }

  async updatePrefs(partialPrefs) {
    const currentPrefs = await this.getUserPrefs();
    const newPrefs = { ...currentPrefs, ...partialPrefs };
    await this.setUserPrefs(newPrefs);
  }

  // Attempts
  async getAttempts() {
    const data = localStorage.getItem('science-attempts');
    return data ? JSON.parse(data) : [];
  }

  async saveAttempt(attempt) {
    const attempts = await this.getAttempts();
    const newAttempt = {
      ...attempt,
      ts: Date.now(),
      id: Date.now() + Math.random()
    };
    attempts.push(newAttempt);
    localStorage.setItem('science-attempts', JSON.stringify(attempts));
    
    // Trigger stats update event
    window.dispatchEvent(new CustomEvent('attempt:saved'));
    return newAttempt;
  }

  // Stats calculation
  async getStats() {
    const attempts = await this.getAttempts();
    const prefs = await this.getUserPrefs();
    const today = new Date().toDateString();
    
    const attemptsToday = attempts.filter(a => 
      new Date(a.ts).toDateString() === today
    ).length;

    const correctToday = attempts.filter(a => 
      new Date(a.ts).toDateString() === today && a.correct
    ).length;

    return {
      dailyGoal: prefs.dailyGoal,
      attemptsToday: Math.min(attemptsToday, prefs.dailyGoal),
      totalAttempts: attempts.length,
      accuracyToday: attemptsToday > 0 ? Math.round((correctToday / attemptsToday) * 100) : 0
    };
  }
}

export const storageService = new StorageService();
