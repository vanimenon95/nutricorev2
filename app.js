// NUTRICORE - Main App Logic
const App = {
  init() {
    const page = document.body.dataset.page;
    if (page === 'auth') Auth.redirectIfLoggedIn();
    else Auth.requireAuth();

    if (page === 'form') this.initForm();
    if (page === 'dashboard') this.initDashboard();
    if (page === 'grocery') this.initGrocery();
    if (page === 'favorites') this.initFavorites();
    if (page === 'progress') this.initProgress();

    this.initNav();
    this.initDarkMode();
  },

  initNav() {
    const session = Auth.getSession();
    if (!session) return;
    document.querySelectorAll('.user-name').forEach(el => el.textContent = session.name);
    document.querySelectorAll('.logout-btn').forEach(btn => {
      btn.addEventListener('click', () => Auth.logout());
    });
  },

  initDarkMode() {
    const toggle = document.getElementById('darkToggle');
    if (!toggle) return;
    const isDark = localStorage.getItem('nutricore_dark') === 'true';
    if (isDark) document.body.classList.add('dark');
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('nutricore_dark', document.body.classList.contains('dark'));
    });
  },

  // =================== FORM PAGE ===================
  initForm() {
    const form = document.getElementById('profileForm');
    if (!form) return;

    // Load existing profile
    const existing = Storage.getProfile();
    if (existing) {
      Object.keys(existing).forEach(key => {
        const el = form.elements[key];
        if (el) el.value = existing[key];
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const profile = {
        age: parseInt(form.elements.age.value),
        weight: parseFloat(form.elements.weight.value),
        height: parseFloat(form.elements.height.value),
        gender: form.elements.gender.value,
        diet: form.elements.diet.value,
        goal: form.elements.goal.value,
        mood: form.elements.mood.value,
        activity: form.elements.activity.value
      };
      Storage.saveProfile(profile);
      const plan = Diet.generatePlan(profile);
      Storage.savePlan(plan);
      window.location.href = 'dashboard.html';
    });
  },

  // =================== DASHBOARD PAGE ===================
  initDashboard() {
    const profile = Storage.getProfile();
    const plan = Storage.getPlan();
    if (!profile || !plan) {
      window.location.href = 'form.html';
      return;
    }

    UI.renderBodyInsights(profile);
    UI.renderWeeklyPlan(plan, profile);
    UI.renderGroceryPreview(plan);
    UI.renderWaterTracker();
    UI.renderHealthTip();
    UI.renderStreak();
    UI.initReminders();
    this.applyMoodTheme(profile.mood);

    document.getElementById('regenerateBtn')?.addEventListener('click', () => {
      const newPlan = Diet.generatePlan(profile);
      Storage.savePlan(newPlan);
      window.location.reload();
    });

    document.getElementById('printBtn')?.addEventListener('click', () => window.print());
    document.getElementById('resetBtn')?.addEventListener('click', () => {
      if (confirm('Reset all data? This cannot be undone.')) {
        Storage.resetAll();
        window.location.href = 'form.html';
      }
    });
  },

  applyMoodTheme(mood) {
    const themes = {
      happy: 'linear-gradient(135deg, #A7C7E7 0%, #c8f7c5 100%)',
      stressed: 'linear-gradient(135deg, #D6A2E8 0%, #A7C7E7 100%)',
      tired: 'linear-gradient(135deg, #A7C7E7 0%, #f0e6d3 100%)',
      energetic: 'linear-gradient(135deg, #f9ca24 0%, #A7C7E7 100%)'
    };
    if (themes[mood]) document.body.style.background = themes[mood];
  },

  // =================== GROCERY PAGE ===================
  initGrocery() {
    const plan = Storage.getPlan();
    if (!plan) { window.location.href = 'dashboard.html'; return; }
    UI.renderGroceryList(plan);
  },

  // =================== FAVORITES PAGE ===================
  initFavorites() {
    UI.renderFavorites();
  },

  // =================== PROGRESS PAGE ===================
  initProgress() {
    const plan = Storage.getPlan();
    if (!plan) { window.location.href = 'dashboard.html'; return; }
    UI.renderProgress(plan);
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
