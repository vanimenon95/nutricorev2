// NUTRICORE - UI Rendering Module
const UI = {
  // ===================== BODY INSIGHTS =====================
  renderBodyInsights(profile) {
    const bmi = Diet.calcBMI(profile.weight, profile.height);
    const cat = Diet.getBMICategory(parseFloat(bmi));
    const bmr = Diet.calcBMR(profile.weight, profile.height, profile.age, profile.gender);
    const tdee = Diet.calcTDEE(bmr, profile.activity);
    const range = Diet.getCalorieRange(profile.goal, tdee);
    const protein = Diet.getProteinNeeds(profile.weight, profile.goal);

    const el = document.getElementById('bodyInsights');
    if (!el) return;
    el.innerHTML = `
      <div class="insights-grid">
        <div class="insight-card">
          <div class="insight-icon">⚖️</div>
          <div class="insight-value" style="color:${cat.color}">${bmi}</div>
          <div class="insight-label">BMI</div>
          <div class="insight-sub">${cat.icon} ${cat.label}</div>
        </div>
        <div class="insight-card">
          <div class="insight-icon">🔥</div>
          <div class="insight-value">${bmr}</div>
          <div class="insight-label">BMR (kcal)</div>
          <div class="insight-sub">Base metabolic rate</div>
        </div>
        <div class="insight-card">
          <div class="insight-icon">⚡</div>
          <div class="insight-value">${tdee}</div>
          <div class="insight-label">TDEE (kcal)</div>
          <div class="insight-sub">Daily energy need</div>
        </div>
        <div class="insight-card highlight">
          <div class="insight-icon">🎯</div>
          <div class="insight-value">${range.min}–${range.max}</div>
          <div class="insight-label">Target Calories</div>
          <div class="insight-sub">${range.label}</div>
        </div>
        <div class="insight-card">
          <div class="insight-icon">💪</div>
          <div class="insight-value">${protein}g</div>
          <div class="insight-label">Protein/Day</div>
          <div class="insight-sub">Recommended intake</div>
        </div>
      </div>
    `;
  },

  // ===================== WEEKLY PLAN =====================
  renderWeeklyPlan(plan, profile) {
    const container = document.getElementById('weeklyPlan');
    if (!container) return;

    const range = Diet.getCalorieRange(profile.goal, Diet.calcTDEE(
      Diet.calcBMR(profile.weight, profile.height, profile.age, profile.gender), profile.activity
    ));
    const target = (range.min + range.max) / 2;

    container.innerHTML = plan.map(day => {
      const customB = Storage.getCustomMeal(day.dayIndex, 'breakfast') || day.breakfast;
      const customL = Storage.getCustomMeal(day.dayIndex, 'lunch') || day.lunch;
      const customD = Storage.getCustomMeal(day.dayIndex, 'dinner') || day.dinner;
      const customS = Storage.getCustomMeal(day.dayIndex, 'snack') || day.snack;
      const total = customB.calories + customL.calories + customD.calories + customS.calories;
      const pct = Math.min(100, Math.round((total / target) * 100));
      const barColor = pct > 110 ? '#ff7675' : pct >= 90 ? '#55efc4' : '#74b9ff';

      return `
        <div class="day-card" id="day-${day.dayIndex}">
          <div class="day-header">
            <span class="day-name">${day.day}</span>
            <span class="day-cals">${total} kcal</span>
          </div>
          <div class="cal-progress">
            <div class="cal-bar" style="width:${pct}%;background:${barColor}"></div>
          </div>
          <div class="meals-grid">
            ${this.mealCard(customB, 'breakfast', day.dayIndex, profile.diet)}
            ${this.mealCard(customL, 'lunch', day.dayIndex, profile.diet)}
            ${this.mealCard(customD, 'dinner', day.dayIndex, profile.diet)}
            ${this.mealCard(customS, 'snack', day.dayIndex, profile.diet)}
          </div>
          <button class="btn-shuffle" onclick="UI.shuffleDay(${day.dayIndex})">🔀 Shuffle Day</button>
        </div>
      `;
    }).join('');

    this.bindMealEvents();
  },

  mealCard(meal, type, dayIndex, diet) {
    const isFav = Storage.isFavorite(meal.id);
    const icons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };
    return `
      <div class="meal-card" data-meal-id="${meal.id}" data-type="${type}" data-day="${dayIndex}">
        <div class="meal-type-badge">${icons[type]} ${type}</div>
        <div class="meal-name">${meal.name}</div>
        <div class="meal-meta">
          <span class="meal-cal">🔥 ${meal.calories} kcal</span>
          <span class="meal-time">⏱ ${meal.prep_time}</span>
        </div>
        <div class="meal-actions">
          <button class="btn-recipe" onclick="UI.showRecipeModal(${meal.id})">📖 Recipe</button>
          <button class="btn-change" onclick="UI.showChangeMeal(${dayIndex},'${type}','${diet}',${meal.id})">🔄 Change</button>
          <button class="btn-fav ${isFav ? 'fav-active' : ''}" onclick="UI.toggleFav(${meal.id},this)">❤️</button>
        </div>
      </div>
    `;
  },

  bindMealEvents() {},

  toggleFav(mealId, btn) {
    const meal = MEALS_DATA.find(m => m.id === mealId);
    if (!meal) return;
    if (Storage.isFavorite(mealId)) {
      Storage.removeFavorite(mealId);
      btn.classList.remove('fav-active');
      this.showToast('Removed from favorites');
    } else {
      Storage.addFavorite(meal);
      btn.classList.add('fav-active');
      this.showToast('Added to favorites ❤️');
    }
  },

  showRecipeModal(mealId) {
    const meal = MEALS_DATA.find(m => m.id === mealId);
    if (!meal) return;
    const modal = document.getElementById('recipeModal');
    if (!modal) return;

    document.getElementById('modalTitle').textContent = meal.name;
    document.getElementById('modalMeta').innerHTML = `
      <span>🍽️ ${meal.type}</span>
      <span>🔥 ${meal.calories} kcal</span>
      <span>⏱ ${meal.prep_time}</span>
      <span>🥗 ${meal.diet}</span>
    `;
    document.getElementById('modalIngredients').innerHTML =
      meal.ingredients.map(i => `<li>${i}</li>`).join('');
    document.getElementById('modalRecipe').innerHTML =
      meal.recipe.split('\n').map(s => `<div class="recipe-step">${s}</div>`).join('');
    modal.classList.add('active');
  },

  closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  },

  showChangeMeal(dayIndex, mealType, diet, currentId) {
    const alts = Diet.getAlternatives(mealType, diet, currentId);
    const modal = document.getElementById('changeMealModal');
    if (!modal) return;

    document.getElementById('changeMealList').innerHTML = alts.map(meal => `
      <div class="alt-meal-card" onclick="UI.applyMealChange(${dayIndex},'${mealType}',${meal.id})">
        <div class="alt-meal-name">${meal.name}</div>
        <div class="alt-meal-meta">🔥 ${meal.calories} kcal · ⏱ ${meal.prep_time}</div>
      </div>
    `).join('');
    modal.classList.add('active');
  },

  applyMealChange(dayIndex, mealType, mealId) {
    const meal = MEALS_DATA.find(m => m.id === mealId);
    if (!meal) return;
    Storage.saveCustomMeal(dayIndex, mealType, meal);
    this.closeModal();
    this.showToast('Meal updated! ✅');
    setTimeout(() => window.location.reload(), 800);
  },

  shuffleDay(dayIndex) {
    const profile = Storage.getProfile();
    if (!profile) return;
    ['breakfast', 'lunch', 'dinner', 'snack'].forEach(type => {
      const meals = Diet.filterMeals(profile.diet, type, profile.mood);
      const meal = meals[Math.floor(Math.random() * meals.length)];
      Storage.saveCustomMeal(dayIndex, type, meal);
    });
    this.showToast('Day reshuffled! 🔀');
    setTimeout(() => window.location.reload(), 800);
  },

  // ===================== GROCERY =====================
  renderGroceryList(plan) {
    const container = document.getElementById('groceryList');
    if (!container) return;

    const allIngredients = [];
    plan.forEach(day => {
      ['breakfast', 'lunch', 'dinner', 'snack'].forEach(type => {
        const meal = Storage.getCustomMeal(day.dayIndex, type) || day[type];
        if (meal && meal.ingredients) allIngredients.push(...meal.ingredients);
      });
    });

    const unique = [...new Set(allIngredients.map(i => i.toLowerCase().trim()))];
    const categories = {
      'Proteins 🥩': [],
      'Vegetables 🥦': [],
      'Grains & Carbs 🌾': [],
      'Dairy 🥛': [],
      'Fruits 🍎': [],
      'Spices & Condiments 🌶️': [],
      'Others 🛒': []
    };

    const catRules = {
      'Proteins 🥩': ['chicken', 'egg', 'fish', 'tuna', 'prawn', 'paneer', 'tofu', 'dal', 'lentil', 'moong', 'chickpea', 'bean', 'salmon', 'meat'],
      'Vegetables 🥦': ['spinach', 'broccoli', 'carrot', 'onion', 'tomato', 'pepper', 'celery', 'mushroom', 'cucumber', 'cauliflower', 'potato', 'pea', 'zucchini', 'asparagus'],
      'Grains & Carbs 🌾': ['rice', 'pasta', 'oat', 'bread', 'quinoa', 'semolina', 'rava', 'poha', 'flour', 'cracker', 'tortilla'],
      'Dairy 🥛': ['milk', 'yogurt', 'cheese', 'cream', 'butter', 'ghee', 'whey', 'cottage'],
      'Fruits 🍎': ['banana', 'berry', 'mango', 'apple', 'lemon', 'lime', 'avocado', 'kiwi', 'orange', 'pomegranate'],
      'Spices & Condiments 🌶️': ['salt', 'pepper', 'turmeric', 'cumin', 'masala', 'chili', 'garlic', 'ginger', 'oil', 'sauce', 'mustard', 'honey', 'soy', 'vinegar', 'herb', 'thyme', 'rosemary', 'paprika']
    };

    unique.forEach(ing => {
      let placed = false;
      for (const [cat, keywords] of Object.entries(catRules)) {
        if (keywords.some(kw => ing.includes(kw))) {
          categories[cat].push(ing);
          placed = true;
          break;
        }
      }
      if (!placed) categories['Others 🛒'].push(ing);
    });

    const checked = Storage.getGroceryChecked();
    container.innerHTML = Object.entries(categories)
      .filter(([, items]) => items.length > 0)
      .map(([cat, items]) => `
        <div class="grocery-category">
          <h3>${cat}</h3>
          <ul>
            ${items.map(item => `
              <li class="grocery-item ${checked[item] ? 'checked' : ''}">
                <label>
                  <input type="checkbox" ${checked[item] ? 'checked' : ''} onchange="UI.toggleGrocery('${item}',this)">
                  <span>${item}</span>
                </label>
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('');
  },

  toggleGrocery(item, checkbox) {
    const checked = Storage.getGroceryChecked();
    checked[item] = checkbox.checked;
    Storage.saveGroceryChecked(checked);
    checkbox.closest('.grocery-item').classList.toggle('checked', checkbox.checked);
  },

  renderGroceryPreview(plan) {
    const preview = document.getElementById('groceryPreview');
    if (!preview) return;
    const allIngredients = [];
    plan.forEach(day => {
      ['breakfast', 'lunch', 'dinner', 'snack'].forEach(type => {
        const meal = Storage.getCustomMeal(day.dayIndex, type) || day[type];
        if (meal && meal.ingredients) allIngredients.push(...meal.ingredients);
      });
    });
    const count = new Set(allIngredients.map(i => i.toLowerCase())).size;
    preview.textContent = `${count} unique ingredients this week`;
  },

  // ===================== WATER TRACKER =====================
  renderWaterTracker() {
    const tracker = document.getElementById('waterTracker');
    if (!tracker) return;
    const updateDisplay = () => {
      const count = Storage.getWater();
      document.getElementById('waterCount').textContent = count;
      const pct = Math.min(100, (count / 8) * 100);
      document.getElementById('waterBar').style.width = pct + '%';
    };
    updateDisplay();
    document.getElementById('addWaterBtn')?.addEventListener('click', () => {
      Storage.setWater(Math.min(20, Storage.getWater() + 1));
      updateDisplay();
    });
    document.getElementById('removeWaterBtn')?.addEventListener('click', () => {
      Storage.setWater(Math.max(0, Storage.getWater() - 1));
      updateDisplay();
    });
  },

  // ===================== HEALTH TIP =====================
  renderHealthTip() {
    const el = document.getElementById('healthTip');
    if (!el || typeof HEALTH_TIPS === 'undefined') return;
    const tip = HEALTH_TIPS[Math.floor(Math.random() * HEALTH_TIPS.length)];
    el.textContent = tip;
  },

  // ===================== STREAK =====================
  renderStreak() {
    const el = document.getElementById('streakCount');
    if (!el) return;
    const streak = Storage.updateStreak();
    el.textContent = streak.count;
  },

  // ===================== REMINDERS =====================
  initReminders() {
    const times = [
      { meal: 'Breakfast', icon: '🌅', delay: 5000 },
      { meal: 'Lunch', icon: '☀️', delay: 12000 },
      { meal: 'Dinner', icon: '🌙', delay: 20000 }
    ];
    const container = document.getElementById('reminderZone');
    if (!container) return;

    times.forEach(({ meal, icon, delay }) => {
      setTimeout(() => {
        const card = document.createElement('div');
        card.className = 'reminder-card';
        card.innerHTML = `${icon} Time for ${meal}! Stay on track with your plan.`;
        container.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 100);
        setTimeout(() => { card.classList.remove('visible'); setTimeout(() => card.remove(), 400); }, 5000);
      }, delay);
    });
  },

  // ===================== FAVORITES =====================
  renderFavorites() {
    const container = document.getElementById('favoritesGrid');
    if (!container) return;
    const favs = Storage.getFavorites();
    if (favs.length === 0) {
      container.innerHTML = '<div class="empty-state">No favorites yet! ❤️<br>Heart meals in your diet plan.</div>';
      return;
    }
    container.innerHTML = favs.map(meal => `
      <div class="fav-card">
        <div class="fav-meal-name">${meal.name}</div>
        <div class="fav-meal-meta">
          <span>🍽️ ${meal.type}</span>
          <span>🔥 ${meal.calories} kcal</span>
          <span>⏱ ${meal.prep_time}</span>
        </div>
        <div class="fav-actions">
          <button onclick="UI.showRecipeModal(${meal.id})">📖 View Recipe</button>
          <button onclick="UI.removeFav(${meal.id}, this)">🗑️ Remove</button>
        </div>
      </div>
    `).join('');
  },

  removeFav(mealId, btn) {
    Storage.removeFavorite(mealId);
    btn.closest('.fav-card').remove();
    this.showToast('Removed from favorites');
  },

  // ===================== PROGRESS =====================
  renderProgress(plan) {
    const container = document.getElementById('progressChart');
    if (!container) return;

    const profile = Storage.getProfile();
    const range = Diet.getCalorieRange(profile.goal, Diet.calcTDEE(
      Diet.calcBMR(profile.weight, profile.height, profile.age, profile.gender), profile.activity
    ));
    const target = (range.min + range.max) / 2;

    const bars = plan.map(day => {
      const customB = Storage.getCustomMeal(day.dayIndex, 'breakfast') || day.breakfast;
      const customL = Storage.getCustomMeal(day.dayIndex, 'lunch') || day.lunch;
      const customD = Storage.getCustomMeal(day.dayIndex, 'dinner') || day.dinner;
      const customS = Storage.getCustomMeal(day.dayIndex, 'snack') || day.snack;
      const total = customB.calories + customL.calories + customD.calories + customS.calories;
      const pct = Math.min(100, (total / (target * 1.3)) * 100);
      const color = total > target * 1.1 ? '#ff7675' : total >= target * 0.85 ? '#55efc4' : '#74b9ff';
      return `
        <div class="chart-bar-wrap">
          <div class="chart-bar-label">${total}</div>
          <div class="chart-bar" style="height:${pct}%;background:${color}"></div>
          <div class="chart-day">${day.day.slice(0,3)}</div>
        </div>
      `;
    });
    container.innerHTML = bars.join('');

    const targetLine = document.getElementById('targetLine');
    if (targetLine) targetLine.style.bottom = `${(target / (target * 1.3)) * 100}%`;

    const totalAvg = plan.reduce((s, d) => {
      const meals = ['breakfast','lunch','dinner','snack'].map(t => Storage.getCustomMeal(d.dayIndex,t) || d[t]);
      return s + meals.reduce((a,m) => a + m.calories, 0);
    }, 0) / 7;

    const avgEl = document.getElementById('avgCalories');
    if (avgEl) avgEl.textContent = Math.round(totalAvg);
    const targetEl = document.getElementById('targetCalories');
    if (targetEl) targetEl.textContent = Math.round(target);
  },

  // ===================== SEARCH =====================
  initSearch() {
    const input = document.getElementById('searchInput');
    const filter = document.getElementById('dietFilter');
    if (!input) return;
    const update = () => this.renderSearchResults(input.value, filter?.value);
    input.addEventListener('input', update);
    filter?.addEventListener('change', update);
  },

  renderSearchResults(query, diet) {
    const container = document.getElementById('searchResults');
    if (!container) return;
    let results = MEALS_DATA;
    if (query) results = results.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));
    if (diet && diet !== 'all') {
      if (diet === 'vegan') results = results.filter(m => m.diet === 'vegan');
      else if (diet === 'veg') results = results.filter(m => m.diet === 'veg' || m.diet === 'vegan');
      else results = results.filter(m => m.diet === diet);
    }
    container.innerHTML = results.map(meal => `
      <div class="search-meal-card" onclick="UI.showRecipeModal(${meal.id})">
        <span class="sm-name">${meal.name}</span>
        <span class="sm-meta">${meal.type} · ${meal.calories} kcal · ${meal.diet}</span>
      </div>
    `).join('') || '<div class="empty-state">No meals found</div>';
  },

  // ===================== TOAST =====================
  showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }
};
