// Recipe Information
var recipeTitle = document.getElementById('recipeTitle');
var recipeDescription = document.getElementById('recipeDescription');
var recipeImage = document.getElementById('recipeImage');
var recipeRating = document.getElementById('recipeRating');
var recipeReviews = document.getElementById('recipeReviews');

// Recipe Details
var prepTime = document.getElementById('prepTime');
var cookTime = document.getElementById('cookTime');
var servings = document.getElementById('servings');

// Tabs Buttons
var ingredientsTab = document.getElementById('ingredientsTab');
var instructionsTab = document.getElementById('instructionsTab');
var nutritionTab = document.getElementById('nutritionTab');
var tipsTab = document.getElementById('tipsTab');

// Tabs Content
var ingredientsContent = document.getElementById('ingredientsContent');
var instructionsContent = document.getElementById('instructionsContent');
var nutritionContent = document.getElementById('nutritionContent');
var tipsContent = document.getElementById('tipsContent');

// Try Another Recipe Button
var tryRecipeBtn = document.getElementById('tryRecipeBtn');





var recipes = [
  {
    recipeTitle: "Chicken Stir-Fry",
    recipeDescription: "Quick and healthy stir-fry with colorful vegetables",
    recipeImage: "images/food.jpg",
    recipeRating: 4.6,
    recipeReviews: 278,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",

    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned"
    ],

    instructions: [
      "Cut the chicken into small pieces.",
      "Heat oil in a large pan.",
      "Add chicken and cook until golden.",
      "Add vegetables and stir-fry for 5 minutes.",
      "Add soy sauce and serve hot."
    ],

    nutrition: {
      calories: "350 kcal",
      protein: "35g",
      carbohydrates: "20g",
      fat: "12g"
    },

    tips: [
      "Don't overcook the vegetables.",
      "Use high heat for better stir-frying.",
      "Add soy sauce for extra flavor."
    ]
  },

  {
    recipeTitle: "Creamy Garlic Pasta",
    recipeDescription: "Delicious pasta with creamy garlic sauce and parmesan.",
    recipeImage: "images/food.jpg",
    recipeRating: 4.8,
    recipeReviews: 342,
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "3 people",

    ingredients: [
      "250g pasta",
      "3 garlic cloves",
      "1 cup cooking cream",
      "50g parmesan cheese"
    ],

    instructions: [
      "Boil pasta until cooked.",
      "Melt butter in a pan.",
      "Add garlic and cook until fragrant.",
      "Add cream and parmesan.",
      "Mix pasta with the sauce and serve."
    ],

    nutrition: {
      calories: "420 kcal",
      protein: "18g",
      carbohydrates: "55g",
      fat: "16g"
    },

    tips: [
      "Use fresh garlic.",
      "Save some pasta water for the sauce.",
      "Add parmesan before serving."
    ]
  },

  {
    recipeTitle: "Grilled Chicken Salad",
    recipeDescription: "Fresh and healthy salad with grilled chicken and vegetables.",
    recipeImage: "images/food.jpg",
    recipeRating: 4.5,
    recipeReviews: 196,
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",

    ingredients: [
      "2 chicken breasts",
      "1 lettuce head",
      "2 tomatoes",
      "1 cucumber"
    ],

    instructions: [
      "Season the chicken.",
      "Grill chicken until fully cooked.",
      "Chop all vegetables.",
      "Slice the chicken.",
      "Mix everything and add dressing."
    ],

    nutrition: {
      calories: "280 kcal",
      protein: "32g",
      carbohydrates: "15g",
      fat: "9g"
    },

    tips: [
      "Use fresh vegetables.",
      "Let chicken rest before slicing.",
      "Add lemon juice for freshness."
    ]
  },

  {
    recipeTitle: "Chocolate Pancakes",
    recipeDescription: "Soft and fluffy pancakes with rich chocolate flavor.",
    recipeImage: "images/food.jpg",
    recipeRating: 4.9,
    recipeReviews: 421,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "4 people",

    ingredients: [
      "1 cup flour",
      "2 tablespoons cocoa powder",
      "1 egg",
      "1 cup milk",
      "2 tablespoons sugar"
    ],

    instructions: [
      "Mix flour and cocoa powder.",
      "Add egg, milk and sugar.",
      "Whisk until smooth.",
      "Heat a pan and pour the batter.",
      "Flip when bubbles appear and serve."
    ],

    nutrition: {
      calories: "310 kcal",
      protein: "9g",
      carbohydrates: "45g",
      fat: "11g"
    },

    tips: [
      "Don't overmix the batter.",
      "Cook over medium heat.",
      "Add chocolate chips for extra flavor."
    ]
  },

  {
    recipeTitle: "Beef Burger",
    recipeDescription: "Juicy homemade beef burger with fresh toppings.",
    recipeImage: "images/food.jpg",
    recipeRating: 4.7,
    recipeReviews: 305,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",

    ingredients: [
      "300g ground beef",
      "2 burger buns",
      "2 cheese slices",
      "Lettuce and tomato"
    ],

    instructions: [
      "Season the ground beef.",
      "Shape into burger patties.",
      "Cook patties thoroughly.",
      "Add cheese until melted.",
      "Assemble burgers with fresh toppings."
    ],

    nutrition: {
      calories: "520 kcal",
      protein: "34g",
      carbohydrates: "38g",
      fat: "25g"
    },

    tips: [
      "Don't press the burger while cooking.",
      "Toast the burger buns.",
      "Use fresh toppings."
    ]
  }
];


function displayRandomRecipe() {

  // Generate random index
  var randomIndex = Math.floor(Math.random() * recipes.length);

  // Get random recipe
  var randomRecipe = recipes[randomIndex];

  // Recipe Information
  recipeTitle.innerHTML = randomRecipe.recipeTitle;
  recipeDescription.innerHTML = randomRecipe.recipeDescription;
  recipeImage.src = randomRecipe.recipeImage;
  recipeRating.innerHTML = randomRecipe.recipeRating;
  recipeReviews.innerHTML = `(${randomRecipe.recipeReviews} reviews)`;

  // Recipe Details
  prepTime.innerHTML = randomRecipe.prepTime;
  cookTime.innerHTML = randomRecipe.cookTime;
  servings.innerHTML = randomRecipe.servings;

  // Ingredients
  var ingredientsHTML = "";

  for (var i = 0; i < randomRecipe.ingredients.length; i++) {
    ingredientsHTML += `<p>🟠 ${randomRecipe.ingredients[i]}</p>`;
  }

  ingredientsContent.innerHTML = ingredientsHTML;

  // Instructions
  var instructionsHTML = "<h6>Cooking Instructions</h6><ol>";

  for (var i = 0; i < randomRecipe.instructions.length; i++) {
    instructionsHTML += `<li>${randomRecipe.instructions[i]}</li>`;
  }

  instructionsHTML += "</ol>";

  instructionsContent.innerHTML = instructionsHTML;

  // Nutrition
  nutritionContent.innerHTML = `
    <h6>Nutrition Information</h6>
    <p>Calories: ${randomRecipe.nutrition.calories}</p>
    <p>Protein: ${randomRecipe.nutrition.protein}</p>
    <p>Carbohydrates: ${randomRecipe.nutrition.carbohydrates}</p>
    <p>Fat: ${randomRecipe.nutrition.fat}</p>
  `;

  // Chef's Tips
  var tipsHTML = "<h6>Chef's Tips</h6><ul>";

  for (var i = 0; i < randomRecipe.tips.length; i++) {
    tipsHTML += `<li>${randomRecipe.tips[i]}</li>`;
  }

  tipsHTML += "</ul>";

  tipsContent.innerHTML = tipsHTML;
}

displayRandomRecipe()