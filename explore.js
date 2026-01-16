const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
let currentRecipe = null;


async function fetchDesserts() {
  const res = await fetch(`${API_BASE}/filter.php?c=Dessert`);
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

async function renderExploreRecipes() {
  const grid = document.getElementById('explore-grid');
  grid.innerHTML = 'Loading desserts...';

  try {
    const meals = await fetchDesserts();
    grid.innerHTML = '';

    meals.forEach(meal => {
      const card = createRecipeCard(meal);
      grid.appendChild(card);
    });

    attachCardClickHandlers();
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<p>Could not load recipes right now.</p>';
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
  renderExploreRecipes();

  const overlay = document.getElementById('recipe-modal-overlay');
  const closeBtn = document.querySelector('.recipe-modal-close');

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', closeRecipeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeRecipeModal();
      }
    });
  }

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



document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('explore-search-input');
  const searchBtn = document.getElementById('explore-search-btn');
  const grid = document.getElementById('explore-grid');

  if (!searchInput || !grid) return;

  function filterCards() {
    const query = searchInput.value.trim().toLowerCase();
    const cards = grid.querySelectorAll('.recipe-card');

    cards.forEach(card => {
      const titleEl = card.querySelector('h3, h4, .recipe-title');
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';

      if (!query || title.includes(query)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

  searchInput.addEventListener('input', filterCards);
});
