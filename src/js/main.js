// =============================================================================
// 1. CONSTANTS & THEMES
// =============================================================================
const USDA_API_KEY = "THqMJbohZFUyUn2m8CWUfVq2hl19pG2RFI21ocFj";

const categoryStyles = {
  "Beef": { bg: "from-red-50 to-rose-50", border: "border-red-200 hover:border-red-400", iconBg: "from-red-400 to-rose-500", icon: "fa-drumstick-bite" },
  "Chicken": { bg: "from-amber-50 to-orange-50", border: "border-amber-200 hover:border-amber-400", iconBg: "from-amber-400 to-orange-500", icon: "fa-drumstick-bite" },
  "Dessert": { bg: "from-pink-50 to-rose-50", border: "border-pink-200 hover:border-pink-400", iconBg: "from-pink-400 to-rose-500", icon: "fa-cake-candles" },
  "Lamb": { bg: "from-orange-50 to-amber-50", border: "border-orange-200 hover:border-orange-400", iconBg: "from-orange-400 to-amber-500", icon: "fa-drumstick-bite" },
  "Miscellaneous": { bg: "from-slate-50 to-gray-50", border: "border-slate-200 hover:border-slate-400", iconBg: "from-slate-500 to-gray-600", icon: "fa-bowl-rice" },
  "Pasta": { bg: "from-yellow-50 to-amber-50", border: "border-yellow-200 hover:border-yellow-400", iconBg: "from-yellow-400 to-amber-500", icon: "fa-bowl-food" },
  "Pork": { bg: "from-red-50 to-pink-50", border: "border-red-200 hover:border-red-400", iconBg: "from-red-400 to-pink-500", icon: "fa-bacon" },
  "Seafood": { bg: "from-cyan-50 to-blue-50", border: "border-cyan-200 hover:border-cyan-400", iconBg: "from-cyan-400 to-blue-500", icon: "fa-fish" },
  "Side": { bg: "from-emerald-50 to-teal-50", border: "border-emerald-200 hover:border-emerald-400", iconBg: "from-emerald-400 to-teal-500", icon: "fa-plate-wheat" },
  "Starter": { bg: "from-teal-50 to-cyan-50", border: "border-teal-200 hover:border-teal-400", iconBg: "from-teal-400 to-cyan-500", icon: "fa-utensils" },
  "Vegan": { bg: "from-green-50 to-emerald-50", border: "border-green-200 hover:border-green-400", iconBg: "from-green-400 to-emerald-500", icon: "fa-leaf" },
  "Vegetarian": { bg: "from-lime-50 to-green-50", border: "border-lime-200 hover:border-lime-400", iconBg: "from-lime-400 to-green-500", icon: "fa-seedling" }
};

const defaultStyle = {
  bg: "from-emerald-50 to-teal-50",
  border: "border-emerald-200 hover:border-emerald-400",
  iconBg: "from-emerald-400 to-green-500",
  icon: "fa-utensils"
};

const productCategoryTheme = {
  "breakfast": { bg: "#f59e0b", icon: "fa-bread-slice" },
  "cereal": { bg: "#d97706", icon: "fa-wheat-awn" },
  "beverage": { bg: "#0284c7", icon: "fa-glass-water" },
  "drink": { bg: "#0284c7", icon: "fa-glass-water" },
  "snack": { bg: "#9333ea", icon: "fa-cookie" },
  "dairy": { bg: "#2563eb", icon: "fa-cheese" },
  "cheese": { bg: "#3b82f6", icon: "fa-cheese" },
  "yogurt": { bg: "#4f46e5", icon: "fa-spoon" },
  "chocolate": { bg: "#e11d48", icon: "fa-cubes-stacked" },
  "biscuit": { bg: "#c026d3", icon: "fa-cookie-bite" },
  "cookie": { bg: "#c026d3", icon: "fa-cookie-bite" },
  "fruit": { bg: "#e11d48", icon: "fa-apple-whole" },
  "vegetable": { bg: "#059669", icon: "fa-carrot" },
  "bread": { bg: "#b45309", icon: "fa-bread-slice" },
  "meat": { bg: "#dc2626", icon: "fa-drumstick-bite" },
  "dessert": { bg: "#db2777", icon: "fa-ice-cream" },
  "ice cream": { bg: "#db2777", icon: "fa-ice-cream" },
  "sauce": { bg: "#ea580c", icon: "fa-bottle-droplet" },
  "seafood": { bg: "#0d9488", icon: "fa-fish" }
};

const defaultPalette = ["#059669", "#2563eb", "#9333ea", "#f59e0b", "#e11d48", "#0284c7", "#ea580c", "#0d9488"];

const nutriColors = {
  a: "bg-emerald-600",
  b: "bg-lime-500",
  c: "bg-yellow-500",
  d: "bg-orange-500",
  e: "bg-red-500"
};

// =============================================================================
// 2. GLOBAL STATE
// =============================================================================
let initData = {};
let currentMealForLog = null;
let currentNutritionData = null;
let selectedServings = 1;
let currentView = "grid";
let allProductsList = [];
let currentNutriGrade = "";

// =============================================================================
// 3. APPLICATION INITIALIZATION
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  hideLoadingOverlay();
  initMobileSidebar();

  initData = {
    categoriesGrid: document.querySelector("#categories-grid"),
    viewAllBtn: document.querySelector("#view-all-btn"),
    areas: document.querySelector("#food-area"),
    navItems: document.querySelectorAll(".nav-link"),
    areaContainer: document.querySelector("#food-area"),
    activeClasses: ["bg-emerald-50", "text-emerald-700"],
    inactiveClasses: ["text-gray-600", "hover:bg-gray-50"],
    activeArea: ["bg-emerald-600", "text-white", "hover:bg-emerald-700"],
    inactiveArea: ["bg-gray-100", "text-gray-700", "hover:bg-gray-200"],
    allAreas: [],
    allCategories: [],
    allRecipes: [],
    isExpanded: false,
    recipeGrid: document.querySelector("#recipes-grid"),
    gridViewBtn: document.querySelector("#grid-view-btn"),
    listViewBtn: document.querySelector("#list-view-btn"),
    mealDetails: document.querySelector("#meal-details")
  };

  setupEventListeners();
  initProductScannerEvents();
  setupQuickActionButtons();

  // جلب البيانات الأولية
  displayCategories();
  displayAreas();
  displayRecipes();
  displayProductCategories();
  renderFoodLogPage();

  // فتح الصفحة الافتراضية
  showSection("#meals-section");
});

// =============================================================================
// 4. MOBILE SIDEBAR & OVERLAY CONTROLS
// =============================================================================
function initMobileSidebar() {
  const sidebar = document.querySelector("#sidebar");
  const overlay = document.querySelector("#sidebar-overlay");
  const closeBtn = document.querySelector("#sidebar-close-btn");

  // البحث عن أزرار فتح القائمة في الهيدر والموبايل
  const openBtns = document.querySelectorAll("#sidebar-open-btn, #sidebar-toggle-btn, #menu-btn, .mobile-menu-btn, button[aria-label='Open menu']");

  function openSidebar() {
    if (sidebar) {
      sidebar.classList.remove("-translate-x-full");
      sidebar.classList.add("translate-x-0");
    }
    if (overlay) {
      overlay.classList.remove("hidden");
    }
  }

  function closeSidebar() {
    if (sidebar) {
      sidebar.classList.add("-translate-x-full");
      sidebar.classList.remove("translate-x-0");
    }
    if (overlay) {
      overlay.classList.add("hidden");
    }
  }

  openBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openSidebar();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeSidebar);
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidebar);
  }

  // إغلاق المنيو تلقائياً عند الضغط على أي لينك داخل الموبايل
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1024) {
        closeSidebar();
      }
    });
  });
}

function hideLoadingOverlay() {
  const loadingOverlay = document.querySelector("#app-loading-overlay");
  if (loadingOverlay) {
    loadingOverlay.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => {
      loadingOverlay.classList.add("hidden");
    }, 500);
  }
}

// =============================================================================
// 5. MEALS & RECIPES MODULE
// =============================================================================
async function displayAreas() {
  try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
    const data = await response.json();
    initData.allAreas = data.results || [];
    renderAreas(initData.allAreas);
  } catch (error) {
    console.error("Error in displayAreas:", error);
  }
}

function renderAreas(list) {
  let box = "";
  let bigBox = ` <button
    onclick="filterByArea('all')"
    class="area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all cursor-pointer"
    >
      All Recipes
    </button>`;

  for (let i = 0; i < list.length; i++) {
    const areaName = list[i].name || list[i].strArea || list[i].area;
    box += ` <button
        onclick="filterByArea('${areaName}')"
        class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all cursor-pointer"
        >
          ${areaName}
        </button>`;
  }
  bigBox += box;
  if (initData.areas) {
    initData.areas.innerHTML = bigBox;
  }
}

async function displayCategories() {
  try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/meals/categories");
    const data = await response.json();
    initData.allCategories = data.results || [];
    renderCategories(initData.allCategories.slice(0, 12));
  } catch (error) {
    console.error("Error in displayCategories:", error);
  }
}

function renderCategories(list) {
  let box = "";
  for (let i = 0; i < list.length; i++) {
    const catName = list[i].name;
    const style = categoryStyles[catName] || defaultStyle;

    box += `
      <div
        onclick="filterByCategory('${catName}')"
        class="category-card bg-gradient-to-br ${style.bg} rounded-xl p-3 border ${style.border} hover:shadow-md cursor-pointer transition-all group"
        data-category="${catName}"
      >
        <div class="flex items-center gap-2.5">
          <div
            class="text-white w-9 h-9 bg-gradient-to-br ${style.iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
          >
            <i class="fa-solid ${style.icon}"></i>
          </div>
          <div>
            <h3 class="text-sm font-bold text-gray-900">${catName}</h3>
          </div>
        </div>
      </div>
    `;
  }

  if (initData.categoriesGrid) {
    initData.categoriesGrid.innerHTML = box;
  }
}

async function displayRecipes() {
  try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/meals/random?count=25");
    const data = await response.json();
    initData.allRecipes = data.results || [];
    renderCurrentView();
  } catch (error) {
    console.error("Error in displayRecipes:", error);
  }
}

function renderCurrentView() {
  if (!initData.allRecipes) return;

  if (currentView === "grid") {
    renderRCard(initData.allRecipes);
  } else if (currentView === "list") {
    renderRCardList(initData.allRecipes);
  }
}

function renderRCard(list) {
  let box = "";
  if (initData.recipeGrid) {
    initData.recipeGrid.classList.remove("grid-cols-2");
    initData.recipeGrid.classList.add("grid-cols-4");
  }

  for (let i = 0; i < list.length; i++) {
    let rawText = "";
    if (Array.isArray(list[i].instructions)) {
      rawText = list[i].instructions.join(" ");
    } else if (typeof list[i].instructions === "string") {
      rawText = list[i].instructions;
    }

    const shortInstructions = rawText ? rawText.split(" ").slice(0, 10).join(" ") + "..." : "";
    const mealId = list[i].id || list[i].idMeal;

    box += ` <div
              onclick="getMealDetails('${mealId}')"
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${mealId}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${list[i].thumbnail || list[i].strMealThumb}"
                  alt="${list[i].name || list[i].strMeal}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${list[i].category || list[i].strCategory || "Recipe"}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${list[i].area || list[i].strArea || "Global"}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${list[i].name || list[i].strMeal}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${shortInstructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${list[i].category || list[i].strCategory || "Recipe"}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${list[i].area || list[i].strArea || "Global"}
                  </span>
                </div>
              </div>
            </div>`;
  }
  if (initData.recipeGrid) {
    initData.recipeGrid.innerHTML = box;
  }
}

function renderRCardList(list) {
  let box = "";
  if (initData.recipeGrid) {
    initData.recipeGrid.classList.remove("grid-cols-4");
    initData.recipeGrid.classList.add("grid-cols-2");
  }

  for (let i = 0; i < list.length; i++) {
    let rawText = "";
    if (Array.isArray(list[i].instructions)) {
      rawText = list[i].instructions.join(" ");
    } else if (typeof list[i].instructions === "string") {
      rawText = list[i].instructions;
    }

    const shortInstructions = rawText ? rawText.split(" ").slice(0, 10).join(" ") + "..." : "";
    const mealId = list[i].id || list[i].idMeal;

    box += ` <div onclick="getMealDetails('${mealId}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-row h-40" data-meal-id="${mealId}">
            <div class="relative overflow-hidden w-48 h-full">
                <img class="w-full object-cover group-hover:scale-110 transition-transform duration-500 h-full" src="${list[i].thumbnail || list[i].strMealThumb}" alt="${list[i].name || list[i].strMeal}" loading="lazy">
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                     ${list[i].name || list[i].strMeal}
                  </h3>
                  <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                      ${shortInstructions}
                  </p>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${list[i].category || list[i].strCategory || "Recipe"}
                    </span>
                    <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                       ${list[i].area || list[i].strArea || "Global"}
                    </span>
                </div>
            </div>
        </div>`;
  }
  if (initData.recipeGrid) {
    initData.recipeGrid.innerHTML = box;
  }
}

window.filterByArea = async function (areaName) {
  if (areaName === "all") {
    displayRecipes();
  } else {
    try {
      const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${areaName}&page=1&limit=25`);
      const data = await response.json();
      initData.allRecipes = data.results || [];
      renderCurrentView();
    } catch (error) {
      console.error("Error in filterByArea:", error);
    }
  }
};

window.filterByCategory = async function (categoryName) {
  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}&page=1&limit=25`);
    const data = await response.json();
    initData.allRecipes = data.results || [];
    renderCurrentView();
  } catch (error) {
    console.error("Error in filterByCategory:", error);
  }
};

window.searchRecipes = async function (searchTerm) {
  const query = searchTerm.trim();

  if (!query) {
    displayRecipes();
    return;
  }

  try {
    const param = query.length === 1 ? `f=${query}` : `q=${encodeURIComponent(query)}`;
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?${param}&page=1&limit=25`);
    const data = await response.json();
    initData.allRecipes = data.results || [];
    renderCurrentView();
  } catch (error) {
    console.error("Error in searchRecipes:", error);
  }
};

// =============================================================================
// 6. MEAL DETAILS & NUTRITION ANALYSIS
// =============================================================================
window.getMealDetails = async function (mealId) {
  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`);
    const data = await response.json();
    const meal = data.result || data.meal || data;

    if (meal) {
      currentMealForLog = meal;
      renderMealDetails(meal);
      showSection("#meal-details");
      window.scrollTo({ top: 0, behavior: "smooth" });

      analyzeNutrition(meal);
    }
  } catch (error) {
    console.error("Error in getMealDetails:", error);
  }
};

function renderMealDetails(meal) {
  const mealDetailsSection = document.querySelector("#meal-details");
  if (!mealDetailsSection) return;

  let ingredientsList = [];
  if (meal.ingredients && Array.isArray(meal.ingredients)) {
    ingredientsList = meal.ingredients.map(ing => `
          <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
            <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300 cursor-pointer" />
            <span class="text-gray-700">
              <span class="font-medium text-gray-900">${ing.measure || ing.amount || ""}</span> ${ing.name || ing.ingredient || ""}
            </span>
          </div>
        `);
  } else {
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredientsList.push(`
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300 cursor-pointer" />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${measure || ""}</span> ${ingredient}
                    </span>
                  </div>
                `);
      }
    }
  }

  let instructionsArray = [];
  if (Array.isArray(meal.instructions)) {
    instructionsArray = meal.instructions;
  } else if (typeof (meal.instructions || meal.strInstructions) === "string") {
    const rawInst = meal.instructions || meal.strInstructions;
    instructionsArray = rawInst.split(/\r?\n/).filter(step => step.trim().length > 0);
  }

  const instructionsHTML = instructionsArray.map((step, index) => `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
            ${index + 1}
          </div>
          <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
        </div>
    `).join("");

  let youtubeEmbed = "";
  const youtubeUrl = meal.youtube || meal.strYoutube;
  if (youtubeUrl) {
    const videoId = youtubeUrl.includes("v=") ? youtubeUrl.split("v=")[1].split("&")[0] : youtubeUrl.split("/").pop();
    youtubeEmbed = `https://www.youtube.com/embed/${videoId}`;
  }

  const mealTitle = meal.name || meal.strMeal || "Recipe Details";
  const mealThumb = meal.thumbnail || meal.strMealThumb || "https://placehold.co/600x400";
  const mealCategory = meal.category || meal.strCategory || "Recipe";
  const mealArea = meal.area || meal.strArea || "Global";
  const mealTags = meal.tags || meal.strTags || "";
  const mealId = meal.id || meal.idMeal || "";

  mealDetailsSection.innerHTML = `
        <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            onclick="backToRecipes()"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors cursor-pointer"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${mealThumb}"
                alt="${mealTitle}"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3 flex-wrap">
                  <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${mealCategory}</span>
                  <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${mealArea}</span>
                  ${mealTags ? `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${mealTags}</span>` : ""}
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${mealTitle}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">Calculating...</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              onclick="openLogModal()"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all cursor-pointer"
              data-meal-id="${mealId}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column -->
            <div class="lg:col-span-2 space-y-8">
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto">${ingredientsList.length} items</span>
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${ingredientsList.join("")}
                </div>
              </div>

              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${instructionsHTML}
                </div>
              </div>

              ${youtubeEmbed ? `
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                  <iframe
                    src="${youtubeEmbed}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>` : ""}
            </div>

            <!-- Right Column (Nutrition Facts) -->
            <div class="space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Loading nutrition data...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    `;
}

async function analyzeNutrition(meal) {
  const nutritionContainer = document.querySelector("#nutrition-facts-container");
  const heroCalories = document.querySelector("#hero-calories");

  if (!USDA_API_KEY) {
    if (heroCalories) heroCalories.innerText = "N/A";
    if (nutritionContainer) {
      nutritionContainer.innerHTML = `<p class="text-sm text-gray-500">No API key provided.</p>`;
    }
    return;
  }

  let formattedIngredients = [];
  if (meal.ingredients && Array.isArray(meal.ingredients)) {
    formattedIngredients = meal.ingredients.map(ing => {
      if (typeof ing === "string") return ing;
      const amount = ing.measure || ing.amount || "";
      const name = ing.name || ing.ingredient || "";
      return `${amount} ${name}`.trim();
    }).filter(item => item.length > 0);
  } else {
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        formattedIngredients.push(`${measure || ""} ${ingredient}`.trim());
      }
    }
  }

  try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": USDA_API_KEY
      },
      body: JSON.stringify({
        title: meal.name || meal.strMeal || "Recipe",
        ingredients: formattedIngredients
      })
    });

    const result = await response.json();

    if (result.success && result.data) {
      currentNutritionData = result.data;
      renderNutritionFacts(result.data);
    } else {
      throw new Error(result.error?.message || "Failed to analyze nutrition");
    }

  } catch (error) {
    console.error("Error analyzing nutrition:", error);
    if (heroCalories) heroCalories.innerText = "N/A";
    if (nutritionContainer) {
      nutritionContainer.innerHTML = `
              <div class="p-4 bg-red-50 text-red-600 rounded-xl text-sm text-center">
                Could not load nutrition facts. Check API Key.
              </div>
            `;
    }
  }
}

function renderNutritionFacts(data) {
  const perServing = data.perServing || {};
  const totals = data.totals || {};
  const servings = data.servings || 1;

  const heroServings = document.querySelector("#hero-servings");
  const heroCalories = document.querySelector("#hero-calories");
  if (heroServings) heroServings.innerText = `${servings} servings`;
  if (heroCalories) heroCalories.innerText = `${Math.round(perServing.calories || 0)} cal/serving`;

  const nutritionContainer = document.querySelector("#nutrition-facts-container");
  if (!nutritionContainer) return;

  nutritionContainer.innerHTML = `
      <p class="text-sm text-gray-500 mb-4">Per serving (${servings} servings total)</p>

      <div class="text-center py-4 mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
        <p class="text-sm text-gray-600">Calories per serving</p>
        <p class="text-4xl font-bold text-emerald-600">${Math.round(perServing.calories || 0)}</p>
        <p class="text-xs text-gray-500 mt-1">Total: ${Math.round(totals.calories || 0)} cal</p>
      </div>

      <div class="space-y-4">
        <!-- Protein -->
        <div>
          <div class="flex items-center justify-between mb-1 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span class="text-gray-700">Protein</span>
            </div>
            <span class="font-bold text-gray-900">${Math.round(perServing.protein || 0)}g</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div class="bg-emerald-500 h-2 rounded-full" style="width: ${Math.min(100, Math.round(perServing.protein || 0))}%"></div>
          </div>
        </div>

        <!-- Carbs -->
        <div>
          <div class="flex items-center justify-between mb-1 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-blue-500"></div>
              <span class="text-gray-700">Carbs</span>
            </div>
            <span class="font-bold text-gray-900">${Math.round(perServing.carbs || 0)}g</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div class="bg-blue-500 h-2 rounded-full" style="width: ${Math.min(100, Math.round(perServing.carbs || 0))}%"></div>
          </div>
        </div>

        <!-- Fat -->
        <div>
          <div class="flex items-center justify-between mb-1 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-purple-500"></div>
              <span class="text-gray-700">Fat</span>
            </div>
            <span class="font-bold text-gray-900">${Math.round(perServing.fat || 0)}g</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div class="bg-purple-500 h-2 rounded-full" style="width: ${Math.min(100, Math.round(perServing.fat || 0))}%"></div>
          </div>
        </div>

        <!-- Fiber -->
        <div>
          <div class="flex items-center justify-between mb-1 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-orange-500"></div>
              <span class="text-gray-700">Fiber</span>
            </div>
            <span class="font-bold text-gray-900">${Math.round(perServing.fiber || 0)}g</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div class="bg-orange-500 h-2 rounded-full" style="width: ${Math.min(100, Math.round(perServing.fiber || 0))}%"></div>
          </div>
        </div>

        <!-- Sugar -->
        <div>
          <div class="flex items-center justify-between mb-1 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-pink-500"></div>
              <span class="text-gray-700">Sugar</span>
            </div>
            <span class="font-bold text-gray-900">${Math.round(perServing.sugar || 0)}g</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-2">
            <div class="bg-pink-500 h-2 rounded-full" style="width: ${Math.min(100, Math.round(perServing.sugar || 0))}%"></div>
          </div>
        </div>
      </div>
    `;
}

// =============================================================================
// 7. LOGGING MODALS & LOCAL STORAGE
// =============================================================================
window.openLogModal = function () {
  if (!currentMealForLog) return;

  selectedServings = 1;
  const counter = document.querySelector("#modal-servings-count");
  if (counter) counter.value = selectedServings;

  const mealImg = currentMealForLog.thumbnail || currentMealForLog.strMealThumb;
  const mealTitle = currentMealForLog.name || currentMealForLog.strMeal;

  const modalImg = document.querySelector("#modal-meal-img");
  const modalTitle = document.querySelector("#modal-meal-title");
  if (modalImg) modalImg.src = mealImg;
  if (modalTitle) modalTitle.innerText = mealTitle;

  updateModalEstimatedNutrition();

  const modal = document.querySelector("#log-meal-modal");
  if (modal) modal.classList.remove("hidden");
};

window.closeLogModal = function () {
  const modal = document.querySelector("#log-meal-modal");
  if (modal) modal.classList.add("hidden");
};

window.changeServings = function (delta) {
  selectedServings = Math.max(1, selectedServings + delta);
  const counter = document.querySelector("#modal-servings-count");
  if (counter) counter.value = selectedServings;
  updateModalEstimatedNutrition();
};

function updateModalEstimatedNutrition() {
  const perServing = currentNutritionData?.perServing || { calories: 0, protein: 0, carbs: 0, fat: 0 };

  const elCal = document.querySelector("#modal-cal");
  const elProt = document.querySelector("#modal-protein");
  const elCarb = document.querySelector("#modal-carbs");
  const elFat = document.querySelector("#modal-fat");

  if (elCal) elCal.innerText = Math.round((perServing.calories || 0) * selectedServings);
  if (elProt) elProt.innerText = `${Math.round((perServing.protein || 0) * selectedServings)}g`;
  if (elCarb) elCarb.innerText = `${Math.round((perServing.carbs || 0) * selectedServings)}g`;
  if (elFat) elFat.innerText = `${Math.round((perServing.fat || 0) * selectedServings)}g`;
}

window.confirmLogMeal = function () {
  closeLogModal();

  const perServing = currentNutritionData?.perServing || { calories: 0, protein: 0, carbs: 0, fat: 0 };
  const mealTitle = currentMealForLog.name || currentMealForLog.strMeal;
  const mealImg = currentMealForLog.thumbnail || currentMealForLog.strMealThumb;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const loggedItem = {
    id: Date.now(),
    title: mealTitle,
    image: mealImg,
    servings: selectedServings,
    time: timeStr,
    calories: Math.round((perServing.calories || 0) * selectedServings),
    protein: Math.round((perServing.protein || 0) * selectedServings),
    carbs: Math.round((perServing.carbs || 0) * selectedServings),
    fat: Math.round((perServing.fat || 0) * selectedServings)
  };

  const currentLogs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  currentLogs.unshift(loggedItem);
  localStorage.setItem("foodLogs", JSON.stringify(currentLogs));

  showSuccessMessage(mealTitle, selectedServings, loggedItem.calories);
  renderFoodLogPage();
};

function showSuccessMessage(title, servings, calories) {
  const successModal = document.querySelector("#log-success-modal");
  const msgText = document.querySelector("#success-msg-text");
  const calText = document.querySelector("#success-cal-text");

  if (msgText) msgText.innerText = `${title} (${servings} serving${servings > 1 ? "s" : ""}) has been added to your daily log.`;
  if (calText) calText.innerText = `+${calories} calories`;

  if (successModal) {
    successModal.classList.remove("hidden");
    setTimeout(() => {
      successModal.classList.add("hidden");
    }, 2000);
  }
}

// =============================================================================
// 8. FOOD LOG PAGE MODULE & WEEKLY CARDS
// =============================================================================
function renderFoodLogPage() {
  const logs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  const container = document.querySelector("#logged-items-list");
  const clearBtn = document.querySelector("#clear-foodlog");
  const countTitle = document.querySelector("#foodlog-today-section h4");
  const dateEl = document.querySelector("#foodlog-date");

  if (dateEl) {
    const today = new Date();
    const options = { weekday: "long", month: "short", day: "numeric" };
    dateEl.innerText = today.toLocaleDateString("en-US", options);
  }

  if (countTitle) countTitle.innerText = `Logged Items (${logs.length})`;
  if (clearBtn) {
    clearBtn.style.display = logs.length > 0 ? "inline-flex" : "none";
    clearBtn.onclick = clearAllLogs;
  }

  let totalCal = 0, totalProtein = 0, totalCarbs = 0, totalFat = 0;
  logs.forEach(item => {
    totalCal += item.calories || 0;
    totalProtein += item.protein || 0;
    totalCarbs += item.carbs || 0;
    totalFat += item.fat || 0;
  });

  const targetCal = 2000, targetProtein = 50, targetCarbs = 250, targetFat = 65;
  const progressBarsContainer = document.querySelector("#foodlog-today-section .grid");

  if (progressBarsContainer) {
    const calPercent = Math.min(100, Math.round((totalCal / targetCal) * 100));
    const proteinPercent = Math.min(100, Math.round((totalProtein / targetProtein) * 100));
    const carbsPercent = Math.min(100, Math.round((totalCarbs / targetCarbs) * 100));
    const fatPercent = Math.min(100, Math.round((totalFat / targetFat) * 100));

    progressBarsContainer.innerHTML = `
          <!-- Calories -->
          <div class="bg-emerald-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Calories</span>
              <span class="text-sm text-gray-500">${totalCal} / ${targetCal} kcal</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-emerald-500 h-2.5 rounded-full" style="width: ${calPercent}%"></div>
            </div>
          </div>

          <!-- Protein -->
          <div class="bg-blue-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Protein</span>
              <span class="text-sm text-gray-500">${totalProtein} / ${targetProtein} g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-blue-500 h-2.5 rounded-full" style="width: ${proteinPercent}%"></div>
            </div>
          </div>

          <!-- Carbs -->
          <div class="bg-amber-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Carbs</span>
              <span class="text-sm text-gray-500">${totalCarbs} / ${targetCarbs} g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-amber-500 h-2.5 rounded-full" style="width: ${carbsPercent}%"></div>
            </div>
          </div>

          <!-- Fat -->
          <div class="bg-purple-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Fat</span>
              <span class="text-sm text-gray-500">${totalFat} / ${targetFat} g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-purple-500 h-2.5 rounded-full" style="width: ${fatPercent}%"></div>
            </div>
          </div>
        `;
  }

  if (container) {
    if (logs.length === 0) {
      container.innerHTML = `
              <div class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">Add meals from the Meals page or scan products</p>
              </div>
            `;
    } else {
      container.innerHTML = logs.map(item => `
              <div class="flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
                <div class="flex items-center gap-4">
                  <img src="${item.image}" alt="${item.title}" class="w-14 h-14 rounded-xl object-cover" />
                  <div>
                    <h4 class="font-bold text-gray-900 text-sm mb-1">${item.title}</h4>
                    <div class="flex items-center gap-2 text-xs text-gray-500">
                      <span>${item.servings} serving${item.servings > 1 ? "s" : ""}</span>
                      <span>•</span>
                      <span class="text-emerald-600 font-medium">Recipe</span>
                      <span>•</span>
                      <span>${item.time}</span>
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-6">
                  <div class="text-right">
                    <span class="text-lg font-bold text-emerald-600">${item.calories}</span>
                    <span class="text-xs text-gray-500 block">kcal</span>
                  </div>

                  <div class="flex items-center gap-2 text-xs font-semibold">
                    <span class="px-2 py-1 bg-gray-100 text-gray-700 rounded-md">${item.protein}g P</span>
                    <span class="px-2 py-1 bg-amber-50 text-amber-700 rounded-md">${item.carbs}g C</span>
                    <span class="px-2 py-1 bg-purple-50 text-purple-700 rounded-md">${item.fat}g F</span>
                  </div>

                  <button onclick="deleteLogItem(${item.id})" class="text-gray-400 hover:text-red-500 transition-colors p-2 cursor-pointer">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            `).join("");
    }
  }

  // رسم بطاقات الـ Weekly Overview
  renderWeeklyChart();
}

function renderWeeklyChart() {
  const chartContainer = document.querySelector("#weekly-chart");
  if (!chartContainer) return;

  // حساب سعرات اليوم الفعلي من الـ LocalStorage
  const logs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  let todayCalories = 0;
  logs.forEach(item => {
    todayCalories += Number(item.calories) || 0;
  });

  const now = new Date();
  // تحديد يوم الأسبوع الحالي (Mon = 0, ..., Sun = 6)
  const currentDayOfWeek = (now.getDay() + 6) % 7;

  // حساب تاريخ يوم الاثنين من هذا الأسبوع
  const mondayDate = new Date(now);
  mondayDate.setDate(now.getDate() - currentDayOfWeek);

  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // توليد أيام الأسبوع السبعة بتواريخها
  const weekDays = dayNames.map((name, index) => {
    const d = new Date(mondayDate);
    d.setDate(mondayDate.getDate() + index);

    const isToday = index === currentDayOfWeek;
    const calories = isToday ? todayCalories : 0;

    return {
      name: name,
      dayNumber: d.getDate(),
      calories: calories,
      isToday: isToday
    };
  });

  chartContainer.className = "w-full bg-transparent py-2";
  chartContainer.innerHTML = `
      <div class="grid grid-cols-7 gap-2 sm:gap-3 text-center">
        ${weekDays.map(day => `
          <div class="flex flex-col items-center justify-center py-4 px-2 rounded-2xl transition-all ${day.isToday
      ? "bg-indigo-50/80 border border-indigo-100/60"
      : "hover:bg-gray-50/80"
    }">
            <span class="text-xs sm:text-sm font-medium ${day.isToday ? "text-indigo-600" : "text-gray-500"} mb-1">
              ${day.name}
            </span>
            <span class="text-base sm:text-lg font-bold ${day.isToday ? "text-gray-900" : "text-gray-900"} mb-3">
              ${day.dayNumber}
            </span>
            <span class="text-sm sm:text-base font-bold ${day.calories > 0 ? "text-emerald-600" : "text-gray-300"}">
              ${day.calories}
            </span>
            <span class="text-[11px] font-medium text-gray-400">
              kcal
            </span>
          </div>
        `).join("")}
      </div>
    `;
}

window.deleteLogItem = function (id) {
  let logs = JSON.parse(localStorage.getItem("foodLogs") || "[]");
  logs = logs.filter(item => item.id !== id);
  localStorage.setItem("foodLogs", JSON.stringify(logs));
  renderFoodLogPage();
};

window.clearAllLogs = function () {
  localStorage.removeItem("foodLogs");
  renderFoodLogPage();
};

// =============================================================================
// 9. PRODUCT SCANNER & SEARCH MODULE
// =============================================================================
async function displayProductCategories() {
  const container = document.querySelector("#product-categories");
  if (!container) return;

  try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/products/categories");
    const data = await response.json();
    const categories = data.results || data.categories || data.data || data || [];
    renderProductCategories(categories);
  } catch (error) {
    console.error("Error loading product categories:", error);
  }
}

function renderProductCategories(categories) {
  const container = document.querySelector("#product-categories");
  if (!container || !categories || categories.length === 0) return;

  container.innerHTML = categories.map((cat, index) => {
    const catName = typeof cat === "string" ? cat : (cat.name || cat.title || cat.category || "");
    if (!catName) return "";

    const lower = catName.toLowerCase();
    const matchKey = Object.keys(productCategoryTheme).find(k => lower.includes(k));

    let bgColor = defaultPalette[index % defaultPalette.length];
    let icon = "fa-tag";

    if (matchKey) {
      bgColor = productCategoryTheme[matchKey].bg;
      icon = productCategoryTheme[matchKey].icon;
    }

    return `
          <button
            type="button"
            onclick="onProductCategoryClick('${catName.replace(/'/g, "\\'")}')"
            style="background-color: ${bgColor};"
            class="product-category-btn px-4 py-2.5 text-white rounded-xl text-sm font-semibold whitespace-nowrap shadow-sm hover:opacity-90 hover:shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
            data-category="${catName}"
          >
            <i class="fa-solid ${icon}"></i>
            <span>${catName}</span>
          </button>
        `;
  }).join("");
}

window.onProductCategoryClick = function (categoryName) {
  const input = document.querySelector("#product-search-input");
  if (input) input.value = categoryName;
  searchProducts(categoryName);
};

window.searchProducts = async function (queryText) {
  const inputEl = document.querySelector("#product-search-input");
  const query = queryText ? queryText.trim() : (inputEl ? inputEl.value.trim() : "");

  if (!query) return;

  const countTitle = document.querySelector("#products-count");
  const grid = document.querySelector("#products-grid");

  if (countTitle) countTitle.innerText = `Searching for "${query}"...`;
  if (grid) {
    grid.innerHTML = `
          <div class="col-span-full text-center py-12 text-gray-500">
            <i class="fa-solid fa-spinner fa-spin text-3xl mb-3 text-emerald-600"></i>
            <p>Loading products...</p>
          </div>
        `;
  }

  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(query)}&page=1&limit=24`);
    const data = await response.json();

    allProductsList = data.results || data.products || data.data || [];
    currentNutriGrade = "";
    highlightActiveNutriFilter("");

    renderFilteredProducts();

    if (countTitle) {
      countTitle.innerText = `Found ${allProductsList.length} products for "${query}"`;
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    if (countTitle) countTitle.innerText = "Error loading products.";
    if (grid) grid.innerHTML = `<p class="col-span-full text-center text-red-500 py-8">Failed to fetch products.</p>`;
  }
};

window.lookupBarcode = async function () {
  const barcodeInput = document.querySelector("#barcode-input");
  const barcode = barcodeInput ? barcodeInput.value.trim() : "";
  if (!barcode) return;

  const countTitle = document.querySelector("#products-count");
  if (countTitle) countTitle.innerText = `Looking up barcode: ${barcode}...`;

  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(barcode)}&page=1&limit=1`);
    const data = await response.json();

    allProductsList = data.results || data.products || data.data || [];
    currentNutriGrade = "";
    highlightActiveNutriFilter("");

    renderFilteredProducts();

    if (countTitle) {
      countTitle.innerText = allProductsList.length ? `Found product for barcode: ${barcode}` : `No product found for barcode: ${barcode}`;
    }
  } catch (error) {
    console.error("Error looking up barcode:", error);
  }
};

window.filterByNutriScore = function (grade) {
  currentNutriGrade = (grade || "").toLowerCase();
  highlightActiveNutriFilter(currentNutriGrade);
  renderFilteredProducts();
};

function highlightActiveNutriFilter(activeGrade) {
  document.querySelectorAll(".nutri-score-filter").forEach(btn => {
    const btnGrade = (btn.dataset.grade || "").toLowerCase();
    if (btnGrade === activeGrade) {
      btn.classList.add("ring-2", "ring-offset-2", "ring-emerald-600", "font-black");
    } else {
      btn.classList.remove("ring-2", "ring-offset-2", "ring-emerald-600", "font-black");
    }
  });
}

function renderFilteredProducts() {
  let list = allProductsList;
  if (currentNutriGrade) {
    list = allProductsList.filter(item => {
      const g = (item.nutritionGrade || item.grade || item.nutriscore_grade || "").toLowerCase();
      return g === currentNutriGrade;
    });
  }
  renderProducts(list);
}

function renderProducts(list) {
  const grid = document.querySelector("#products-grid");
  if (!grid) return;

  if (!list || list.length === 0) {
    grid.innerHTML = `
          <div class="col-span-full text-center py-12 text-gray-400">
            <i class="fa-solid fa-box-open text-4xl mb-3"></i>
            <p class="text-base font-medium">No products found</p>
          </div>
        `;
    return;
  }

  grid.innerHTML = list.map(p => {
    const title = p.name || "Product Name";
    const brand = p.brand || "Brand";
    const img = p.image || "https://placehold.co/400x300?text=No+Image";
    const barcode = p.barcode || "";

    const grade = (p.nutritionGrade || "e").toUpperCase();
    const nova = p.novaGroup || "4";

    const nut = p.nutrients || {};
    const calories = Math.round(Number(nut.calories) || 0);
    const protein = (Number(nut.protein) || 0).toFixed(1);
    const carbs = (Number(nut.carbs) || 0).toFixed(1);
    const fat = (Number(nut.fat) || 0).toFixed(1);
    const sugar = (Number(nut.sugar) || 0).toFixed(1);

    const gradeColors = {
      A: "bg-emerald-600",
      B: "bg-lime-500",
      C: "bg-yellow-500",
      D: "bg-orange-500",
      E: "bg-red-500"
    };
    const gradeBg = gradeColors[grade] || "bg-red-500";

    return `
          <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group border border-gray-100" data-barcode="${barcode}">
            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
              <img
                class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                src="${img}"
                alt="${title}"
                loading="lazy"
                onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center\\'><i class=\\'fa-solid fa-box text-gray-400 text-2xl\\'></i></div>'"
              />
              
              <!-- Nutri-Score Badge -->
              <div class="absolute top-2 left-2 ${gradeBg} text-white text-xs font-bold px-2 py-1 rounded uppercase">
                Nutri-Score ${grade}
              </div>

              <!-- NOVA Badge -->
              <div class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${nova}">
                ${nova}
              </div>
            </div>

            <div class="p-4">
              <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${brand}</p>
              <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                ${title}
              </h3>

              <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                <span><i class="fa-solid fa-fire mr-1 text-orange-500"></i>${calories} kcal/100g</span>
              </div>

              <!-- Mini Nutrition -->
              <div class="grid grid-cols-4 gap-1 text-center">
                <div class="bg-emerald-50 rounded p-1.5">
                  <p class="text-xs font-bold text-emerald-700">${protein}g</p>
                  <p class="text-[10px] text-gray-500">Protein</p>
                </div>
                <div class="bg-blue-50 rounded p-1.5">
                  <p class="text-xs font-bold text-blue-700">${carbs}g</p>
                  <p class="text-[10px] text-gray-500">Carbs</p>
                </div>
                <div class="bg-purple-50 rounded p-1.5">
                  <p class="text-xs font-bold text-purple-700">${fat}g</p>
                  <p class="text-[10px] text-gray-500">Fat</p>
                </div>
                <div class="bg-orange-50 rounded p-1.5">
                  <p class="text-xs font-bold text-orange-700">${sugar}g</p>
                  <p class="text-[10px] text-gray-500">Sugar</p>
                </div>
              </div>
            </div>
          </div>
        `;
  }).join("");
}

function initProductScannerEvents() {
  const searchBtn = document.querySelector("#search-product-btn");
  const searchInput = document.querySelector("#product-search-input");
  const barcodeBtn = document.querySelector("#lookup-barcode-btn");
  const barcodeInput = document.querySelector("#barcode-input");

  if (searchBtn) {
    searchBtn.onclick = () => searchProducts();
  }
  if (searchInput) {
    searchInput.onkeypress = (e) => {
      if (e.key === "Enter") searchProducts();
    };
  }

  if (barcodeBtn) {
    barcodeBtn.onclick = () => lookupBarcode();
  }
  if (barcodeInput) {
    barcodeInput.onkeypress = (e) => {
      if (e.key === "Enter") lookupBarcode();
    };
  }

  document.querySelectorAll(".nutri-score-filter").forEach(btn => {
    btn.onclick = function () {
      const grade = this.getAttribute("data-grade") || "";
      filterByNutriScore(grade);
    };
  });
}

// =============================================================================
// 10. NAVIGATION & EVENT LISTENERS
// =============================================================================
function showSection(targetSectionId) {
  const allSections = document.querySelectorAll(".switch-page");
  allSections.forEach(section => {
    section.classList.add("hidden");
  });

  let target = targetSectionId;
  if (target === "#meal-recipe") target = "#meals-section";

  const targetSection = document.querySelector(target);
  if (targetSection) {
    targetSection.classList.remove("hidden");
    if (target === "#foodlog-section") {
      renderFoodLogPage();
    }
  } else {
    const fallback = document.querySelector("#meals-section");
    if (fallback) fallback.classList.remove("hidden");
  }
}

window.backToRecipes = function () {
  showSection("#meals-section");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function navigateToPage(targetSectionId, sidebarHref) {
  showSection(targetSectionId);
  window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.classList.remove("bg-emerald-50", "text-emerald-700");
    link.classList.add("text-gray-600", "hover:bg-gray-50");

    if (link.getAttribute("href") === sidebarHref) {
      link.classList.remove("text-gray-600", "hover:bg-gray-50");
      link.classList.add("bg-emerald-50", "text-emerald-700");
    }
  });
}

function setupQuickActionButtons() {
  const quickBtns = document.querySelectorAll(".quick-log-btn");

  quickBtns.forEach(btn => {
    const text = btn.innerText.toLowerCase();

    if (text.includes("log a meal") || text.includes("add from recipes")) {
      btn.addEventListener("click", () => {
        navigateToPage("#meals-section", "#meal-recipe");
      });
    } else if (text.includes("scan product") || text.includes("barcode scanner")) {
      btn.addEventListener("click", () => {
        navigateToPage("#products-section", "#products-section");
      });
    }
  });
}

function setupEventListeners() {
  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      showSection(targetId);
    });
  });

  initData.navItems.forEach(item => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      initData.navItems.forEach(link => {
        link.classList.remove(...initData.activeClasses);
        link.classList.add(...initData.inactiveClasses);
      });
      this.classList.remove(...initData.inactiveClasses);
      this.classList.add(...initData.activeClasses);
    });
  });

  if (initData.gridViewBtn) {
    initData.gridViewBtn.addEventListener("click", () => {
      if (currentView !== "grid") {
        currentView = "grid";
        initData.gridViewBtn.classList.add("bg-white", "shadow-sm");
        initData.listViewBtn.classList.remove("bg-white", "shadow-sm");
        renderCurrentView();
      }
    });
  }

  if (initData.listViewBtn) {
    initData.listViewBtn.addEventListener("click", () => {
      if (currentView !== "list") {
        currentView = "list";
        initData.listViewBtn.classList.add("bg-white", "shadow-sm");
        initData.gridViewBtn.classList.remove("bg-white", "shadow-sm");
        renderCurrentView();
      }
    });
  }

  if (initData.viewAllBtn) {
    initData.viewAllBtn.addEventListener("click", function () {
      initData.isExpanded = !initData.isExpanded;
      if (initData.isExpanded) {
        renderCategories(initData.allCategories);
        this.innerHTML = `Show Less <i class="fa-solid fa-chevron-up text-xs"></i>`;
      } else {
        renderCategories(initData.allCategories.slice(0, 12));
        this.innerHTML = `View All <i class="fa-solid fa-chevron-right text-xs"></i>`;
      }
    });
  }

  if (initData.areaContainer) {
    initData.areaContainer.addEventListener("click", function (e) {
      const clickedBtn = e.target.closest(".area-btn");
      if (!clickedBtn || !initData.areaContainer.contains(clickedBtn)) return;
      const allBtns = initData.areaContainer.querySelectorAll(".area-btn");
      allBtns.forEach(btn => {
        btn.classList.remove(...initData.activeArea);
        btn.classList.add(...initData.inactiveArea);
      });
      clickedBtn.classList.remove(...initData.inactiveArea);
      clickedBtn.classList.add(...initData.activeArea);
    });
  }
}


window.openMobileMenu = function () {
  const sidebar = document.querySelector("#sidebar");
  const overlay = document.querySelector("#sidebar-overlay");

  if (sidebar) {
    sidebar.style.transform = "translateX(0%)";
    sidebar.classList.remove("-translate-x-full");
    sidebar.classList.add("translate-x-0");
  }
  if (overlay) {
    overlay.classList.remove("hidden");
    overlay.style.display = "block";
  }
};


window.closeMobileMenu = function () {
  const sidebar = document.querySelector("#sidebar");
  const overlay = document.querySelector("#sidebar-overlay");

  if (sidebar) {
    sidebar.style.transform = "translateX(-100%)";
    sidebar.classList.add("-translate-x-full");
    sidebar.classList.remove("translate-x-0");
  }
  if (overlay) {
    overlay.classList.add("hidden");
    overlay.style.display = "none";
  }
};


document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.querySelector("#sidebar-close-btn");
  const overlay = document.querySelector("#sidebar-overlay");

  if (closeBtn) {
    closeBtn.onclick = window.closeMobileMenu;
  }
  if (overlay) {
    overlay.onclick = window.closeMobileMenu;
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1024) {
        window.closeMobileMenu();
      }
    });
  });
});