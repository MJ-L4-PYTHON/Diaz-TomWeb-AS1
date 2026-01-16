const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
let currentSavedRecipe = null;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('saved-grid');
  const placeholder = document.getElementById('saved-placeholder');
  const overlay = document.getElementById('recipe-modal-overlay');
  const closeBtn = document.querySelector('.recipe-modal-close');
  const removeBtn = document.querySelector('.remove-recipe-btn');

  async function loadSaved() {
    try {
      const res = await fetch('/api/saved');
      const recipes = await res.json();

      grid.innerHTML = '';

      if (!recipes.length) {
        placeholder.style.display = 'block';
        placeholder.textContent = "You haven't saved any recipes yet.";
        return;
      }

      placeholder.style.display = 'block';
      placeholder.textContent = 'Click a saved recipe to see details.';

      recipes.forEach(recipe => {
        const card = createSavedCard(recipe);
        grid.appendChild(card);
      });
    } catch (err) {
      console.error('Error loading saved recipes:', err);
      placeholder.style.display = 'block';
      placeholder.textContent = 'Could not load saved recipes.';
    }
  }

  function createSavedCard(recipe) {
    const card = document.createElement('div');
    card.className = 'saved-recipe-card';

    card.innerHTML = `
      <img src="${recipe.image || ''}" alt="${recipe.title || 'Saved recipe'}">
      <h4>
        <a href="#" class="recipe-title" data-id="${recipe.id}">
          ${recipe.title || 'Saved recipe'}
        </a>
      </h4>
      <p>${recipe.subtitle || ''}</p>
    `;

    card.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(recipe);
    });

    const titleLink = card.querySelector('.recipe-title');
    if (titleLink) {
      titleLink.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(recipe);
      });
    }

    return card;
  }

    async function openModal(recipe) {
    currentSavedRecipe = recipe;

    const titleEl = document.getElementById('modal-title');
    const subtitleEl = document.getElementById('modal-subtitle');
    const imgEl = document.getElementById('modal-image');
    const ingList = document.getElementById('modal-ingredients-list');
    const instrList = document.getElementById('modal-instructions-list');

    titleEl.textContent = recipe.title || recipe.name || 'Saved recipe';
    subtitleEl.textContent = recipe.subtitle || '';
    imgEl.src = recipe.image || '';
    imgEl.alt = recipe.title || recipe.name || 'Saved recipe';

    ingList.innerHTML = '';
    instrList.innerHTML = '';

    if (Array.isArray(recipe.ingredients) && recipe.ingredients.length) {
        recipe.ingredients.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        ingList.appendChild(li);
        });

        if (Array.isArray(recipe.instructions)) {
        recipe.instructions.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            instrList.appendChild(li);
        });
        }

    } else {
        let rawId = recipe.id || '';
        rawId = rawId.replace('api_', '').trim();

        if (rawId) {
        try {
            const res = await fetch(`${API_BASE}/lookup.php?i=${rawId}`);
            const data = await res.json();
            const meal = (data.meals || [])[0];

            if (meal) {
            for (let i = 1; i <= 20; i++) {
                const ing = meal[`strIngredient${i}`];
                const meas = meal[`strMeasure${i}`];
                if (ing && ing.trim() !== '') {
                const li = document.createElement('li');
                li.textContent = `${meas ? meas : ''} ${ing}`.trim();
                ingList.appendChild(li);
                }
            }

            const steps = (meal.strInstructions || '')
                .split(/\r?\n/)
                .filter(s => s.trim() !== '');

            steps.forEach(step => {
                const li = document.createElement('li');
                li.textContent = step.trim();
                instrList.appendChild(li);
            });
            }
        } catch (err) {
            console.error('Error fetching full details for saved recipe:', err);
        }
        }
    }

    if (removeBtn) {
        removeBtn.dataset.id = recipe.id;
    }

    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    }

  function closeModal() {
    overlay.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  if (removeBtn) {
    removeBtn.addEventListener('click', async () => {
      if (!currentSavedRecipe) return;
      const id = currentSavedRecipe.id;

      try {
        const res = await fetch(`/api/saved/${encodeURIComponent(id)}`, {
          method: 'DELETE'
        });
        const data = await res.json();
        if (!res.ok) {
          alert(data.error || 'Could not remove recipe.');
          return;
        }
        closeModal();
        loadSaved();
      } catch (err) {
        alert('Network error when removing recipe.');
      }
    });
  }

  loadSaved();
});
