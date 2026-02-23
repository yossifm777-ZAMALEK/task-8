(function(){
  var recipes = [
    {
      title: "Beef Tacos",
      image: "photos/beef-tacos.jpg",
      prepTime: "15 min",
      tags: ["Easy","Mexican"],
      ingredients: ["500g ground beef", "8 taco shells", "Onion", "Tomatoes", "Lettuce", "Cheese"],
      instructions: ["Cook beef with seasonings", "Warm taco shells", "Fill with beef and toppings"],
      nutrition: {calories: "420 kcal", protein: "28g", carbs: "35g", fat: "18g", fiber: "4g", sodium: "680mg"},
      tips: ["Warm shells for better texture", "Add toppings while beef is hot"]
    },
    {
      title: "Caesar Salad",
      image: "photos/photo-1509722747041-616f39b57569.jpg",
      prepTime: "10 min",
      tags: ["Easy","Salad"],
      ingredients: ["Romaine lettuce", "Caesar dressing", "Parmesan", "Croutons"],
      instructions: ["Wash lettuce", "Mix with dressing", "Add croutons"],
      nutrition: {calories: "280 kcal", protein: "12g", carbs: "18g", fat: "20g", fiber: "3g", sodium: "720mg"},
      tips: ["Use fresh romaine for crunch", "Add dressing just before serving"]
    },
    {
      title: "Caprese Sandwich",
      image: "photos/photo-1546793665-c74683f339c1.jpg",
      prepTime: "10 min",
      tags: ["Easy","Italian"],
      ingredients: ["Bread", "Mozzarella", "Tomatoes", "Basil", "Olive oil"],
      instructions: ["Slice ingredients", "Layer on bread", "Drizzle oil"],
      nutrition: {calories: "380 kcal", protein: "18g", carbs: "42g", fat: "16g", fiber: "2g", sodium: "520mg"},
      tips: ["Use fresh mozzarella for best flavor", "Add balsamic just before serving"]
    },
    {
      title: "Chicken Stir-Fry",
      image: "photos/photo-1565557623262-b51c2513a641.jpg",
      prepTime: "15 min",
      tags: ["Easy","Asian"],
      ingredients: ["Chicken breast", "Bell peppers", "Onion", "Soy sauce"],
      instructions: ["Heat oil", "Cook chicken", "Add vegetables"],
      nutrition: {calories: "320 kcal", protein: "32g", carbs: "18g", fat: "12g", fiber: "3g", sodium: "850mg"},
      tips: ["Keep heat high for best stir-fry", "Cut vegetables uniformly"]
    },
    {
      title: "Chicken Tikka Masala",
      image: "photos/photo-1568901346375-23c9450c58cd.jpg",
      prepTime: "20 min",
      tags: ["Intermediate","Indian"],
      ingredients: ["Chicken", "Yogurt", "Tomato sauce", "Cream"],
      instructions: ["Marinate chicken", "Cook chicken", "Make sauce"],
      nutrition: {calories: "450 kcal", protein: "38g", carbs: "22g", fat: "24g", fiber: "3g", sodium: "920mg"},
      tips: ["Marinate for at least 30 minutes", "Adjust spice to taste"]
    },
    {
      title: "Greek Moussaka",
      image: "photos/photo-1585032226651-759b368d7246.jpg",
      prepTime: "30 min",
      tags: ["Intermediate","Greek"],
      ingredients: ["Eggplant", "Ground lamb", "Tomatoes", "Cheese"],
      instructions: ["Fry eggplant", "Cook meat", "Layer and bake"],
      nutrition: {calories: "420 kcal", protein: "24g", carbs: "28g", fat: "22g", fiber: "6g", sodium: "680mg"},
      tips: ["Salt eggplant before cooking", "Let rest before serving"]
    },
    {
      title: "Honey Garlic Salmon",
      image: "photos/photo-1601050690597-df0568f70950.jpg",
      prepTime: "10 min",
      tags: ["Easy","Seafood"],
      ingredients: ["Salmon", "Honey", "Garlic", "Soy sauce"],
      instructions: ["Mix sauce", "Marinate salmon", "Bake or pan-sear"],
      nutrition: {calories: "380 kcal", protein: "34g", carbs: "22g", fat: "18g", fiber: "1g", sodium: "620mg"},
      tips: ["Don't overcook salmon", "Brush glaze during cooking"]
    },
    {
      title: "Lasagna Bolognese",
      image: "photos/photo-1612874742237-6526221588e3.jpg",
      prepTime: "30 min",
      tags: ["Intermediate","Italian"],
      ingredients: ["Pasta noodles", "Ground beef", "Tomato sauce", "Cheese"],
      instructions: ["Cook meat sauce", "Layer noodles and sauce", "Bake"],
      nutrition: {calories: "520 kcal", protein: "32g", carbs: "42g", fat: "24g", fiber: "4g", sodium: "980mg"},
      tips: ["Let rest 15 minutes before cutting", "Use no-boil noodles"]
    }
  ];

  var mealImage = document.getElementById('mealImage');
  var mealTitle = document.getElementById('mealTitle');
  var mealPrepTime = document.getElementById('prepTime');
  var ingredientsList = document.getElementById('ingredientsList');
  var instructionsList = document.getElementById('instructionsList');
  var tryBtn = document.getElementById('tryBtn');
  var mealTags = document.getElementById('mealTags');
  var tabButtons = document.querySelectorAll('.tab');
  var ingredientsPanel = document.getElementById('ingredientsPanel');
  var instructionsPanel = document.getElementById('instructionsPanel');
  var nutritionPanel = document.getElementById('nutritionPanel');
  var tipsPanel = document.getElementById('tipsPanel');
  var tipsList = document.getElementById('tipsList');
  var nutritionCalories = document.getElementById('nutritionCalories');
  var nutritionProtein = document.getElementById('nutritionProtein');
  var nutritionCarbs = document.getElementById('nutritionCarbs');
  var nutritionFat = document.getElementById('nutritionFat');
  var nutritionFiber = document.getElementById('nutritionFiber');
  var nutritionSodium = document.getElementById('nutritionSodium');

  function displayRecipe(recipe) {
    mealImage.src = recipe.image;
    mealTitle.textContent = recipe.title;
    mealPrepTime.textContent = recipe.prepTime;

    ingredientsList.innerHTML = '';
    for (var i = 0; i < recipe.ingredients.length; i++) {
      var li = document.createElement('li');
      li.textContent = recipe.ingredients[i];
      ingredientsList.appendChild(li);
    }

    instructionsList.innerHTML = '';
    for (var j = 0; j < recipe.instructions.length; j++) {
      var step = document.createElement('li');
      step.textContent = recipe.instructions[j];
      instructionsList.appendChild(step);
    }

    if (recipe.nutrition) {
      nutritionCalories.textContent = recipe.nutrition.calories;
      nutritionProtein.textContent = recipe.nutrition.protein;
      nutritionCarbs.textContent = recipe.nutrition.carbs;
      nutritionFat.textContent = recipe.nutrition.fat;
      nutritionFiber.textContent = recipe.nutrition.fiber;
      nutritionSodium.textContent = recipe.nutrition.sodium;
    }

    tipsList.innerHTML = '';
    if (recipe.tips) {
      for (var k = 0; k < recipe.tips.length; k++) {
        var tip = document.createElement('li');
        tip.textContent = recipe.tips[k];
        tipsList.appendChild(tip);
      }
    }

    if (mealTags) {
      mealTags.innerHTML = '';
      if (recipe.tags && recipe.tags.length) {
        for (var t = 0; t < recipe.tags.length; t++) {
            var chip = document.createElement('span');
            var tagText = recipe.tags[t] || '';
            var klass = 'tag';
            try {
              klass += ' tag-' + tagText.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            } catch (e) {
              // fallback
              klass += ' tag-default';
            }
            chip.className = klass;
            chip.textContent = tagText;
            mealTags.appendChild(chip);
          }
      }
    }
  }

  function showTab(tabName) {
    ingredientsPanel.style.display = 'none';
    instructionsPanel.style.display = 'none';
    nutritionPanel.style.display = 'none';
    tipsPanel.style.display = 'none';

    if (tabName === 'ingredients') {
      ingredientsPanel.style.display = 'block';
    }
    if (tabName === 'instructions') {
      instructionsPanel.style.display = 'block';
    }
    if (tabName === 'nutrition') {
      nutritionPanel.style.display = 'block';
    }
    if (tabName === 'tips') {
      tipsPanel.style.display = 'block';
    }

    for (var k = 0; k < tabButtons.length; k++) {
      tabButtons[k].classList.remove('active');
    }

    var activeTab = document.querySelector('[data-tab="' + tabName + '"]');
    if (activeTab) {
      activeTab.classList.add('active');
    }
  }

  for (var t = 0; t < tabButtons.length; t++) {
    tabButtons[t].addEventListener('click', function() {
      var clickedTab = this.getAttribute('data-tab');
      showTab(clickedTab);
    });
  }

  function getRandomRecipe() {
    var randomIndex = Math.floor(Math.random() * recipes.length);
    return recipes[randomIndex];
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function() {
      toast.classList.remove('show');
    }, 3000);
  }

  function parseTime(timeStr) {
    var minutes = parseInt(timeStr);
    return minutes;
  }

  function displayRecipeWithWarning(recipe) {
    displayRecipe(recipe);
    var warningElement = document.getElementById('extendedPrepWarning');
    if (warningElement) {
      var timeMinutes = parseTime(recipe.prepTime);
      if (timeMinutes > 45) {
        warningElement.classList.remove('hidden');
      } else {
        warningElement.classList.add('hidden');
      }
    }
  }

  tryBtn.addEventListener('click', function() {
    var randomRecipe = getRandomRecipe();
    displayRecipeWithWarning(randomRecipe);
    showTab('ingredients');
  });

  var bookmarkBtn = document.getElementById('bookmarkBtn');
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', function() {
      showToast('Recipe saved to favorites!');
    });
  }

  var shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function() {
      showToast('Recipe shared!');
    });
  }

  var bookmarkBtnNav = document.getElementById('bookmarkBtnNav');
  if (bookmarkBtnNav) {
    bookmarkBtnNav.addEventListener('click', function() {
      showToast('Viewing saved recipes...');
    });
  }

  var historyBtn = document.getElementById('historyBtn');
  if (historyBtn) {
    historyBtn.addEventListener('click', function() {
      showToast('Viewing recipe history...');
    });
  }

  var settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', function() {
      showToast('Opening settings...');
    });
  }

  window.addEventListener('load', function() {
    var randomRecipe = getRandomRecipe();
    displayRecipeWithWarning(randomRecipe);
    showTab('ingredients');
  });
})();

var studentName = "Ahmed";
var studentAge = 20;
var studentGPA = 3.5;

function printStudentInfo() {
  console.log("--- Student Info ---");
  console.log("Name: " + studentName);
  console.log("Age: " + studentAge);
  console.log("GPA: " + studentGPA);
}

function demonstrateForLoop() {
  console.log("--- For Loop (count 1 to 5) ---");
  var count = 0;
  for (var i = 1; i <= 5; i++) {
    console.log("Current number: " + i);
    count++;
  }
  console.log("Total iterations: " + count);
}

function demonstrateWhileLoop() {
  console.log("--- While Loop (count 10 to 1) ---");
  var number = 10;
  while (number > 0) {
    console.log("Current number: " + number);
    number--;
  }
  console.log("While loop finished!");
}

function demonstrateDoWhileLoop() {
  console.log("--- Do-While Loop (count 1 to 3) ---");
  var counter = 1;
  do {
    console.log("Iteration number: " + counter);
    counter++;
  } while (counter <= 3);
}

function addNumbers(num1, num2) {
  var result = num1 + num2;
  return result;
}

function calculatePower(base, exponent) {
  console.log("--- Power Calculation ---");
  var result = 1;
  for (var i = 0; i < exponent; i++) {
    result = result * base;
    console.log("Product: " + result);
  }
  return result;
}

function isEvenNumber(number) {
  return number % 2 == 0;
}

function printMultiplicationTable(number) {
  console.log("--- Multiplication table for " + number + " ---");
  for (var i = 1; i <= 10; i++) {
    var product = number * i;
    console.log(number + " × " + i + " = " + product);
  }
}

function printNumbers(start, end) {
  console.log("--- Print numbers from " + start + " to " + end + " ---");
  for (var i = start; i <= end; i++) {
    console.log(i);
  }
}

function calculateGrade() {
  console.log("--- Calculate Grade ---");
  var grade = "";
  if (studentGPA >= 3.5) {
    grade = "Excellent";
  } else if (studentGPA >= 3.0) {
    grade = "Very Good";
  } else if (studentGPA >= 2.5) {
    grade = "Good";
  } else {
    grade = "Pass";
  }
  console.log("GPA: " + studentGPA);
  console.log("Grade: " + grade);
}

console.log("=== Welcome to the JavaScript learning program ===\n");

printStudentInfo();
console.log("");

demonstrateForLoop();
console.log("");

demonstrateWhileLoop();
console.log("");

demonstrateDoWhileLoop();
console.log("");

var sum = addNumbers(5, 3);
console.log("5 + 3 = " + sum);
console.log("");

calculatePower(2, 3);
console.log("");

var isEven = isEvenNumber(4);
console.log("Is 4 an even number? " + isEven);
console.log("");

printMultiplicationTable(7);
console.log("");

printNumbers(1, 5);
console.log("");

calculateGrade();
