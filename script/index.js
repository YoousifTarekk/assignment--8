  var recipes = [
            {
                title: "Thai Green Curry",
                description: "Vibrant and aromatic curry with vegetables and coconut milk",
                image: "./img/Thai Green Curry.jpg",
                rating: 4.7,
                reviews: 312,
                tags: ["Intermediate", "Asian"],
                times: { prep: "15 min", cook: "25 min", servings: "4 people" },
                ingredients: [
                    "2 tablespoons green curry paste",
                    "400ml coconut milk",
                    "300g chicken breast, sliced",
                    "1 red bell pepper, sliced",
                    "100g green beans",
                    "1 eggplant, cubed",
                    "2 tablespoons fish sauce",
                    "1 tablespoon palm sugar",
                    "Fresh Thai basil leaves"
                ],
                instructions: [
                    "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
                    "Add half the coconut milk and stir to combine with the curry paste.",
                    "Add sliced chicken and cook until no longer pink, about 5 minutes.",
                    "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
                    "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened."
                ],
                nutrition: [
                    { label: "Calories", value: "420 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "26g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "22g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "26g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "5g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "890mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Adjust spice level by using more or less curry paste",
                    "Add vegetables in stages based on cooking time needed",
                    "Fresh Thai basil is essential for authentic flavor",
                    "Use full-fat coconut milk for richest, creamiest sauce"
                ]
            },
            {
                title: "Smoky Shakshuka",
                description: "Poached eggs in a rich tomato-pepper sauce with warm spices",
                image: "./img/Smoky Shakshuka.jpg",
                rating: 4.8,
                reviews: 221,
                tags: ["Easy", "Mediterranean"],
                times: { prep: "10 min", cook: "20 min", servings: "3 people" },
                ingredients: [
                    "2 tbsp olive oil",
                    "1 onion, diced",
                    "1 red bell pepper, diced",
                    "3 cloves garlic, minced",
                    "1 tsp smoked paprika",
                    "1 tsp cumin",
                    "1 can crushed tomatoes",
                    "4-6 eggs",
                    "Fresh parsley, feta to garnish"
                ],
                instructions: [
                    "Sauté onion and bell pepper in olive oil until soft.",
                    "Add garlic, paprika, and cumin; cook 1 minute.",
                    "Pour in crushed tomatoes, simmer 10 minutes; season.",
                    "Make wells and crack eggs; cover and cook until whites set.",
                    "Garnish with parsley and feta. Serve with crusty bread."
                ],
                nutrition: [
                    { label: "Calories", value: "280 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "15g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "18g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "16g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "4g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "640mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Use smoked paprika for depth.",
                    "Finish under a broiler for lightly set yolks.",
                    "Add spinach for extra greens.",
                    "Serve with warm pita or sourdough."
                ]
            },
            {
                title: "Grilled Salmon Bowl",
                description: "Honey-soy glazed salmon over rice with crisp veggies",
                image: "./img/Grilled Salmon Bowl.webp",
                rating: 4.9,
                reviews: 184,
                tags: ["Intermediate", "Seafood"],
                times: { prep: "15 min", cook: "12 min", servings: "2 people" },
                ingredients: [
                    "2 salmon fillets",
                    "2 tbsp soy sauce",
                    "1 tbsp honey",
                    "1 tsp grated ginger",
                    "1 cup jasmine rice, cooked",
                    "1 avocado, sliced",
                    "1 cup edamame",
                    "Pickled carrot & cucumber"
                ],
                instructions: [
                    "Mix soy, honey, ginger; marinate salmon 10 minutes.",
                    "Grill or pan-sear salmon 4-5 minutes per side.",
                    "Assemble bowls with rice, veggies, and salmon.",
                    "Drizzle extra sauce and top with sesame seeds."
                ],
                nutrition: [
                    { label: "Calories", value: "520 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "38g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "45g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "18g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "6g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "710mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Do not overcook salmon; keep it just opaque.",
                    "Toast sesame seeds for extra aroma.",
                    "Swap rice with quinoa for more protein.",
                    "Add chili flakes if you like heat."
                ]
            },
            {
                title: "Caprese Pesto Pasta",
                description: "Fresh basil pesto tossed with cherry tomatoes and mozzarella",
                image: "./img/Caprese Pesto Pasta.jpg",
                rating: 4.6,
                reviews: 267,
                tags: ["Easy", "Italian"],
                times: { prep: "10 min", cook: "15 min", servings: "4 people" },
                ingredients: [
                    "300g pasta",
                    "1 cup fresh basil",
                    "1/3 cup olive oil",
                    "1/4 cup parmesan",
                    "1/4 cup pine nuts",
                    "2 cups cherry tomatoes",
                    "200g mini mozzarella",
                    "Salt and pepper"
                ],
                instructions: [
                    "Cook pasta al dente; reserve some pasta water.",
                    "Blend basil, parmesan, nuts, olive oil into pesto.",
                    "Toss hot pasta with pesto, tomatoes, and mozzarella.",
                    "Loosen with pasta water; season and serve."
                ],
                nutrition: [
                    { label: "Calories", value: "480 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "18g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "60g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "18g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "4g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "520mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Reserve pasta water to keep sauce silky.",
                    "Use good olive oil for best flavor.",
                    "Add arugula for peppery freshness.",
                    "Toast pine nuts before blending."
                ]
            },
            {
                title: "Chicken Fajita Skillet",
                description: "Sizzling peppers, onions, and marinated chicken strips",
                image: "./img/Chicken Fajita Skillet.jpg",
                rating: 4.7,
                reviews: 198,
                tags: ["Easy", "Mexican"],
                times: { prep: "20 min", cook: "15 min", servings: "4 people" },
                ingredients: [
                    "500g chicken breast, sliced",
                    "1 red, 1 yellow bell pepper, sliced",
                    "1 onion, sliced",
                    "2 tbsp fajita seasoning",
                    "2 tbsp lime juice",
                    "2 tbsp olive oil",
                    "Tortillas, sour cream, salsa to serve"
                ],
                instructions: [
                    "Toss chicken with seasoning, lime, and oil; marinate 10 minutes.",
                    "Sear chicken in a hot skillet until browned; remove.",
                    "Sauté peppers and onions until tender-crisp.",
                    "Return chicken, toss to coat; serve with tortillas and toppings."
                ],
                nutrition: [
                    { label: "Calories", value: "430 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "34g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "28g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "16g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "5g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "760mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Slice chicken thinly for quick cooking.",
                    "Use cast iron for best sear.",
                    "Warm tortillas before serving.",
                    "Add jalapeños if you like it spicy."
                ]
            },
            {
                title: "Mango Avocado Salad",
                description: "Bright, juicy mango with creamy avocado and lime",
                image: "./img/Mango Avocado Salad.jpg",
                rating: 4.5,
                reviews: 143,
                tags: ["Easy", "Vegan"],
                times: { prep: "12 min", cook: "0 min", servings: "2 people" },
                ingredients: [
                    "1 ripe mango, diced",
                    "1 avocado, diced",
                    "1/2 red onion, thinly sliced",
                    "1 lime, juiced",
                    "2 tbsp cilantro, chopped",
                    "1 tbsp olive oil",
                    "Salt, pepper, chili flakes"
                ],
                instructions: [
                    "Combine mango, avocado, and red onion in a bowl.",
                    "Whisk lime juice, olive oil, salt, pepper.",
                    "Toss gently with dressing and cilantro.",
                    "Serve immediately to keep avocado fresh."
                ],
                nutrition: [
                    { label: "Calories", value: "260 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "4g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "28g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "15g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "7g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "140mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Use ripe but firm mango for best texture.",
                    "Add cucumber for extra crunch.",
                    "Chill ingredients before mixing.",
                    "Finish with roasted peanuts if desired."
                ]
            },
            {
                title: "Beef Bulgogi Bowl",
                description: "Sweet-savory marinated beef with rice and kimchi",
                image: "./img/Beef Bulgogi Bowl.jpg",
                rating: 4.8,
                reviews: 265,
                tags: ["Intermediate", "Korean"],
                times: { prep: "25 min", cook: "10 min", servings: "3 people" },
                ingredients: [
                    "400g thinly sliced beef",
                    "3 tbsp soy sauce",
                    "2 tbsp brown sugar",
                    "1 tbsp sesame oil",
                    "1 pear, grated",
                    "2 cloves garlic, minced",
                    "1 tsp ginger, minced",
                    "Rice, kimchi, scallions, sesame seeds"
                ],
                instructions: [
                    "Marinate beef with soy, sugar, sesame oil, pear, garlic, ginger for 20 minutes.",
                    "Sear beef in batches on high heat until caramelized.",
                    "Serve over rice with kimchi, scallions, and sesame seeds."
                ],
                nutrition: [
                    { label: "Calories", value: "560 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "35g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "48g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "22g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "3g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "980mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Slice beef very thin for quick cooking.",
                    "Cook in small batches to avoid steaming.",
                    "Add gochujang for extra heat.",
                    "Top with a fried egg for richness."
                ]
            },
            {
                title: "Mediterranean Grain Bowl",
                description: "Farro with roasted vegetables, hummus, and olives",
                image: "./img/mediterranean grain bowl.jpg",
                rating: 4.6,
                reviews: 176,
                tags: ["Intermediate", "Vegetarian"],
                times: { prep: "20 min", cook: "25 min", servings: "4 people" },
                ingredients: [
                    "1 cup farro",
                    "1 zucchini, sliced",
                    "1 red bell pepper, chopped",
                    "1/2 eggplant, cubed",
                    "Olive oil, salt, pepper",
                    "1/2 cup hummus",
                    "1/4 cup olives, sliced",
                    "Feta, parsley, lemon wedges"
                ],
                instructions: [
                    "Cook farro until tender; drain.",
                    "Roast zucchini, pepper, and eggplant with olive oil until golden.",
                    "Assemble bowls with farro, roasted veg, hummus, and olives.",
                    "Top with feta and a squeeze of lemon."
                ],
                nutrition: [
                    { label: "Calories", value: "480 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "17g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "62g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "18g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "10g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "620mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Roast veggies until caramelized for flavor.",
                    "Swap farro with quinoa for gluten-free.",
                    "Add crispy chickpeas for crunch.",
                    "Use lemon zest in hummus for brightness."
                ]
            },
            {
                title: "Creamy Mushroom Risotto",
                description: "Arborio rice slowly cooked with mushrooms and parmesan",
                image: "./img/Creamy Mushroom Risotto.jpg",
                rating: 4.7,
                reviews: 203,
                tags: ["Intermediate", "Italian"],
                times: { prep: "15 min", cook: "25 min", servings: "3 people" },
                ingredients: [
                    "1 cup arborio rice",
                    "2 cups mushrooms, sliced",
                    "1 shallot, minced",
                    "3 cups warm broth",
                    "1/2 cup white wine",
                    "1/3 cup parmesan",
                    "2 tbsp butter",
                    "Olive oil, salt, pepper"
                ],
                instructions: [
                    "Sauté shallot and mushrooms in olive oil until golden; set aside.",
                    "Toast rice; deglaze with wine until absorbed.",
                    "Add broth ladle by ladle, stirring until creamy.",
                    "Fold in mushrooms, butter, and parmesan; season."
                ],
                nutrition: [
                    { label: "Calories", value: "520 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "16g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "70g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "18g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "3g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "690mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Keep broth warm so rice cooks evenly.",
                    "Stir often to release starch.",
                    "Finish with cold butter for shine.",
                    "Use mixed mushrooms for depth."
                ]
            },
            {
                title: "Garlic Butter Shrimp",
                description: "Juicy shrimp tossed in lemony garlic butter sauce",
                image: "./img/Garlic Butter Shrimp.jpg",
                rating: 4.9,
                reviews: 318,
                tags: ["Easy", "Seafood"],
                times: { prep: "10 min", cook: "8 min", servings: "3 people" },
                ingredients: [
                    "500g shrimp, peeled",
                    "3 tbsp butter",
                    "4 cloves garlic, minced",
                    "1 lemon, juiced",
                    "1 tbsp parsley, chopped",
                    "Salt, pepper, chili flakes"
                ],
                instructions: [
                    "Season shrimp with salt and pepper.",
                    "Sauté garlic in butter until fragrant.",
                    "Add shrimp; cook 2-3 minutes per side.",
                    "Finish with lemon juice, parsley, and chili flakes."
                ],
                nutrition: [
                    { label: "Calories", value: "310 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "34g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "3g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "16g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "0g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "720mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Do not overcook shrimp; they turn opaque quickly.",
                    "Dry shrimp well for better sear.",
                    "Use unsalted butter to control saltiness.",
                    "Add pasta to make it a full meal."
                ]
            },
            {
                title: "Moroccan Chickpea Stew",
                description: "Spiced tomato-based stew with chickpeas and carrots",
                image: "./img/Moroccan Chickpea Stew.jpg",
                rating: 4.4,
                reviews: 189,
                tags: ["Easy", "Vegan"],
                times: { prep: "15 min", cook: "30 min", servings: "4 people" },
                ingredients: [
                    "2 tbsp olive oil",
                    "1 onion, diced",
                    "3 cloves garlic, minced",
                    "1 tbsp ras el hanout",
                    "1 tsp cumin",
                    "1 can chickpeas, rinsed",
                    "2 carrots, sliced",
                    "1 can diced tomatoes",
                    "2 cups vegetable broth"
                ],
                instructions: [
                    "Sauté onion in olive oil until translucent; add garlic.",
                    "Stir in spices until fragrant.",
                    "Add carrots, tomatoes, broth; simmer 15 minutes.",
                    "Add chickpeas; simmer 10 more minutes; season."
                ],
                nutrition: [
                    { label: "Calories", value: "340 kcal", icon: "fa-fire-flame-curved", color: "text-warning" },
                    { label: "Protein", value: "13g", icon: "fa-dumbbell", color: "text-primary" },
                    { label: "Carbohydrates", value: "52g", icon: "fa-wheat-awn", color: "text-warning" },
                    { label: "Fat", value: "8g", icon: "fa-burn", color: "text-danger" },
                    { label: "Fiber", value: "11g", icon: "fa-leaf", color: "text-success" },
                    { label: "Sodium", value: "540mg", icon: "fa-box", color: "text-pink" }
                ],
                tips: [
                    "Bloom spices in oil for richer flavor.",
                    "Add spinach at the end for greens.",
                    "Serve with couscous or crusty bread.",
                    "A squeeze of lemon brightens the stew."
                ]
            }
        ];

        var elements = {
            image: document.getElementById('recipeImage'),
            title: document.getElementById('recipeTitle'),
            desc: document.getElementById('recipeDesc'),
            rating: document.getElementById('recipeRating'),
            reviews: document.getElementById('recipeReviews'),
            tags: document.getElementById('tagsContainer'),
            prep: document.getElementById('prepTime'),
            cook: document.getElementById('cookTime'),
            serve: document.getElementById('servings'),
            ingredients: document.getElementById('ingredientsList'),
            instructions: document.getElementById('instructionsList'),
            nutrition: document.getElementById('nutritionGrid'),
            tips: document.getElementById('tipsList'),
            prepAlert: document.getElementById('prepAlert'),
            randomBtn: document.getElementById('randomBtn')
        };

        var PREP_ALERT_CHANCE = 0.35;

        function renderList(list, container) {
            let html = '';
            for (let i = 0; i < list.length; i += 1) {
                html += `
                    <li class="d-flex align-items-center gap-3 py-2">
                        <span class="step-badge">${i + 1}</span>
                        <span>${list[i]}</span>
                    </li>
                `;
            }
            container.innerHTML = html;
        }

        function renderNutrition(items) {
            let html = '';
            for (let i = 0; i < items.length; i += 1) {
                var n = items[i];
                html += `
                    <div class="col-md-6">
                        <div class="nutri-card d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-3">
                                <span class="nutri-icon ${n.color}"><i class="fa-solid ${n.icon}"></i></span>
                                <span>${n.label}</span>
                            </div>
                            <span class="fw-bold">${n.value}</span>
                        </div>
                    </div>
                `;
            }
            elements.nutrition.innerHTML = html;
        }

        function renderTips(tips) {
            let html = '';
            for (let i = 0; i < tips.length; i += 1) {
                html += `
                    <div class="tip-item d-flex align-items-center gap-3 py-2">
                        <span class="tip-icon"><i class="fa-solid fa-check"></i></span>
                        <span>${tips[i]}</span>
                    </div>
                `;
            }
            elements.tips.innerHTML = html;
        }

        function renderTags(tags) {
            var palette = [
                { bg: 'bg-success-subtle', text: 'text-success' },
                { bg: 'bg-primary-subtle', text: 'text-primary' },
                { bg: 'bg-warning-subtle', text: 'text-warning' },
                { bg: 'bg-info-subtle', text: 'text-info' }
            ];
            let html = '';
            for (let i = 0; i < tags.length; i += 1) {
                var colors = palette[i % palette.length];
                html += `<span class="tag-chip ${colors.bg} ${colors.text} fw-semibold">${tags[i]}</span>`;
            }
            elements.tags.innerHTML = html;
        }

        function renderRecipe(recipe) {
            elements.image.src = recipe.image;
            elements.image.alt = recipe.title;
            elements.title.textContent = recipe.title;
            elements.desc.textContent = recipe.description;
            elements.rating.textContent = recipe.rating.toFixed(1);
            elements.reviews.textContent = `(${recipe.reviews} reviews)`;
            elements.prep.textContent = recipe.times.prep;
            elements.cook.textContent = recipe.times.cook;
            elements.serve.textContent = recipe.times.servings;

            renderTags(recipe.tags);
            renderList(recipe.ingredients, elements.ingredients);
            renderList(recipe.instructions, elements.instructions);
            renderNutrition(recipe.nutrition);
            renderTips(recipe.tips);
            if (elements.prepAlert) {
                var showWarning = Math.random() < PREP_ALERT_CHANCE;
                elements.prepAlert.classList.toggle('d-none', !showWarning);
            }
        }

        function pickRandomRecipe() {
            var randomIndex = Math.floor(Math.random() * recipes.length);
            renderRecipe(recipes[randomIndex]);
        }

        var tabButtons = document.querySelectorAll('.custom-tabs .nav-link');
        var tabPanes = document.querySelectorAll('.tab-pane');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                tabButtons.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('show', 'active'));

                btn.classList.add('active');
                var target = document.querySelector(btn.dataset.target);
                if (target) {
                    target.classList.add('show', 'active');
                }
            });
        });

        elements.randomBtn.addEventListener('click', pickRandomRecipe);
        pickRandomRecipe();
