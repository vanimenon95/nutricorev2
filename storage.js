// NUTRICORE - Storage Module
const Storage = {
  PROFILE_KEY: 'nutricore_profile',
  PLAN_KEY: 'nutricore_plan',
  FAVORITES_KEY: 'nutricore_favorites',
  WATER_KEY: 'nutricore_water',
  GROCERY_KEY: 'nutricore_grocery',
  STREAK_KEY: 'nutricore_streak',
  CUSTOM_MEALS_KEY: 'nutricore_custom_meals',

  saveProfile(profile) {
    localStorage.setItem(this.PROFILE_KEY, JSON.stringify(profile));
  },

  getProfile() {
    return JSON.parse(localStorage.getItem(this.PROFILE_KEY) || 'null');
  },

  savePlan(plan) {
    localStorage.setItem(this.PLAN_KEY, JSON.stringify(plan));
  },

  getPlan() {
    return JSON.parse(localStorage.getItem(this.PLAN_KEY) || 'null');
  },

  getFavorites() {
    return JSON.parse(localStorage.getItem(this.FAVORITES_KEY) || '[]');
  },

  addFavorite(meal) {
    const favs = this.getFavorites();
    if (!favs.find(f => f.id === meal.id)) {
      favs.push(meal);
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favs));
      return true;
    }
    return false;
  },

  removeFavorite(mealId) {
    const favs = this.getFavorites().filter(f => f.id !== mealId);
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favs));
  },

  isFavorite(mealId) {
    return this.getFavorites().some(f => f.id === mealId);
  },

  getWater() {
    const key = this.WATER_KEY + '_' + new Date().toDateString();
    return parseInt(localStorage.getItem(key) || '0');
  },

  setWater(count) {
    const key = this.WATER_KEY + '_' + new Date().toDateString();
    localStorage.setItem(key, count.toString());
  },

  getGroceryChecked() {
    return JSON.parse(localStorage.getItem(this.GROCERY_KEY) || '{}');
  },

  saveGroceryChecked(checked) {
    localStorage.setItem(this.GROCERY_KEY, JSON.stringify(checked));
  },

  getStreak() {
    return JSON.parse(localStorage.getItem(this.STREAK_KEY) || '{"count":0,"lastDate":""}');
  },

  updateStreak() {
    const today = new Date().toDateString();
    const streak = this.getStreak();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (streak.lastDate === today) return streak;
    if (streak.lastDate === yesterday) {
      streak.count++;
    } else {
      streak.count = 1;
    }
    streak.lastDate = today;
    localStorage.setItem(this.STREAK_KEY, JSON.stringify(streak));
    return streak;
  },

  getCustomMeal(dayIndex, mealType) {
    const custom = JSON.parse(localStorage.getItem(this.CUSTOM_MEALS_KEY) || '{}');
    return custom[`${dayIndex}_${mealType}`] || null;
  },

  saveCustomMeal(dayIndex, mealType, meal) {
    const custom = JSON.parse(localStorage.getItem(this.CUSTOM_MEALS_KEY) || '{}');
    custom[`${dayIndex}_${mealType}`] = meal;
    localStorage.setItem(this.CUSTOM_MEALS_KEY, JSON.stringify(custom));
  },

  resetAll() {
    const session = localStorage.getItem('nutricore_session');
    const users = localStorage.getItem('nutricore_users');
    localStorage.clear();
    if (session) localStorage.setItem('nutricore_session', session);
    if (users) localStorage.setItem('nutricore_users', users);
  }
};
