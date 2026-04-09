// NUTRICORE - Meals Dataset (50+ meals)
const MEALS_DATA = [
  // ===================== BREAKFAST =====================
  {
    id: 1, name: "Overnight Oats with Berries", type: "breakfast", diet: "veg",
    calories: 320, prep_time: "10 min (+ overnight)", category: "balanced",
    ingredients: ["1 cup rolled oats", "1 cup milk", "½ cup mixed berries", "1 tbsp honey", "1 tbsp chia seeds"],
    recipe: "1. Combine oats, milk, and chia seeds in a jar.\n2. Stir well and seal the jar.\n3. Refrigerate overnight (6–8 hours).\n4. Top with fresh berries and drizzle honey before serving.\n5. Serve cold or microwave for 1 min if preferred warm."
  },
  {
    id: 2, name: "Avocado Toast with Poached Egg", type: "breakfast", diet: "veg",
    calories: 380, prep_time: "15 min", category: "protein",
    ingredients: ["2 slices whole grain bread", "1 avocado", "2 eggs", "salt & pepper", "chili flakes", "lemon juice"],
    recipe: "1. Toast the bread until golden.\n2. Mash avocado with lemon juice, salt, and pepper.\n3. Bring a pot of water to simmer; add a splash of vinegar.\n4. Swirl water and crack eggs gently into it; poach 3 min.\n5. Spread avocado on toast, top with poached eggs and chili flakes."
  },
  {
    id: 3, name: "Banana Peanut Butter Smoothie", type: "breakfast", diet: "vegan",
    calories: 290, prep_time: "5 min", category: "comfort",
    ingredients: ["2 bananas", "2 tbsp peanut butter", "1 cup almond milk", "1 tbsp flaxseeds", "½ tsp cinnamon"],
    recipe: "1. Peel and slice bananas (frozen works best).\n2. Add all ingredients to a blender.\n3. Blend on high for 60 seconds until smooth.\n4. Add more almond milk if too thick.\n5. Pour into glass and sprinkle cinnamon on top."
  },
  {
    id: 4, name: "Masala Omelette", type: "breakfast", diet: "veg",
    calories: 310, prep_time: "10 min", category: "protein",
    ingredients: ["3 eggs", "1 onion (chopped)", "1 tomato (chopped)", "green chili", "coriander", "turmeric", "salt", "oil"],
    recipe: "1. Whisk eggs with salt and turmeric.\n2. Sauté onion, tomato, and chili in oil for 2 min.\n3. Pour eggs over the vegetables.\n4. Cook on medium heat until edges set, then fold.\n5. Garnish with fresh coriander and serve hot."
  },
  {
    id: 5, name: "Greek Yogurt Parfait", type: "breakfast", diet: "veg",
    calories: 265, prep_time: "5 min", category: "light",
    ingredients: ["1 cup Greek yogurt", "¼ cup granola", "½ cup strawberries", "1 tbsp honey", "mint leaves"],
    recipe: "1. Layer Greek yogurt in a tall glass.\n2. Add a layer of granola.\n3. Top with sliced strawberries.\n4. Drizzle honey generously.\n5. Garnish with mint leaves and serve immediately."
  },
  {
    id: 6, name: "Veggie Upma", type: "breakfast", diet: "vegan",
    calories: 280, prep_time: "20 min", category: "comfort",
    ingredients: ["1 cup semolina (rava)", "½ cup mixed veggies", "mustard seeds", "curry leaves", "onion", "ginger", "salt", "oil"],
    recipe: "1. Dry roast semolina until light golden; set aside.\n2. Heat oil, add mustard seeds and curry leaves.\n3. Sauté onion and ginger for 2 min.\n4. Add veggies and cook 3 min.\n5. Add 2 cups boiling water and salt, stir in semolina quickly.\n6. Cook on low heat stirring until thick. Serve hot."
  },
  {
    id: 7, name: "Egg White Scramble", type: "breakfast", diet: "veg",
    calories: 190, prep_time: "10 min", category: "protein",
    ingredients: ["5 egg whites", "spinach", "mushrooms", "bell pepper", "garlic", "salt", "pepper", "olive oil"],
    recipe: "1. Sauté garlic in olive oil for 30 seconds.\n2. Add mushrooms and bell pepper; cook 3 min.\n3. Add spinach and wilt for 1 min.\n4. Pour in egg whites; stir gently.\n5. Season with salt and pepper. Serve immediately."
  },
  {
    id: 8, name: "Chia Pudding with Mango", type: "breakfast", diet: "vegan",
    calories: 240, prep_time: "5 min (+ overnight)", category: "light",
    ingredients: ["3 tbsp chia seeds", "1 cup coconut milk", "1 mango (diced)", "1 tsp vanilla", "1 tbsp maple syrup"],
    recipe: "1. Mix chia seeds, coconut milk, vanilla, and maple syrup.\n2. Stir well to prevent clumping.\n3. Refrigerate overnight or at least 4 hours.\n4. Top with fresh mango cubes.\n5. Garnish with toasted coconut flakes if desired."
  },
  {
    id: 9, name: "Chicken Omelette", type: "breakfast", diet: "non-veg",
    calories: 420, prep_time: "15 min", category: "protein",
    ingredients: ["3 eggs", "100g cooked chicken (shredded)", "cheddar cheese", "onion", "bell pepper", "salt", "pepper", "butter"],
    recipe: "1. Whisk eggs with salt and pepper.\n2. Sauté onion and pepper in butter.\n3. Add shredded chicken and warm through.\n4. Pour eggs over; cook until edges set.\n5. Add cheese, fold omelette, and serve."
  },
  {
    id: 10, name: "Poha (Flattened Rice)", type: "breakfast", diet: "vegan",
    calories: 255, prep_time: "15 min", category: "light",
    ingredients: ["1.5 cups flattened rice", "onion", "peanuts", "mustard seeds", "turmeric", "green chili", "lemon juice", "coriander", "oil"],
    recipe: "1. Rinse poha in water and drain; let sit 5 min.\n2. Heat oil, add mustard seeds and peanuts.\n3. Add onion and chili; sauté until soft.\n4. Add turmeric and poha; mix gently.\n5. Add lemon juice and coriander. Serve warm."
  },

  // ===================== LUNCH =====================
  {
    id: 11, name: "Grilled Chicken Salad", type: "lunch", diet: "non-veg",
    calories: 420, prep_time: "25 min", category: "protein",
    ingredients: ["200g chicken breast", "mixed greens", "cherry tomatoes", "cucumber", "olive oil", "lemon", "garlic", "salt", "pepper"],
    recipe: "1. Season chicken with garlic, salt, and pepper.\n2. Grill on medium heat 6–7 min per side.\n3. Let rest 5 min, then slice.\n4. Toss greens, tomatoes, cucumber with olive oil and lemon.\n5. Top with chicken slices and serve."
  },
  {
    id: 12, name: "Dal Khichdi", type: "lunch", diet: "vegan",
    calories: 380, prep_time: "30 min", category: "comfort",
    ingredients: ["½ cup rice", "½ cup moong dal", "onion", "tomato", "ginger-garlic paste", "cumin", "turmeric", "ghee/oil", "salt"],
    recipe: "1. Wash and soak rice and dal together 20 min.\n2. Heat ghee, add cumin, then onions.\n3. Add ginger-garlic paste and tomatoes; cook 5 min.\n4. Add drained rice-dal, turmeric, salt, and 3 cups water.\n5. Pressure cook 3 whistles. Serve with pickle."
  },
  {
    id: 13, name: "Paneer Tikka Wrap", type: "lunch", diet: "veg",
    calories: 480, prep_time: "30 min", category: "comfort",
    ingredients: ["200g paneer", "whole wheat tortilla", "yogurt", "tikka masala", "bell peppers", "onion", "mint chutney", "lettuce"],
    recipe: "1. Marinate paneer in yogurt and tikka masala 15 min.\n2. Grill paneer and peppers until charred.\n3. Warm tortilla on tawa.\n4. Spread mint chutney, add lettuce, paneer, and onions.\n5. Roll tightly and serve with chutney."
  },
  {
    id: 14, name: "Tuna Quinoa Bowl", type: "lunch", diet: "non-veg",
    calories: 450, prep_time: "20 min", category: "protein",
    ingredients: ["1 can tuna", "½ cup quinoa", "cucumber", "cherry tomatoes", "olives", "feta cheese", "olive oil", "lemon", "parsley"],
    recipe: "1. Cook quinoa in 1 cup water for 15 min; cool.\n2. Drain tuna and flake.\n3. Dice vegetables and combine with quinoa.\n4. Add tuna, olives, and feta.\n5. Dress with olive oil, lemon, and parsley."
  },
  {
    id: 15, name: "Vegetable Stir Fry with Tofu", type: "lunch", diet: "vegan",
    calories: 350, prep_time: "20 min", category: "light",
    ingredients: ["200g firm tofu", "broccoli", "carrots", "snap peas", "soy sauce", "ginger", "garlic", "sesame oil", "cornstarch"],
    recipe: "1. Press tofu dry; cube and toss in cornstarch.\n2. Pan-fry tofu until golden; set aside.\n3. Sauté garlic and ginger in sesame oil.\n4. Add veggies and stir-fry 4 min on high heat.\n5. Add soy sauce and tofu; toss and serve over rice."
  },
  {
    id: 16, name: "Chole Bhature", type: "lunch", diet: "vegan",
    calories: 620, prep_time: "40 min", category: "comfort",
    ingredients: ["1 cup chickpeas (cooked)", "2 bhature or puris", "onion", "tomato", "ginger-garlic", "chole masala", "tamarind", "coriander"],
    recipe: "1. Sauté onion until golden; add ginger-garlic.\n2. Add tomatoes and cook until mushy.\n3. Add spices and cooked chickpeas.\n4. Simmer 15 min with tamarind water.\n5. Deep fry bhature and serve alongside."
  },
  {
    id: 17, name: "Grilled Salmon with Veggies", type: "lunch", diet: "non-veg",
    calories: 490, prep_time: "25 min", category: "protein",
    ingredients: ["200g salmon fillet", "asparagus", "cherry tomatoes", "lemon", "garlic", "olive oil", "dill", "salt", "pepper"],
    recipe: "1. Marinate salmon with lemon, garlic, dill, and oil.\n2. Preheat grill to high heat.\n3. Grill salmon 4 min per side until flaky.\n4. Grill asparagus and tomatoes 5 min.\n5. Serve salmon over veggies with lemon wedge."
  },
  {
    id: 18, name: "Rajma Rice", type: "lunch", diet: "vegan",
    calories: 430, prep_time: "35 min", category: "comfort",
    ingredients: ["1 cup kidney beans (cooked)", "1 cup rice (cooked)", "onion", "tomato", "rajma masala", "ginger-garlic", "cream (optional)", "coriander"],
    recipe: "1. Sauté onion until golden.\n2. Add ginger-garlic paste, cook 1 min.\n3. Add tomatoes and rajma masala; cook 8 min.\n4. Add beans with some liquid, simmer 15 min.\n5. Serve over rice with coriander."
  },
  {
    id: 19, name: "Caesar Salad with Chicken", type: "lunch", diet: "non-veg",
    calories: 460, prep_time: "20 min", category: "balanced",
    ingredients: ["200g grilled chicken", "romaine lettuce", "croutons", "parmesan", "caesar dressing", "lemon juice", "black pepper"],
    recipe: "1. Slice grilled chicken into strips.\n2. Tear romaine into bite-sized pieces.\n3. Toss lettuce with caesar dressing.\n4. Add chicken, croutons, and parmesan.\n5. Squeeze lemon and grind fresh pepper. Serve."
  },
  {
    id: 20, name: "Mushroom Palak Curry", type: "lunch", diet: "vegan",
    calories: 290, prep_time: "25 min", category: "light",
    ingredients: ["200g mushrooms", "2 cups spinach puree", "onion", "tomato", "ginger-garlic", "garam masala", "cumin", "oil"],
    recipe: "1. Blanch spinach and blend to smooth puree.\n2. Sauté onion, ginger-garlic until golden.\n3. Add tomato and cook 5 min.\n4. Add mushrooms and cook 5 min.\n5. Stir in spinach puree and garam masala; simmer 5 min."
  },

  // ===================== DINNER =====================
  {
    id: 21, name: "Baked Lemon Herb Chicken", type: "dinner", diet: "non-veg",
    calories: 390, prep_time: "35 min", category: "protein",
    ingredients: ["2 chicken thighs", "lemon", "rosemary", "thyme", "garlic", "olive oil", "salt", "pepper", "potatoes"],
    recipe: "1. Preheat oven to 200°C.\n2. Marinate chicken with lemon juice, herbs, garlic, and oil.\n3. Cube potatoes and season.\n4. Arrange chicken and potatoes in baking dish.\n5. Bake 30–35 min until chicken is golden."
  },
  {
    id: 22, name: "Vegetable Dal Soup", type: "dinner", diet: "vegan",
    calories: 260, prep_time: "25 min", category: "light",
    ingredients: ["½ cup masoor dal", "carrot", "spinach", "tomato", "onion", "cumin", "turmeric", "ginger", "salt"],
    recipe: "1. Cook dal with water until soft.\n2. In a pan, sauté onion, ginger, cumin.\n3. Add tomato, carrot, and turmeric; cook 5 min.\n4. Add cooked dal and blend partially.\n5. Add spinach, simmer 3 min. Serve hot."
  },
  {
    id: 23, name: "Butter Chicken with Rice", type: "dinner", diet: "non-veg",
    calories: 620, prep_time: "40 min", category: "comfort",
    ingredients: ["300g chicken", "butter", "cream", "tomato puree", "kashmiri chili", "garam masala", "ginger-garlic", "sugar", "basmati rice"],
    recipe: "1. Marinate and grill chicken until charred.\n2. Melt butter, add ginger-garlic and spices.\n3. Add tomato puree; cook 10 min.\n4. Add cream and sugar; simmer 5 min.\n5. Add chicken pieces, cook 8 min. Serve with rice."
  },
  {
    id: 24, name: "Zucchini Pasta with Pesto", type: "dinner", diet: "veg",
    calories: 380, prep_time: "20 min", category: "light",
    ingredients: ["2 zucchini (spiralized)", "3 tbsp pesto", "cherry tomatoes", "pine nuts", "parmesan", "olive oil", "garlic", "basil"],
    recipe: "1. Spiralize zucchini into noodles.\n2. Sauté garlic in olive oil 1 min.\n3. Add zucchini noodles; cook 2–3 min only.\n4. Toss with pesto and halved cherry tomatoes.\n5. Top with pine nuts and parmesan. Serve."
  },
  {
    id: 25, name: "Egg Fried Rice", type: "dinner", diet: "veg",
    calories: 440, prep_time: "20 min", category: "comfort",
    ingredients: ["2 cups cooked rice (cold)", "3 eggs", "spring onions", "soy sauce", "garlic", "ginger", "carrot", "peas", "sesame oil"],
    recipe: "1. Heat wok on high; add oil and garlic-ginger.\n2. Add carrot and peas; stir-fry 2 min.\n3. Push veggies aside; scramble eggs in center.\n4. Add cold rice, mix everything together.\n5. Splash soy sauce and sesame oil. Garnish with spring onions."
  },
  {
    id: 26, name: "Grilled Tofu Steak", type: "dinner", diet: "vegan",
    calories: 300, prep_time: "20 min", category: "protein",
    ingredients: ["300g extra-firm tofu", "soy sauce", "garlic", "ginger", "sesame oil", "lime juice", "chili flakes", "spring onions"],
    recipe: "1. Press tofu to remove moisture; slice into thick slabs.\n2. Marinate in soy, garlic, ginger, lime, and sesame oil 10 min.\n3. Grill on high heat 4 min per side.\n4. Baste with remaining marinade while grilling.\n5. Serve with spring onions and chili flakes."
  },
  {
    id: 27, name: "Chicken Soup with Veggies", type: "dinner", diet: "non-veg",
    calories: 320, prep_time: "35 min", category: "comfort",
    ingredients: ["200g chicken (bone-in)", "carrot", "celery", "onion", "garlic", "thyme", "bay leaf", "noodles", "salt", "pepper"],
    recipe: "1. Boil chicken with onion, garlic, bay leaf.\n2. Remove chicken, shred meat, discard bones.\n3. Add carrot, celery to broth; simmer 15 min.\n4. Add noodles and cook 8 min.\n5. Return chicken, season with salt and pepper."
  },
  {
    id: 28, name: "Stuffed Bell Peppers", type: "dinner", diet: "veg",
    calories: 350, prep_time: "35 min", category: "balanced",
    ingredients: ["3 bell peppers", "1 cup cooked rice", "black beans", "corn", "tomato sauce", "cumin", "chili powder", "cheese", "coriander"],
    recipe: "1. Preheat oven to 190°C. Halve and deseed peppers.\n2. Mix rice, beans, corn, sauce, and spices.\n3. Stuff peppers generously.\n4. Top with cheese; cover with foil.\n5. Bake 25 min; remove foil and bake 5 more min."
  },
  {
    id: 29, name: "Prawn Masala Curry", type: "dinner", diet: "non-veg",
    calories: 380, prep_time: "25 min", category: "protein",
    ingredients: ["300g prawns (cleaned)", "onion", "tomato", "coconut milk", "prawn masala", "ginger-garlic", "curry leaves", "oil", "coriander"],
    recipe: "1. Sauté onion with curry leaves until golden.\n2. Add ginger-garlic paste; cook 1 min.\n3. Add tomatoes and prawn masala; cook 8 min.\n4. Pour coconut milk; simmer 5 min.\n5. Add prawns; cook 4–5 min until pink. Garnish."
  },
  {
    id: 30, name: "Lentil Bolognese with Pasta", type: "dinner", diet: "vegan",
    calories: 460, prep_time: "35 min", category: "balanced",
    ingredients: ["1 cup green lentils", "pasta", "onion", "carrot", "celery", "tomato passata", "garlic", "Italian herbs", "olive oil"],
    recipe: "1. Cook lentils until just tender; drain.\n2. Sauté onion, carrot, celery in olive oil.\n3. Add garlic and herbs; cook 1 min.\n4. Add tomato passata and lentils; simmer 20 min.\n5. Toss with cooked pasta and serve."
  },

  // ===================== SNACKS =====================
  {
    id: 31, name: "Hummus with Veggie Sticks", type: "snack", diet: "vegan",
    calories: 180, prep_time: "10 min", category: "light",
    ingredients: ["½ cup hummus", "carrot sticks", "cucumber sticks", "bell pepper strips", "celery", "paprika"],
    recipe: "1. Blend chickpeas, tahini, lemon juice, garlic, and olive oil.\n2. Season with salt; sprinkle paprika on top.\n3. Cut all vegetables into finger-length sticks.\n4. Arrange around hummus bowl.\n5. Serve immediately or refrigerate up to 2 days."
  },
  {
    id: 32, name: "Boiled Eggs with Salt & Pepper", type: "snack", diet: "veg",
    calories: 140, prep_time: "12 min", category: "protein",
    ingredients: ["2 eggs", "salt", "pepper", "paprika (optional)", "water"],
    recipe: "1. Place eggs in cold water in a saucepan.\n2. Bring to boil; then reduce heat.\n3. Simmer 8–10 min for hard boiled.\n4. Transfer to cold water to stop cooking.\n5. Peel and season with salt, pepper, paprika."
  },
  {
    id: 33, name: "Fruit Chaat", type: "snack", diet: "vegan",
    calories: 160, prep_time: "10 min", category: "light",
    ingredients: ["apple", "banana", "pomegranate", "orange", "chaat masala", "lemon juice", "black salt", "mint"],
    recipe: "1. Peel and chop all fruits into similar-sized pieces.\n2. Combine in a bowl.\n3. Sprinkle chaat masala and black salt.\n4. Squeeze lemon juice; toss gently.\n5. Garnish with fresh mint and serve cold."
  },
  {
    id: 34, name: "Roasted Chickpeas", type: "snack", diet: "vegan",
    calories: 195, prep_time: "30 min", category: "protein",
    ingredients: ["1 cup canned chickpeas", "olive oil", "smoked paprika", "cumin", "garlic powder", "salt"],
    recipe: "1. Preheat oven to 200°C.\n2. Drain and dry chickpeas thoroughly.\n3. Toss with oil, paprika, cumin, garlic, salt.\n4. Spread on baking sheet.\n5. Roast 25–30 min until crispy. Cool before serving."
  },
  {
    id: 35, name: "Protein Smoothie", type: "snack", diet: "veg",
    calories: 220, prep_time: "5 min", category: "protein",
    ingredients: ["1 scoop whey protein", "1 banana", "1 cup milk", "1 tbsp peanut butter", "ice cubes"],
    recipe: "1. Add all ingredients to a blender.\n2. Blend on high for 60 seconds.\n3. Check consistency; add milk if too thick.\n4. Pour into a tall glass over ice.\n5. Drink immediately for best nutrition."
  },
  {
    id: 36, name: "Mixed Nuts & Seeds", type: "snack", diet: "vegan",
    calories: 210, prep_time: "2 min", category: "balanced",
    ingredients: ["almonds (10)", "walnuts (5)", "cashews (8)", "pumpkin seeds", "sunflower seeds", "raisins"],
    recipe: "1. Measure out all nuts and seeds.\n2. Mix together in a small bowl.\n3. Toast lightly in a pan if desired (2 min).\n4. Add raisins after toasting.\n5. Store in an airtight container for up to a week."
  },
  {
    id: 37, name: "Popcorn (Air-Popped)", type: "snack", diet: "vegan",
    calories: 130, prep_time: "5 min", category: "light",
    ingredients: ["¼ cup popcorn kernels", "olive oil spray", "nutritional yeast", "salt", "paprika"],
    recipe: "1. Add kernels to pot over medium-high heat.\n2. Cover and shake occasionally.\n3. Remove from heat when popping slows.\n4. Spray lightly with olive oil.\n5. Season with yeast, salt, and paprika."
  },
  {
    id: 38, name: "Tuna Crackers", type: "snack", diet: "non-veg",
    calories: 200, prep_time: "5 min", category: "protein",
    ingredients: ["1 can tuna", "whole grain crackers (8)", "light mayo", "celery", "lemon juice", "black pepper"],
    recipe: "1. Drain tuna completely.\n2. Mix with mayo, chopped celery, lemon, and pepper.\n3. Taste and adjust seasoning.\n4. Spoon tuna mixture onto crackers.\n5. Serve immediately."
  },
  {
    id: 39, name: "Idli with Sambar", type: "snack", diet: "vegan",
    calories: 230, prep_time: "20 min", category: "comfort",
    ingredients: ["3 idli (store-bought or homemade)", "½ cup sambar", "coconut chutney", "mustard seeds", "curry leaves"],
    recipe: "1. Steam idli if freshly made or warm in microwave.\n2. Heat sambar; add mustard seeds and curry leaves.\n3. Simmer sambar 5 min.\n4. Serve idli alongside sambar.\n5. Add coconut chutney on the side."
  },
  {
    id: 40, name: "Chocolate Banana Bites", type: "snack", diet: "vegan",
    calories: 175, prep_time: "15 min (+ chill)", category: "comfort",
    ingredients: ["2 bananas", "dark chocolate (100g)", "chopped nuts", "coconut flakes"],
    recipe: "1. Slice bananas into 1-inch rounds.\n2. Melt dark chocolate in microwave (30-sec intervals).\n3. Dip banana slices into chocolate.\n4. Sprinkle nuts or coconut flakes.\n5. Place on parchment paper; freeze 10 min."
  },

  // ===================== EXTRA MEALS (more variety) =====================
  {
    id: 41, name: "Oats Smoothie Bowl", type: "breakfast", diet: "vegan",
    calories: 310, prep_time: "10 min", category: "balanced",
    ingredients: ["½ cup oats", "1 cup coconut milk", "frozen berries", "kiwi", "granola", "hemp seeds", "maple syrup"],
    recipe: "1. Blend oats, coconut milk, and frozen berries.\n2. Blend until thick and creamy.\n3. Pour into bowl.\n4. Top with sliced kiwi, granola, hemp seeds.\n5. Drizzle maple syrup and serve."
  },
  {
    id: 42, name: "Sprouted Moong Salad", type: "lunch", diet: "vegan",
    calories: 200, prep_time: "10 min", category: "light",
    ingredients: ["1 cup sprouted moong", "tomato", "cucumber", "onion", "lemon juice", "chaat masala", "coriander", "salt"],
    recipe: "1. Rinse sprouts thoroughly.\n2. Chop tomato, cucumber, and onion finely.\n3. Mix everything together.\n4. Squeeze lemon juice and add chaat masala.\n5. Toss gently and garnish with coriander."
  },
  {
    id: 43, name: "Chicken Biryani", type: "lunch", diet: "non-veg",
    calories: 680, prep_time: "60 min", category: "comfort",
    ingredients: ["300g chicken", "2 cups basmati rice", "fried onions", "yogurt", "biryani masala", "saffron", "mint", "ghee"],
    recipe: "1. Marinate chicken in yogurt and biryani masala 2 hours.\n2. Cook rice 70% done; drain.\n3. Layer chicken at bottom of pot.\n4. Top with rice, fried onions, saffron milk.\n5. Seal and cook on dum (low flame) 30 min."
  },
  {
    id: 44, name: "Pea and Mint Soup", type: "dinner", diet: "vegan",
    calories: 210, prep_time: "20 min", category: "light",
    ingredients: ["2 cups green peas", "onion", "garlic", "vegetable broth", "fresh mint", "lemon juice", "salt", "pepper", "olive oil"],
    recipe: "1. Sauté onion and garlic in olive oil.\n2. Add peas and broth; bring to boil.\n3. Simmer 10 min until peas are soft.\n4. Add mint and blend until smooth.\n5. Season with lemon, salt, and pepper."
  },
  {
    id: 45, name: "Aloo Gobi", type: "dinner", diet: "vegan",
    calories: 290, prep_time: "25 min", category: "comfort",
    ingredients: ["2 potatoes", "½ cauliflower", "onion", "tomato", "turmeric", "cumin", "coriander powder", "garam masala", "ginger-garlic", "oil"],
    recipe: "1. Heat oil; add cumin seeds until they splutter.\n2. Add onion and ginger-garlic; sauté until golden.\n3. Add tomatoes and spices; cook 5 min.\n4. Add potato and cauliflower; mix well.\n5. Cover and cook 15 min on low, stirring occasionally."
  },
  {
    id: 46, name: "Protein Pancakes", type: "breakfast", diet: "veg",
    calories: 340, prep_time: "15 min", category: "protein",
    ingredients: ["½ cup oats", "1 scoop protein powder", "2 eggs", "½ cup cottage cheese", "baking powder", "vanilla", "berries"],
    recipe: "1. Blend oats into flour.\n2. Mix with protein powder, eggs, cottage cheese, baking powder, vanilla.\n3. Heat non-stick pan on medium.\n4. Pour batter; cook until bubbles form.\n5. Flip and cook 1 min. Serve with berries."
  },
  {
    id: 47, name: "Egg Salad Sandwich", type: "lunch", diet: "veg",
    calories: 390, prep_time: "15 min", category: "balanced",
    ingredients: ["3 boiled eggs", "whole grain bread", "light mayo", "mustard", "celery", "red onion", "lettuce", "salt", "pepper"],
    recipe: "1. Chop boiled eggs roughly.\n2. Mix with mayo, mustard, celery, and onion.\n3. Season with salt and pepper.\n4. Toast bread slices.\n5. Layer lettuce, egg salad, and top slice. Serve."
  },
  {
    id: 48, name: "Sweet Potato Black Bean Bowl", type: "dinner", diet: "vegan",
    calories: 400, prep_time: "30 min", category: "balanced",
    ingredients: ["1 sweet potato", "1 cup black beans", "quinoa", "avocado", "lime", "cumin", "chili powder", "coriander", "olive oil"],
    recipe: "1. Cube sweet potato; roast with oil and spices 25 min.\n2. Cook quinoa according to package.\n3. Heat black beans with cumin and chili.\n4. Assemble bowls: quinoa, beans, sweet potato.\n5. Top with avocado slices and lime juice."
  },
  {
    id: 49, name: "Fish Tacos", type: "dinner", diet: "non-veg",
    calories: 480, prep_time: "25 min", category: "balanced",
    ingredients: ["2 fish fillets (tilapia)", "corn tortillas", "cabbage slaw", "avocado", "lime", "sour cream", "chili powder", "cumin", "garlic"],
    recipe: "1. Season fish with chili, cumin, garlic, salt.\n2. Pan-sear fish 3 min per side until flaky.\n3. Warm tortillas on a dry pan.\n4. Shred fish and layer in tortillas.\n5. Top with slaw, avocado, sour cream, and lime."
  },
  {
    id: 50, name: "Methi Thepla", type: "snack", diet: "veg",
    calories: 185, prep_time: "20 min", category: "comfort",
    ingredients: ["1 cup whole wheat flour", "½ cup fresh methi (fenugreek)", "yogurt", "turmeric", "chili", "ajwain", "oil", "salt"],
    recipe: "1. Mix flour, chopped methi, yogurt, and spices.\n2. Knead into soft dough; rest 10 min.\n3. Divide into balls; roll out thin.\n4. Cook on hot tawa with little oil.\n5. Flip and cook until both sides spotted golden."
  },
  {
    id: 51, name: "Palak Paneer", type: "dinner", diet: "veg",
    calories: 370, prep_time: "30 min", category: "protein",
    ingredients: ["200g paneer", "3 cups spinach", "onion", "tomato", "cream", "ginger-garlic", "garam masala", "cumin", "oil"],
    recipe: "1. Blanch spinach; blend to smooth puree.\n2. Cube and lightly fry paneer until golden.\n3. Sauté onion, ginger-garlic, and spices.\n4. Add tomato paste; cook 5 min.\n5. Mix in spinach puree and paneer; simmer 8 min. Add cream."
  },
  {
    id: 52, name: "Veggie Burger", type: "lunch", diet: "vegan",
    calories: 420, prep_time: "30 min", category: "comfort",
    ingredients: ["black bean patty", "whole grain bun", "lettuce", "tomato", "onion", "avocado", "mustard", "ketchup"],
    recipe: "1. Form black bean patties; pan-fry 4 min each side.\n2. Toast bun halves.\n3. Layer: bun, lettuce, patty, tomato, onion, avocado.\n4. Add mustard and ketchup.\n5. Press top bun down and serve with side salad."
  },
  {
    id: 53, name: "Mango Lassi", type: "snack", diet: "veg",
    calories: 195, prep_time: "5 min", category: "comfort",
    ingredients: ["1 cup yogurt", "1 mango", "¼ cup milk", "2 tbsp sugar", "cardamom", "ice"],
    recipe: "1. Peel and chop mango.\n2. Blend mango, yogurt, milk, and sugar.\n3. Add cardamom and ice.\n4. Blend again until smooth and frothy.\n5. Pour into glass and serve chilled."
  },
  {
    id: 54, name: "Baked Egg Muffins", type: "breakfast", diet: "veg",
    calories: 260, prep_time: "20 min", category: "protein",
    ingredients: ["4 eggs", "spinach", "bell pepper", "mushrooms", "cheese", "salt", "pepper", "olive oil"],
    recipe: "1. Preheat oven to 180°C. Grease muffin tin.\n2. Sauté veggies in oil for 3 min.\n3. Whisk eggs with salt and pepper.\n4. Divide veggies into muffin cups; pour egg over.\n5. Top with cheese; bake 15–18 min."
  }
];

// Health tips pool
const HEALTH_TIPS = [
  "💧 Drink a glass of water before every meal to aid digestion.",
  "🥦 Add a green vegetable to every lunch and dinner.",
  "🌙 Avoid eating 2 hours before bedtime for better sleep.",
  "🏃 Even a 10-minute walk after meals improves metabolism.",
  "🥗 Eat slowly and mindfully — it takes 20 min to feel full.",
  "🍎 Snacking on fruits is better than processed snacks.",
  "💊 Vitamin D is essential — spend 15 min in morning sunlight.",
  "🧠 Omega-3 rich foods (nuts, fish) support brain health.",
  "🥚 Breakfast is important — never skip it!",
  "🌿 Herbs like turmeric and ginger have anti-inflammatory benefits.",
  "😴 7–8 hours of quality sleep is as important as diet.",
  "🍳 Cook at home more — restaurant food has hidden calories.",
  "🌰 A handful of mixed nuts is a perfect afternoon snack.",
  "🍌 Bananas are great pre-workout energy sources.",
  "🥛 Choose low-fat dairy for calcium without excess fat.",
  "🍵 Green tea boosts metabolism and is rich in antioxidants.",
  "🧘 Stress causes overeating — try 5 min of deep breathing.",
  "🥣 High-fiber foods keep you fuller for longer.",
  "🍇 Dark-colored fruits are rich in antioxidants.",
  "💪 Protein at every meal helps preserve muscle mass."
];
