const recipes = [
  {
    id: 'chaja', title: 'Postre chajá', tag: 'Favorito de Linda', category: 'fruta', time: 80,
    description: 'Bizcochuelo liviano, crema, duraznos y merengue crocante. Un clásico uruguayo para celebrar.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRLKSdqGpSJM7P0GpnkB_L7GJn2-m4ANgLUnKTW-8_UAjjSTVACOzlPc9IUwjb_8Yzc01SwxEjz1DU96mycfz2GKA4GYWW5a0hl935Pj4PuV_dqx_dpHbeXKFMK28rbMdO3tx4zGkQJrrNzsiMZvU0eTERNv2ZyHDDOnZVkHyVBVbwi2KpyYs81jXqeBk/s1195/PostreChaja.png',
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
    image: 'https://images.unsplash.com/photo-1777389189801-56931d76e2ab?auto=format&fit=crop&w=900&q=82',
    ingredients: ['1 bizcochuelo de vainilla', '200 ml de leche evaporada', '200 ml de leche condensada', '150 ml de crema de leche', '250 ml de crema para batir', 'Canela o frutillas para decorar'],
    steps: ['Pincha el bizcochuelo ya frío por toda la superficie con un tenedor.', 'Mezcla la leche evaporada, condensada y crema. Vierte despacio sobre la torta.', 'Tapa y refrigera por al menos 4 horas para que absorba bien.', 'Bate la crema hasta que forme picos suaves, cubre la torta y termina con canela o fruta.']
  },
  {
    id: 'pavlova', title: 'Pavlova de frutilla', tag: 'Merengue y fruta', category: 'fruta', time: 210,
    description: 'Merengue crocante por fuera y suave por dentro, crema batida y frutillas frescas.',
    image: 'https://images.unsplash.com/photo-1641848373434-67a0dd5f9110?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['4 claras de huevo a temperatura ambiente', '220 g de azúcar', '1 cucharadita de almidón de maíz', '1 cucharadita de jugo de limón', '250 ml de crema para batir', '300 g de frutillas frescas'],
    steps: ['Bate las claras hasta que formen picos. Agrega el azúcar de a poco hasta obtener un merengue firme y brillante.', 'Incorpora el almidón y el limón. Forma un disco alto sobre papel de horno.', 'Hornea a 120 °C durante 90 minutos. Apaga el horno y deja que enfríe adentro.', 'Bate la crema, colócala sobre el merengue frío y termina con frutillas.']
  },
  {
    id: 'alfajores', title: 'Alfajores de maicena', tag: 'Para la merienda', category: 'clasico', time: 50,
    description: 'Tapitas suaves que se deshacen, dulce de leche y coco en los bordes.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Alfajores-de-maicena-biscuits-recipe.jpg',
    ingredients: ['200 g de manteca a temperatura ambiente', '150 g de azúcar', '3 yemas', '200 g de almidón de maíz', '100 g de harina', '1 cucharadita de polvo de hornear', 'Dulce de leche repostero y coco rallado'],
    steps: ['Bate la manteca con el azúcar. Agrega las yemas de a una.', 'Incorpora almidón, harina y polvo de hornear tamizados. Une sin amasar.', 'Estira la masa, corta círculos y hornea a 170 °C durante 8–10 minutos, sin dejar que doren.', 'Cuando estén fríos, rellena con dulce de leche y pasa los bordes por coco rallado.']
  },
  {
    id: 'mousse', title: 'Mousse de chocolate', tag: 'Suave y aireada', category: 'chocolate', time: 25,
    description: 'Chocolate intenso en una mousse liviana, lista para descansar en la heladera.',
    image: 'https://images.unsplash.com/photo-1530640866372-0ac81d94eea7?auto=format&fit=crop&w=900&q=82',
    ingredients: ['200 g de chocolate semiamargo', '3 huevos, separados', '30 g de azúcar', '200 ml de crema para batir', 'Una pizca de sal', 'Rulos de chocolate para servir'],
    steps: ['Derrite el chocolate a baño María y deja que entibie.', 'Bate las yemas con el azúcar e incorpóralas al chocolate.', 'Bate las claras con una pizca de sal hasta que estén firmes. Bate la crema aparte.', 'Integra primero la crema y luego las claras con movimientos envolventes. Refrigera 4 horas.']
  },
  {
    id: 'apple-crumble', title: 'Crumble de manzana', tag: 'Tibio y especiado', category: 'fruta', time: 55,
    description: 'Manzanas tiernas con canela y una cubierta dorada de avena y manteca.',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=760&q=82',
    ingredients: ['4 manzanas verdes', '2 cucharadas de azúcar rubia', '1 cucharadita de canela', '100 g de harina', '80 g de avena', '90 g de manteca fría', 'Helado de vainilla para acompañar'],
    steps: ['Corta las manzanas en cubos y mézclalas con azúcar y canela. Ponlas en una fuente.', 'Une harina, avena y manteca fría con los dedos hasta formar migas.', 'Reparte el crumble por encima y hornea a 180 °C durante 35–40 minutos.', 'Sirve tibio, solo o con una cucharada de helado de vainilla.']
  }
];


const savoryRecipes = [
  {
    id: 'pascualina', title: 'Pascualina', tag: 'Clásico casero', category: 'verduras', time: 75,
    description: 'Tarta hojaldrada de acelga y ricota, con huevos enteros en el relleno.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Pascualina_%28Uruguay%29.jpg',
    ingredients: ['2 tapas de masa para pascualina', '1 atado grande de acelga', '1 cebolla', '250 g de ricota', '4 huevos', '2 cucharadas de queso rallado', 'Sal, pimienta y nuez moscada'],
    steps: ['Lava la acelga y cocina las hojas unos minutos. Escurre muy bien y pica.', 'Dora la cebolla picada. Mezcla con acelga, ricota, queso y condimentos.', 'Forra una tartera con una tapa, agrega el relleno y forma cuatro huecos. Casca un huevo en cada uno.', 'Cubre con la otra tapa, sella los bordes y hornea a 190 °C durante 40–45 minutos.']
  },
  {
    id: 'torta-fiambre', title: 'Torta de fiambre', tag: 'Para compartir', category: 'horno', time: 55,
    description: 'Una torta salada suave y rendidora, rellena de jamón y queso.',
    image: 'https://images.unsplash.com/photo-1490556278693-b666672547a1?auto=format&fit=crop&w=900&q=82',
    ingredients: ['2 tazas de harina', '2 huevos', '1 taza de leche', '½ taza de aceite', '1 cucharada de polvo de hornear', '200 g de jamón cocido', '200 g de muzzarella', 'Sal y pimienta'],
    steps: ['Mezcla harina, polvo de hornear y una pizca de sal.', 'Aparte bate huevos, leche y aceite. Incorpora los ingredientes secos hasta tener una masa lisa.', 'Vierte la mitad en una fuente aceitada, distribuye jamón y queso y cubre con el resto.', 'Hornea a 180 °C durante 35–40 minutos, hasta que esté dorada y firme.']
  },
  {
    id: 'ñoquis', title: 'Ñoquis de papa', tag: 'Día 29 o cuando quieras', category: 'pastas', time: 60,
    description: 'Tiernos ñoquis caseros con una masa simple y salsa de tomate.',
    image: 'https://images.unsplash.com/photo-1778837224436-82a8f1fa8bb1?auto=format&fit=crop&w=900&q=82',
    ingredients: ['1 kg de papas', '250–300 g de harina', '1 huevo', 'Sal y nuez moscada', 'Queso rallado para servir', 'Salsa de tomate a gusto'],
    steps: ['Hierve las papas con cáscara hasta que estén tiernas. Pélalas y haz un puré bien liso.', 'Cuando el puré esté tibio, agrega huevo, sal, nuez moscada y harina de a poco.', 'Forma rollitos sobre la mesa enharinada y corta los ñoquis. Pásalos por un tenedor si quieres.', 'Cocina en agua hirviendo con sal. Retíralos cuando suban y sirve con salsa y queso.']
  },
  {
    id: 'ravioles', title: 'Ravioles de ricota', tag: 'Pasta casera', category: 'pastas', time: 90,
    description: 'Pasta rellena de ricota y parmesano, perfecta con manteca y salvia.',
    image: 'https://images.unsplash.com/photo-1778850620699-79ba3ff60bf0?auto=format&fit=crop&w=900&q=82',
    ingredients: ['400 g de harina', '4 huevos', '250 g de ricota', '50 g de parmesano', 'Ralladura de limón', 'Sal, pimienta y nuez moscada', 'Manteca y salvia para servir'],
    steps: ['Forma una corona con la harina, coloca los huevos en el centro y amasa hasta lograr una masa lisa. Deja reposar 30 minutos.', 'Mezcla ricota, parmesano, ralladura y condimentos para hacer el relleno.', 'Estira la masa fina. Distribuye cucharaditas de relleno, cubre con otra lámina y sella alrededor de cada porción.', 'Cocina en agua con sal durante 3–4 minutos. Sirve con manteca dorada y salvia.']
  },
  {
    id: 'sorrentinos', title: 'Sorrentinos de jamón y queso', tag: 'Favoritos de la casa', category: 'pastas', time: 80,
    description: 'Pasta rellena generosa, con jamón, muzzarella y una salsa suave.',
    image: 'https://images.unsplash.com/photo-1636475735446-bfc801fa6f2c?auto=format&fit=crop&w=900&q=82',
    ingredients: ['400 g de harina', '4 huevos', '150 g de jamón cocido', '200 g de muzzarella', '2 cucharadas de queso crema', 'Sal y pimienta', 'Salsa de tomate o crema para servir'],
    steps: ['Amasa la harina con los huevos y una pizca de sal hasta tener una masa lisa. Deja descansar 30 minutos.', 'Pica el jamón y la muzzarella, mezcla con el queso crema y condimenta.', 'Estira la masa, rellena los moldes de sorrentinos y sella bien los bordes.', 'Cocina en abundante agua hirviendo con sal hasta que floten. Sirve con tu salsa favorita.']
  }
];
const allRecipes = [...recipes, ...savoryRecipes];

const grid = document.querySelector('#recipe-grid');
const savoryGrid = document.querySelector('#savory-grid');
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
        <p class="card-overline">Un sabor para recordar</p>
        <div class="card-title-row"><h3>${recipe.title}</h3><span class="card-time">◷ ${recipe.time} min</span></div>
        <p class="card-description">${recipe.description}</p>
        <button class="text-link" data-recipe="${recipe.id}">Ver receta <span>→</span></button>
      </div>
    </article>`).join('');
  empty.hidden = visible.length > 0;
  empty.innerHTML = showSaved
    ? '<span class="empty-flower" aria-hidden="true">♡</span><span>Todavía no guardaste un postre. Toca el corazón de una receta para tenerla a mano.</span>'
    : '<span class="empty-flower" aria-hidden="true">✿</span><span>No encontramos ese postre. Prueba con otro nombre o ingrediente.</span>';
  savedCount.textContent = saved.size;
}

function renderSavory() {
  const visible = savoryRecipes.filter(recipe => !showSaved || saved.has(recipe.id));
  savoryGrid.innerHTML = visible.map((recipe, index) => `
    <article class="recipe-card" style="--card-index:${index}">
      <div class="recipe-visual">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
        <button class="save-button ${saved.has(recipe.id) ? 'saved' : ''}" data-save="${recipe.id}" aria-label="${saved.has(recipe.id) ? 'Quitar de favoritos' : 'Guardar'} ${recipe.title}" aria-pressed="${saved.has(recipe.id)}">${saved.has(recipe.id) ? '♥' : '♡'}</button>
        <span class="card-tag">${recipe.tag}</span>
      </div>
      <div class="card-body">
        <p class="card-overline">Una receta para compartir</p>
        <div class="card-title-row"><h3>${recipe.title}</h3><span class="card-time">◷ ${recipe.time} min</span></div>
        <p class="card-description">${recipe.description}</p>
        <button class="text-link" data-recipe="${recipe.id}">Ver receta <span>→</span></button>
      </div>
    </article>`).join('');
}

function toggleSave(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  localStorage.setItem('bonappetit-saved', JSON.stringify([...saved]));
  render();
  renderSavory();
}

function showRecipe(id) {
  const recipe = allRecipes.find(item => item.id === id);
  if (!recipe) return;
  dialog.querySelector('.dialog-body').innerHTML = `
    <div class="dialog-image" style="background-image:url('${recipe.image}')"></div>
    <div class="dialog-copy">
      <p class="eyebrow">Receta casera · ◷ ${recipe.time} min</p>
      <h2>${recipe.title}</h2>
      <p>${recipe.description}</p>
      <h3>Vas a necesitar</h3><ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}</ul>
      <h3>Manos a la obra</h3><ol>${recipe.steps.map(item => `<li>${item}</li>`).join('')}</ol>
    </div>`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

const handleGridClick = event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) return toggleSave(saveButton.dataset.save);
  const recipeButton = event.target.closest('[data-recipe]');
  if (recipeButton) showRecipe(recipeButton.dataset.recipe);
};
grid.addEventListener('click', handleGridClick);
savoryGrid.addEventListener('click', handleGridClick);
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
  renderSavory();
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
renderSavory();
