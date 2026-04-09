// NUTRICORE - Diet Calculation & Plan Generation Module
const Diet = {
  calcBMI(weight, height) {
    const h = height / 100;
    return (weight / (h * h)).toFixed(1);
  },

  getBMICategory(bmi) {
    if (bmi < 18.5) return { label: 'Underweight', color: '#74b9ff', icon: '📉' };
    if (bmi < 25) return { label: 'Normal', color: '#55efc4', icon: '✅' };
    if (bmi < 30) return { label: 'Overweight', color: '#ffeaa7', icon: '⚠️' };
    return { label: 'Obese', color: '#ff7675', icon: '🔴' };
  },

  calcBMR(weight, height, age, gender) {
    if (gender === 'male') {
      return Math.round(88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age));
    } else {
      return Math.round(447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age));
    }
  },

  calcTDEE(bmr, activityLevel) {
    const factors = { low: 1.2, moderate: 1.55, high: 1.725 };
    return Math.round(bmr * (factors[activityLevel] || 1.2));
  },

  getCalorieRange(goal, tdee) {
    if (goal === 'weight_loss') return { min: 1200, max: 1500, label: 'Weight Loss' };
    if (goal === 'muscle_gain') return { min: 2000, max: 2800, label: 'Muscle Gain' };
    return { min: Math.round(tdee * 0.9), max: Math.round(tdee * 1.1), label: 'Maintenance' };
  },

  getProteinNeeds(weight, goal) {
    const factor = goal === 'muscle_gain' ? 2.0 : goal === 'weight_loss' ? 1.6 : 1.2;
    return Math.round(weight * factor);
  },

  filterMeals(dietType, mealType, mood) {
    let meals = MEALS_DATA.filter(m => m.type === mealType);
    if (dietType === 'vegan') meals = meals.filter(m => m.diet === 'vegan');
    else if (dietType === 'veg') meals = meals.filter(m => m.diet === 'veg' || m.diet === 'vegan');
    // mood filtering
    if (mood === 'stressed') meals = meals.filter(m => m.category === 'comfort' || m.category === 'balanced');
    else if (mood === 'energetic') meals = meals.filter(m => m.category === 'protein' || m.category === 'balanced');
    else if (mood === 'tired') meals = meals.filter(m => parseInt(m.prep_time) <= 15 || m.category === 'light');
    if (meals.length === 0) meals = MEALS_DATA.filter(m => m.type === mealType);
    return meals;
  },

  pickRandom(arr, exclude = []) {
    const available = arr.filter(m => !exclude.includes(m.id));
    if (available.length === 0) return arr[Math.floor(Math.random() * arr.length)];
    return available[Math.floor(Math.random() * available.length)];
  },

  generatePlan(profile) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const plan = [];
    const usedIds = { breakfast: [], lunch: [], dinner: [], snack: [] };

    for (let i = 0; i < 7; i++) {
      const breakfast = this.pickRandom(this.filterMeals(profile.diet, 'breakfast', profile.mood), usedIds.breakfast);
      const lunch = this.pickRandom(this.filterMeals(profile.diet, 'lunch', profile.mood), usedIds.lunch);
      const dinner = this.pickRandom(this.filterMeals(profile.diet, 'dinner', profile.mood), usedIds.dinner);
      const snack = this.pickRandom(this.filterMeals(profile.diet, 'snack', profile.mood), usedIds.snack);

      usedIds.breakfast.push(breakfast.id);
      usedIds.lunch.push(lunch.id);
      usedIds.dinner.push(dinner.id);
      usedIds.snack.push(snack.id);

      const totalCal = breakfast.calories + lunch.calories + dinner.calories + snack.calories;
      plan.push({ day: days[i], dayIndex: i, breakfast, lunch, dinner, snack, totalCalories: totalCal });
    }
    return plan;
  },

  getAlternatives(mealType, dietType, currentId) {
    let meals = MEALS_DATA.filter(m => m.type === mealType && m.id !== currentId);
    if (dietType === 'vegan') meals = meals.filter(m => m.diet === 'vegan');
    else if (dietType === 'veg') meals = meals.filter(m => m.diet === 'veg' || m.diet === 'vegan');
    return meals.slice(0, 6);
  }
};
