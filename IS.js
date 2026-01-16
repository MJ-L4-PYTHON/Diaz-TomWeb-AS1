const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
let currentRecipe = null;

async function fetchByIngredient(ingredient) {
  const res = await fetch(`${API_BASE}/filter.php?i=${encodeURIComponent(ingredient)}`);
  const data = await res.json();
  return data.meals || [];
}

function createRecipeCard(meal) {
  const card = document.createElement('div');
  card.className = 'recipe-card';

  card.innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <h4>
      <a href="#" class="recipe-title" data-id="${meal.idMeal}">
        ${meal.strMeal}
      </a>
    </h4>
    <p>Dessert recipe from TheMealDB.</p>
  `;

  return card;
}

async function handleSearchSubmit(e) {
  e.preventDefault();

  const input = document.querySelector('.ingredient-search-bar input[type="text"]');
  const ingredient = input.value.trim().toLowerCase();
  const grid = document.getElementById('finder-grid');

  grid.innerHTML = '';

  if (!ingredient) {
    grid.innerHTML = '<p>Please enter an ingredient.</p>';
    return;
  }

  grid.innerHTML = '<p>Searching...</p>';

  try {
    const meals = await fetchByIngredient(ingredient);

    if (!meals.length) {
      grid.innerHTML = '<p>No recipes found with that ingredient.</p>';
      return;
    }

    const dessertMeals = [];
    for (const meal of meals) {
      const res = await fetch(`${API_BASE}/lookup.php?i=${meal.idMeal}`);
      const data = await res.json();
      const full = (data.meals || [])[0];
      if (full && full.strCategory === 'Dessert') {
        dessertMeals.push(meal);
      }
    }

    grid.innerHTML = '';

    if (!dessertMeals.length) {
      grid.innerHTML = '<p>No dessert recipes found with that ingredient.</p>';
      return;
    }

    dessertMeals.forEach(meal => {
      const card = createRecipeCard(meal);
      grid.appendChild(card);
    });

    attachCardClickHandlers();
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<p>Something went wrong. Please try again.</p>';
  }
}

function attachCardClickHandlers() {
  const links = document.querySelectorAll('.recipe-title');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.dataset.id;
      openRecipeModal(id);
    });
  });
}

async function openRecipeModal(mealId) {
  const overlay = document.getElementById('recipe-modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const imgEl = document.getElementById('modal-image');
  const ingList = document.getElementById('modal-ingredients-list');
  const instrList = document.getElementById('modal-instructions-list');
  const saveBtn = document.querySelector('.save-recipe-btn');

  try {
    const res = await fetch(`${API_BASE}/lookup.php?i=${mealId}`);
    const data = await res.json();
    const meal = (data.meals || [])[0];
    if (!meal) return;

    currentRecipe = {
      id: `api_${meal.idMeal}`,
      title: meal.strMeal,
      subtitle: `${meal.strCategory} • ${meal.strArea || 'Unknown origin'}`,
      image: meal.strMealThumb
    };

    titleEl.textContent = currentRecipe.title;
    subtitleEl.textContent = currentRecipe.subtitle;

    imgEl.src = currentRecipe.image;
    imgEl.alt = currentRecipe.title;

    ingList.innerHTML = '';
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const meas = meal[`strMeasure${i}`];
      if (ing && ing.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = `${meas ? meas : ''} ${ing}`.trim();
        ingList.appendChild(li);
      }
    }

    instrList.innerHTML = '';
    const steps = (meal.strInstructions || '').split(/\r?\n/).filter(s => s.trim() !== '');
    steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step.trim();
      instrList.appendChild(li);
    });

    saveBtn.dataset.id = currentRecipe.id;

    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
  } catch (err) {
    console.error(err);
  }
}

function closeRecipeModal() {
  const overlay = document.getElementById('recipe-modal-overlay');
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.ingredient-search-bar');
  form.addEventListener('submit', handleSearchSubmit);

  const overlay = document.getElementById('recipe-modal-overlay');
  const closeBtn = document.querySelector('.recipe-modal-close');

  closeBtn.addEventListener('click', closeRecipeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeRecipeModal();
    }
  });

  const saveBtn = document.querySelector('.save-recipe-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      if (!currentRecipe) return;

      try {
        const res = await fetch('/api/saved', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(currentRecipe)
        });
        const data = await res.json();
        if (!res.ok) {
          alert(data.error || 'Could not save recipe.');
          return;
        }
        saveBtn.textContent = 'Saved!';
        saveBtn.disabled = true;
      } catch (err) {
        alert('Network error when saving recipe.');
      }
    });
  }
});
