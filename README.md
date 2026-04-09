# 🥗 NUTRICORE – AI Smart Diet Planner

A complete, fully frontend diet planning app that runs entirely in your browser. No backend, no server, no installation required.

## 🚀 How to Run

1. Download or unzip the project folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
3. Create an account or use the demo: `demo@nutricore.app` / `demo123`
4. Fill in your profile → Get your personalized 7-day plan!

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Auth | Login/signup with localStorage |
| 🧬 Body Insights | BMI, BMR, TDEE, calorie targets |
| 📅 7-Day Plan | Breakfast, Lunch, Dinner, Snack |
| 🔄 Meal Swapping | Replace any meal with alternatives |
| 🛒 Grocery List | Auto-generated, categorized, checkable |
| ❤️ Favorites | Save and view loved meals |
| 📊 Analytics | Weekly calorie chart |
| 💧 Water Tracker | Daily glass counter |
| 🔥 Streak Tracker | Track consecutive plan days |
| 🌙 Dark Mode | Soft pastel dark theme |
| 🖨️ Print | Print your weekly plan |
| 📖 Recipe Modal | Full recipe with ingredients & steps |
| 🔍 Search | Search meals by name or diet type |
| 💡 Health Tips | Daily rotating health tips |

## 📁 Project Structure

```
/nutricore
  index.html          → Login / Signup
  form.html           → User profile form
  dashboard.html      → Main dashboard
  grocery.html        → Grocery checklist
  favorites.html      → Saved meals
  progress.html       → Weekly analytics

  /static
    /css
      style.css       → All styles (glassmorphism, responsive)
    /js
      data.js         → 54 meals dataset + health tips
      auth.js         → Login/signup/session logic
      storage.js      → All localStorage operations
      diet.js         → BMI/BMR/TDEE + plan generation
      ui.js           → All DOM rendering
      app.js          → Page routing + init
```

## 🎨 Design

- **Theme**: Glassmorphism + Soft Pastel Blue
- **Font**: Sora (headings) + DM Sans (body)
- **Colors**: `#A7C7E7` primary, `#6fa8d6` accent
- **Mood Themes**: Background shifts based on your mood selection

## 🥘 Meal Dataset

54 carefully curated meals across:
- 14 Breakfast options
- 14 Lunch options
- 14 Dinner options
- 12 Snack options

Each meal includes: name, calories, ingredients, prep time, recipe steps, diet type, and category.

## 🔒 Privacy

All data stored locally in your browser. Nothing sent to any server.
