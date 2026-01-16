let currentRecipe = null;

function createRecipeCard(recipe) {
  const card = document.createElement('div');
  card.className = 'recipe-card';

  card.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.name}">
    <h4>
      <a href="#" class="recipe-title" data-id="${recipe.id}">
        ${recipe.name}
      </a>
    </h4>
    <p>${recipe.shortDescription}</p>
  `;

  return card;
}

function renderFeaturedRecipes() {
  const grid = document.getElementById('featured-grid');
  grid.innerHTML = '';

  featuredRecipes.forEach(recipe => {
    const card = createRecipeCard(recipe);
    grid.appendChild(card);
  });

  attachCardClickHandlers();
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

function openRecipeModal(recipeId) {
  const recipe = featuredRecipes.find(r => r.id === recipeId);
  if (!recipe) return;


  currentRecipe = {
  id: `local_${recipe.id}`,  
  title: recipe.name,
  subtitle: `${recipe.type} • Serves ${recipe.servings} • ${recipe.time} • ${recipe.difficulty}`,
  image: recipe.image,
  ingredients: recipe.ingredients,
  instructions: recipe.instructions
};

  const overlay = document.getElementById('recipe-modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const imgEl = document.getElementById('modal-image');
  const ingList = document.getElementById('modal-ingredients-list');
  const instrList = document.getElementById('modal-instructions-list');
  const saveBtn = document.querySelector('.save-recipe-btn');

  titleEl.textContent = currentRecipe.title;
  subtitleEl.textContent = currentRecipe.subtitle;
  imgEl.src = currentRecipe.image;
  imgEl.alt = currentRecipe.title;

  ingList.innerHTML = '';
  (recipe.ingredients || []).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ingList.appendChild(li);
  });

  instrList.innerHTML = '';
  (recipe.instructions || []).forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    instrList.appendChild(li);
  });

  saveBtn.dataset.id = currentRecipe.id;

  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeRecipeModal() {
  const overlay = document.getElementById('recipe-modal-overlay');
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedRecipes();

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

