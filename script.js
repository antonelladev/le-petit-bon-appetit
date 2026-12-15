const recipes = [
  {
    id: 'chaja', title: 'Postre chajá', tag: 'Favorito de Linda', category: 'fruta', time: 80,
    description: 'Bizcochuelo liviano, crema, duraznos y merengue crocante. Un clásico uruguayo para celebrar.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=760&q=82',
    ingredients: ['1 bizcochuelo de vainilla de 20 cm', '400 ml de crema para batir, bien fría', '3 cucharadas de azúcar', '1 lata de duraznos en almíbar', '150 g de merenguitos secos', 'Almíbar de los duraznos, para humedecer'],
    steps: ['Corta el bizcochuelo en tres capas. Escurre los duraznos y reserva el almíbar.', 'Bate la crema con el azúcar hasta que forme picos suaves. Corta los duraznos en láminas.', 'Humedece la primera capa con almíbar. Alterna crema, duraznos y bizcochuelo; cubre todo con crema.', 'Rompe los merenguitos por encima y alrededor. Refrigera al menos 3 horas antes de servir.']
  },
  {
    id: 'lemon-pie', title: 'Pie de limón', tag: 'Fresco y cítrico', category: 'fruta', time: 55,
    description: 'Base crocante, crema intensa de limón y una nube dorada de merengue.',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=760&q=82',
    ingredients: ['200 g de galletitas de vainilla', '90 g de manteca derretida', '1 lata de leche condensada', '3 yemas', '120 ml de jugo de limón', '3 claras y 150 g de azúcar para el merengue'],
    steps: ['Procesa las galletitas y mezcla con la manteca. Presiona en un molde y hornea 10 minutos a 180 °C.', 'Mezcla leche condensada, yemas y jugo de limón. Vierte sobre la base.', 'Hornea 15 minutos más y deja enfriar por completo.', 'Bate las claras con el azúcar a baño María y luego a velocidad alta. Cubre el pie y dora el merengue.']
  },
  {
    id: 'chocotorta', title: 'Chocotorta', tag: 'Sin horno', category: 'chocolate', time: 30,
    description: 'Capas de galletitas de chocolate y crema de dulce de leche. La torta que nunca falla.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=760&q=82',
    ingredients: ['400 g de galletitas de chocolate', '400 g de dulce de leche', '400 g de queso crema', '1 taza de leche o café frío', 'Cacao o chocolate rallado para terminar'],
    steps: ['Mezcla el dulce de leche con el queso crema hasta lograr una crema lisa.', 'Pasa cada galletita rápidamente por la leche o el café.', 'Arma capas de galletitas y crema en una fuente, terminando con crema.', 'Cubre y refrigera por lo menos 6 horas. Termina con cacao o chocolate rallado.']
  },
  {
    id: 'tiramisu', title: 'Tiramisú casero', tag: 'Para hacer con tiempo', category: 'frio', time: 35,
    description: 'Vainillas suaves, café y crema de mascarpone con una lluvia de cacao.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=760&q=82',
    ingredients: ['300 g de vainillas', '250 g de mascarpone', '3 huevos frescos', '80 g de azúcar', '250 ml de café fuerte, frío', 'Cacao amargo para espolvorear'],
    steps: ['Separa las claras de las yemas. Bate las yemas con el azúcar y mezcla con el mascarpone.', 'Bate las claras a nieve e incorpóralas a la crema con movimientos envolventes.', 'Moja las vainillas brevemente en el café y alterna capas con la crema.', 'Refrigera al menos 4 horas y espolvorea con cacao justo antes de servir.']
  },
  {
    id: 'brownies', title: 'Brownies de chocolate', tag: 'Bordes crocantes', category: 'chocolate', time: 40,
    description: 'Centro húmedo, superficie brillante y mucho chocolate. Mejor tibios.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=760&q=82',
    ingredients: ['200 g de chocolate semiamargo', '150 g de manteca', '200 g de azúcar', '3 huevos', '100 g de harina', 'Una pizca de sal y nueces opcionales'],
    steps: ['Derrite el chocolate con la manteca a baño María o en intervalos cortos de microondas.', 'Bate los huevos con el azúcar. Agrega el chocolate tibio.', 'Incorpora harina y sal sin batir de más. Añade nueces si quieres.', 'Vierte en un molde enmantecado y hornea 22–25 minutos a 180 °C. Deja enfriar antes de cortar.']
  },
  {
    id: 'cheesecake', title: 'Cheesecake de frutilla', tag: 'Frutal y cremoso', category: 'fruta', time: 70,
    description: 'Relleno suave sobre base de galletitas, con frutillas frescas y brillantes.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=760&q=82',
    ingredients: ['220 g de galletitas dulces', '100 g de manteca derretida', '600 g de queso crema', '180 g de azúcar', '3 huevos', '200 g de frutillas frescas'],
    steps: ['Mezcla las galletitas molidas con manteca y cubre la base de un molde desmontable.', 'Bate el queso crema con azúcar. Añade los huevos de a uno.', 'Vierte el relleno y hornea a 160 °C durante 50 minutos. El centro debe temblar un poquito.', 'Enfría dentro del horno apagado con la puerta entreabierta. Refrigera y decora con frutillas.']
  },
  {
    id: 'flan', title: 'Flan con caramelo', tag: 'De los de siempre', category: 'clasico', time: 75,
    description: 'Liso, suave y con caramelo casero. Un postre sencillo que siempre vuelve.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=760&q=82',
    ingredients: ['500 ml de leche', '5 huevos', '150 g de azúcar', '1 cucharadita de vainilla', '100 g de azúcar extra para el caramelo'],
    steps: ['Derrite los 100 g de azúcar en una sartén hasta obtener un caramelo ámbar. Cubre la flanera.', 'Mezcla los huevos con el azúcar restante y la vainilla. Agrega la leche tibia.', 'Cuela la mezcla en la flanera y cocina a baño María a 160 °C durante 60 minutos.', 'Deja enfriar, refrigera unas horas y desmolda con cuidado.']
  },
  {
    id: 'tres-leches', title: 'Torta tres leches', tag: 'Bien húmeda', category: 'frio', time: 65,
    description: 'Bizcochuelo esponjoso bañado en tres leches y cubierto con crema ligera.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=760&q=82',
    ingredients: ['1 bizcochuelo de vainilla', '200 ml de leche evaporada', '200 ml de leche condensada', '150 ml de crema de leche', '250 ml de crema para batir', 'Canela o frutillas para decorar'],
    steps: ['Pincha el bizcochuelo ya frío por toda la superficie con un tenedor.', 'Mezcla la leche evaporada, condensada y crema. Vierte despacio sobre la torta.', 'Tapa y refrigera por al menos 4 horas para que absorba bien.', 'Bate la crema hasta que forme picos suaves, cubre la torta y termina con canela o fruta.']
  }
];

const grid = document.querySelector('#recipe-grid');
const search = document.querySelector('#search');
const chips = [...document.querySelectorAll('.filter-chip')];
const empty = document.querySelector('.empty-state');
const savedCount = document.querySelector('#saved-count');
const savedToggle = document.querySelector('.saved-toggle');
const dialog = document.querySelector('#recipe-dialog');
let activeFilter = 'todas';
let showSaved = false;
let saved = new Set(JSON.parse(localStorage.getItem('bonappetit-saved') || '[]'));

function render() {
  const query = search.value.trim().toLocaleLowerCase('es');
  const visible = recipes.filter(recipe => {
    const matchesFilter = activeFilter === 'todas' || recipe.category === activeFilter;
    const matchesSaved = !showSaved || saved.has(recipe.id);
    const text = `${recipe.title} ${recipe.tag} ${recipe.description} ${recipe.ingredients.join(' ')}`.toLocaleLowerCase('es');
    return matchesFilter && matchesSaved && text.includes(query);
  });

  grid.innerHTML = visible.map((recipe, index) => `
    <article class="recipe-card" style="--card-index:${index}">
      <div class="recipe-visual">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
        <button class="save-button ${saved.has(recipe.id) ? 'saved' : ''}" data-save="${recipe.id}" aria-label="${saved.has(recipe.id) ? 'Quitar de favoritos' : 'Guardar'} ${recipe.title}" aria-pressed="${saved.has(recipe.id)}">${saved.has(recipe.id) ? '♥' : '♡'}</button>
        <span class="card-tag">${recipe.tag}</span>
      </div>
      <div class="card-body">
        <p class="card-overline">Un postre para recordar</p>
        <div class="card-title-row"><h3>${recipe.title}</h3><span class="card-time">◷ ${recipe.time} min</span></div>
        <p class="card-description">${recipe.description}</p>
        <button class="text-link" data-recipe="${recipe.id}">Ver receta <span>→</span></button>
      </div>
    </article>`).join('');
  empty.hidden = visible.length > 0;
  savedCount.textContent = saved.size;
}

function toggleSave(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  localStorage.setItem('bonappetit-saved', JSON.stringify([...saved]));
  render();
}

function showRecipe(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  dialog.querySelector('.dialog-body').innerHTML = `
    <div class="dialog-image" style="background-image:url('${recipe.image}')"></div>
    <div class="dialog-copy">
      <p class="eyebrow">Postre casero · ◷ ${recipe.time} min</p>
      <h2>${recipe.title}</h2>
      <p>${recipe.description}</p>
      <h3>Vas a necesitar</h3><ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}</ul>
      <h3>Manos a la obra</h3><ol>${recipe.steps.map(item => `<li>${item}</li>`).join('')}</ol>
    </div>`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

grid.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) return toggleSave(saveButton.dataset.save);
  const recipeButton = event.target.closest('[data-recipe]');
  if (recipeButton) showRecipe(recipeButton.dataset.recipe);
});
document.querySelector('.feature-card [data-recipe]').addEventListener('click', event => showRecipe(event.currentTarget.dataset.recipe));
search.addEventListener('input', render);
chips.forEach(chip => chip.addEventListener('click', () => {
  activeFilter = chip.dataset.filter;
  chips.forEach(item => item.classList.toggle('active', item === chip));
  render();
}));
savedToggle.addEventListener('click', () => {
  showSaved = !showSaved;
  savedToggle.setAttribute('aria-pressed', String(showSaved));
  savedToggle.querySelector('span').textContent = showSaved ? '♥' : '♡';
  render();
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
nav.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});

const progress = document.querySelector('.scroll-progress');
function updateProgress() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const revealTargets = document.querySelectorAll('.featured, .recipe-section, .note-section, .site-footer, .feature-card, .section-heading');
if ('IntersectionObserver' in window) {
  revealTargets.forEach(element => element.classList.add('reveal-target'));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  }), { threshold: 0.12 });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}
render();
