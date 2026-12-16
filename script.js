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
  },
  {
    id: 'empanadas', title: 'Empanadas de carne', tag: 'Doraditas al horno', category: 'horno', time: 65,
    description: 'Relleno jugoso de carne, cebolla y especias, envuelto en una masa dorada.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Empanadas_argentinas.jpg',
    ingredients: ['12 tapas para empanadas', '500 g de carne picada', '2 cebollas', '2 huevos duros', '½ cucharadita de comino', '1 cucharadita de pimentón', 'Sal, pimienta y aceite'],
    steps: ['Dora las cebollas picadas en un poco de aceite. Agrega la carne y cocina hasta que cambie de color.', 'Condimenta con comino, pimentón, sal y pimienta. Deja enfriar y mezcla con los huevos picados.', 'Rellena las tapas, humedece los bordes y ciérralas con un repulgue firme.', 'Acomoda en una placa y hornea a 200 °C durante 20–25 minutos, hasta que estén doradas.']
  },
  {
    id: 'tarta-zapallitos', title: 'Tarta de zapallitos', tag: 'Verduras de temporada', category: 'verduras', time: 60,
    description: 'Zapallitos tiernos, cebolla y queso en una tarta simple para compartir.',
    image: 'https://images.unsplash.com/photo-1612477491914-a2f46ef8586e?auto=format&fit=crop&w=900&q=82',
    ingredients: ['1 tapa de masa para tarta', '5 zapallitos', '1 cebolla', '3 huevos', '150 g de queso cremoso', '2 cucharadas de queso rallado', 'Sal, pimienta y aceite'],
    steps: ['Corta los zapallitos y la cebolla en cubos. Saltéalos con aceite hasta que estén tiernos y escurre el líquido.', 'Bate los huevos con el queso rallado, sal y pimienta. Mezcla con las verduras.', 'Forra una tartera con la masa y vuelca el relleno. Distribuye el queso cremoso en trocitos.', 'Hornea a 180 °C durante 35–40 minutos, hasta que el centro esté firme y la superficie dorada.']
  },
  {
    id: 'lasagna', title: 'Lasaña casera', tag: 'Para una mesa grande', category: 'pastas', time: 90,
    description: 'Capas de pasta, salsa de tomate y una bechamel suave gratinada al horno.',
    image: 'https://images.unsplash.com/photo-1760390952710-b0e010ec4e50?auto=format&fit=crop&w=900&q=82',
    ingredients: ['12 láminas de lasaña', '500 g de carne picada', '1 cebolla', '500 ml de salsa de tomate', '40 g de manteca', '40 g de harina', '500 ml de leche', '150 g de queso para gratinar'],
    steps: ['Dora la cebolla, agrega la carne y cocina. Incorpora la salsa de tomate y cocina 15 minutos.', 'Para la bechamel, derrite la manteca, agrega la harina y luego la leche poco a poco, revolviendo hasta espesar.', 'En una fuente alterna salsa, láminas de pasta y bechamel. Termina con queso rallado.', 'Hornea a 190 °C durante 35–40 minutos. Deja reposar 10 minutos antes de servir.']
  },
  {
    id: 'pastel-papas', title: 'Pastel de papas', tag: 'Bien casero', category: 'horno', time: 80,
    description: 'Un relleno sabroso de carne bajo una capa suave de puré gratinado.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Pastel_de_Papas.jpg',
    ingredients: ['1 kg de papas', '500 g de carne picada', '1 cebolla', '2 huevos duros', '½ taza de leche', '40 g de manteca', 'Aceitunas a gusto', 'Sal, pimienta y pimentón'],
    steps: ['Hierve las papas hasta que estén tiernas. Pisa con leche, manteca y sal para hacer un puré.', 'Dora la cebolla, agrega la carne y condimenta con sal, pimienta y pimentón.', 'En una fuente coloca la carne, suma huevo duro y aceitunas picadas, y cubre con el puré.', 'Marca la superficie con un tenedor y hornea a 200 °C durante 20 minutos, hasta dorar.']
  }
];
const allRecipes = [...recipes, ...savoryRecipes];

const grid = document.querySelector('#recipe-grid');
const savoryGrid = document.querySelector('#savory-grid');
const carouselTrack = document.querySelector('#recipe-carousel');
const carouselStatus = document.querySelector('#carousel-status');
const carouselPrev = document.querySelector('#carousel-prev');
const carouselNext = document.querySelector('#carousel-next');
const carouselToggle = document.querySelector('#carousel-toggle');
const carouselSection = document.querySelector('.inspiration-section');
const carouselIds = ['pascualina', 'chocotorta', 'ñoquis', 'alfajores', 'lasagna', 'torta-fiambre', 'chaja', 'empanadas'];
let carouselIndex = 0;
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroVideo = document.querySelector('#hero-video');
const heroMotionToggle = document.querySelector('#hero-motion-toggle');
let carouselPaused = reducedMotionPreference.matches;
let carouselFocused = false;
const search = document.querySelector('#search');
const chips = [...document.querySelectorAll('.filter-chip')];
const empty = document.querySelector('.empty-state');
const savedCount = document.querySelector('#saved-count');
const savedToggle = document.querySelector('.saved-toggle');
const dialog = document.querySelector('#recipe-dialog');
const surpriseButton = document.querySelector('#surprise-recipe');
const toast = document.querySelector('#site-toast');
const maxTimeTrigger = document.querySelector('#max-time-trigger');
const maxTimeValue = document.querySelector('#max-time-value');
const maxTimeMenu = document.querySelector('#max-time-options');
const timeOptions = [...document.querySelectorAll('.time-option')];
const resultsCount = document.querySelector('#results-count');
const plannerDays = document.querySelector('#planner-days');
const clearPlanButton = document.querySelector('#clear-plan');
const weekDays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const selectedFilters = new Set();
let maxTime = 0;
let showSaved = false;
let saved;
try {
  saved = new Set(JSON.parse(localStorage.getItem('bonappetit-saved') || '[]'));
} catch {
  saved = new Set();
}
let lastSurpriseId = '';
let toastTimer;
let weeklyPlan;
try {
  weeklyPlan = JSON.parse(localStorage.getItem('bonappetit-weekly-plan') || '{}');
} catch {
  weeklyPlan = {};
}
if (!weeklyPlan || typeof weeklyPlan !== 'object' || Array.isArray(weeklyPlan)) weeklyPlan = {};

function getVisibleRecipes(list) {
  const query = search.value.trim().toLocaleLowerCase('es');
  return list.filter(recipe => {
    const matchesFilters = !selectedFilters.size || selectedFilters.has(recipe.category);
    const matchesSaved = !showSaved || saved.has(recipe.id);
    const matchesTime = !maxTime || recipe.time <= maxTime;
    const text = `${recipe.title} ${recipe.tag} ${recipe.description} ${recipe.ingredients.join(' ')}`.toLocaleLowerCase('es');
    return matchesFilters && matchesSaved && matchesTime && text.includes(query);
  });
}

function render() {
  const visible = getVisibleRecipes(recipes);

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
  empty.hidden = getVisibleRecipes(allRecipes).length > 0;
  empty.innerHTML = showSaved
    ? '<span class="empty-flower" aria-hidden="true">♡</span><span>Tus postres favoritos aparecerán aquí. Guarda uno con el corazón para tenerlo a mano.</span>'
    : '<span class="empty-flower" aria-hidden="true">✿</span><span>No encontramos ese postre. Prueba con otro nombre o ingrediente.</span>';
  savedCount.textContent = saved.size;
  resultsCount.textContent = `${getVisibleRecipes(allRecipes).length} ${getVisibleRecipes(allRecipes).length === 1 ? 'receta' : 'recetas'} encontradas`;
}

function renderSavory() {
  const visible = getVisibleRecipes(savoryRecipes);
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
  savoryGrid.hidden = visible.length === 0;
}

function scaledIngredient(ingredient, factor) {
  const match = ingredient.match(/^(\d+(?:[.,]\d+)?|[½¼¾⅓⅔])([½¼¾⅓⅔]?)(?=\s|$)/);
  if (!match) return ingredient;
  const fractionValues = { '': 0, '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };
  const base = Number(match[1].replace(',', '.')) || fractionValues[match[1]] || 0;
  const amount = (base + fractionValues[match[2]]) * factor;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');
  return `${formatted}${ingredient.slice(match[0].length)}`;
}

function persistWeeklyPlan() {
  try {
    localStorage.setItem('bonappetit-weekly-plan', JSON.stringify(weeklyPlan));
  } catch {
    showToast('No se pudo guardar el menú en este dispositivo.');
  }
}

function renderWeeklyPlan() {
  plannerDays.innerHTML = weekDays.map((day, index) => {
    const ids = Array.isArray(weeklyPlan[index]) ? weeklyPlan[index] : [];
    const items = ids.map(id => allRecipes.find(recipe => recipe.id === id)).filter(Boolean);
    return `<article class="planner-day"><h3>${day}<span>${items.length ? `${items.length} ${items.length === 1 ? 'receta' : 'recetas'}` : 'Libre'}</span></h3>${items.length ? `<ul>${items.map(recipe => `<li><button type="button" class="planner-recipe" data-recipe="${recipe.id}">${recipe.title}</button><button type="button" class="planner-remove" data-remove-day="${index}" data-remove-recipe="${recipe.id}" aria-label="Quitar ${recipe.title} del ${day}">×</button></li>`).join('')}</ul>` : '<p>Una idea rica puede ir aquí.</p>'}</article>`;
  }).join('');
}

function addToWeeklyPlan(recipeId, dayIndex) {
  const day = String(dayIndex);
  if (!Array.isArray(weeklyPlan[day])) weeklyPlan[day] = [];
  if (!weeklyPlan[day].includes(recipeId)) weeklyPlan[day].push(recipeId);
  persistWeeklyPlan();
  renderWeeklyPlan();
  const recipe = allRecipes.find(item => item.id === recipeId);
  showToast(`${recipe?.title || 'Receta'} añadida al ${weekDays[dayIndex].toLowerCase()}`);
}

function renderCarousel() {
  const picks = carouselIds.map(id => allRecipes.find(recipe => recipe.id === id)).filter(Boolean);
  carouselTrack.innerHTML = picks.map((recipe, index) => `
    <article class="carousel-card" style="--slide-index:${index}">
      <div class="carousel-image"><img src="${recipe.image}" alt="${recipe.title}" loading="lazy"><span class="carousel-label">${savoryRecipes.includes(recipe) ? 'Salada' : 'Dulce'}</span><span class="carousel-number">${String(index + 1).padStart(2, '0')}</span></div>
      <div class="carousel-copy"><p class="carousel-meta">${recipe.tag} <span>◷ ${recipe.time} min</span></p><h3>${recipe.title}</h3><p>${recipe.description}</p><button class="text-link" data-recipe="${recipe.id}">Ver receta <span>→</span></button></div>
    </article>`).join('');
  updateCarousel();
}

function updateCarousel() {
  const slides = [...carouselTrack.querySelectorAll('.carousel-card')];
  const first = slides[0];
  if (!first) return;
  const gap = parseFloat(getComputedStyle(carouselTrack).columnGap || '0');
  const distance = first.getBoundingClientRect().width + gap;
  const visibleCount = Math.max(1, Math.floor((carouselTrack.clientWidth + gap) / distance));
  const lastIndex = Math.max(0, slides.length - visibleCount);
  carouselIndex = Math.max(0, Math.min(lastIndex, Math.round(carouselTrack.scrollLeft / distance)));
  carouselStatus.textContent = `${String(carouselIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  carouselPrev.disabled = carouselIndex === 0;
  carouselNext.disabled = carouselIndex >= lastIndex;
}

function updateCarouselToggle() {
  const label = carouselPaused ? 'Reanudar carrusel' : 'Pausar carrusel';
  carouselToggle.setAttribute('aria-label', label);
  carouselToggle.setAttribute('aria-pressed', String(carouselPaused));
  carouselToggle.title = label;
  carouselToggle.textContent = carouselPaused ? '▶' : 'Ⅱ';
}

function moveCarousel(direction) {
  const first = carouselTrack.querySelector('.carousel-card');
  if (!first) return;
  const gap = parseFloat(getComputedStyle(carouselTrack).columnGap || '0');
  const distance = first.getBoundingClientRect().width + gap;
  const visibleCount = Math.max(1, Math.floor((carouselTrack.clientWidth + gap) / distance));
  const lastIndex = Math.max(0, carouselTrack.children.length - visibleCount);
  const targetIndex = Math.max(0, Math.min(lastIndex, carouselIndex + direction));
  carouselTrack.scrollTo({ left: targetIndex * distance, behavior: 'smooth' });
}

function advanceCarousel() {
  const first = carouselTrack.querySelector('.carousel-card');
  if (!first) return;
  const gap = parseFloat(getComputedStyle(carouselTrack).columnGap || '0');
  const distance = first.getBoundingClientRect().width + gap;
  const visibleCount = Math.max(1, Math.floor((carouselTrack.clientWidth + gap) / distance));
  const lastIndex = Math.max(0, carouselTrack.children.length - visibleCount);
  if (carouselIndex >= lastIndex) {
    carouselTrack.scrollTo({ left: 0, behavior: 'smooth' });
    return;
  }
  moveCarousel(1);
}

function startCarouselAutoplay() {
  updateCarouselToggle();
  window.setInterval(() => {
    const bounds = carouselSection.getBoundingClientRect();
    const sectionIsVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
    if (carouselPaused || carouselFocused || !sectionIsVisible || document.hidden || dialog.open) return;
    advanceCarousel();
  }, 6000);
}

function syncHeroVideoControl(isPlaying) {
  heroVideo.classList.toggle('is-playing', isPlaying);
  heroMotionToggle.setAttribute('aria-label', `${isPlaying ? 'Pausar' : 'Reproducir'} video de portada`);
  heroMotionToggle.setAttribute('aria-pressed', String(!isPlaying));
  heroMotionToggle.querySelector('span').textContent = isPlaying ? 'Ⅱ' : '▶';
}

async function startHeroVideo() {
  const saveData = navigator.connection?.saveData === true;
  if (reducedMotionPreference.matches || saveData) {
    heroVideo.pause();
    syncHeroVideoControl(false);
    return;
  }
  try {
    await heroVideo.play();
    syncHeroVideoControl(true);
  } catch {
    syncHeroVideoControl(false);
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  if (!copied) throw new Error('No se pudo copiar el contenido.');
}

function toggleSave(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  try {
    localStorage.setItem('bonappetit-saved', JSON.stringify([...saved]));
  } catch {
    showToast('Los favoritos no se guardarán al cerrar la página.');
  }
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
      <div class="recipe-tools"><button type="button" class="recipe-tool" data-copy-ingredients="${recipe.id}">Copiar ingredientes</button><button type="button" class="recipe-tool" data-share-recipe="${recipe.id}">Compartir receta</button><button type="button" class="recipe-tool" data-print-recipe>Imprimir receta</button></div>
      <div class="servings-control"><label for="servings-count">Porciones</label><div><button type="button" data-servings-step="-1" aria-label="Restar una porción">−</button><input id="servings-count" type="number" min="1" max="30" step="1" value="${recipe.servings || 6}" inputmode="numeric"><button type="button" data-servings-step="1" aria-label="Sumar una porción">+</button></div></div>
      <div class="planner-add"><label for="plan-day-select">Añadir al menú del</label><select id="plan-day-select">${weekDays.map((day, index) => `<option value="${index}">${day}</option>`).join('')}</select><button type="button" class="recipe-tool" data-add-to-plan="${recipe.id}">Añadir a mi semana</button></div>
      <h3>Vas a necesitar <span class="servings-note">· cantidades para <span id="servings-label">${recipe.servings || 6}</span></span></h3><ul class="ingredient-checklist">${recipe.ingredients.map(item => `<li><label class="check-row"><input type="checkbox" class="ingredient-check"><span class="scaled-ingredient" data-ingredient="${item.replaceAll('"', '&quot;')}">${item}</span></label></li>`).join('')}</ul>
      <h3 class="steps-heading">Manos a la obra <span class="step-progress" role="status" aria-live="polite">0 de ${recipe.steps.length} pasos listos</span></h3>
      <ol class="steps-checklist">${recipe.steps.map(item => `<li><label class="check-row"><input type="checkbox" class="step-check"><span>${item}</span></label></li>`).join('')}</ol>
    </div>`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
  const servingsInput = dialog.querySelector('#servings-count');
  const servingsLabel = dialog.querySelector('#servings-label');
  const updateServings = () => {
    const servings = Math.max(1, Math.min(30, Number(servingsInput.value) || 1));
    servingsInput.value = servings;
    servingsLabel.textContent = servings;
    dialog.querySelectorAll('.scaled-ingredient').forEach(item => {
      item.textContent = scaledIngredient(item.dataset.ingredient, servings / (recipe.servings || 6));
    });
  };
  servingsInput.addEventListener('input', updateServings);
  dialog.querySelectorAll('[data-servings-step]').forEach(button => button.addEventListener('click', () => {
    servingsInput.value = Math.max(1, Math.min(30, Number(servingsInput.value) + Number(button.dataset.servingsStep)));
    updateServings();
  }));
  const today = (new Date().getDay() + 6) % 7;
  dialog.querySelector('#plan-day-select').value = String(today);
}

async function handleRecipeToolClick(event) {
  const printButton = event.target.closest('[data-print-recipe]');
  if (printButton) return window.print();
  const planButton = event.target.closest('[data-add-to-plan]');
  if (planButton) return addToWeeklyPlan(planButton.dataset.addToPlan, Number(dialog.querySelector('#plan-day-select').value));
  const copyButton = event.target.closest('[data-copy-ingredients]');
  const shareButton = event.target.closest('[data-share-recipe]');
  const id = copyButton?.dataset.copyIngredients || shareButton?.dataset.shareRecipe;
  if (!id) return;
  const recipe = allRecipes.find(item => item.id === id);
  if (!recipe) return;
  if (copyButton) {
    try {
      await copyText(`${recipe.title}\n\nIngredientes:\n${recipe.ingredients.map(item => `• ${item}`).join('\n')}`);
      showToast('Ingredientes copiados');
    } catch {
      showToast('No se pudieron copiar. Prueba de nuevo.');
    }
    return;
  }
  const recipeUrl = new URL(window.location.pathname, window.location.origin);
  recipeUrl.searchParams.set('receta', recipe.id);
  if (navigator.share) {
    try {
      await navigator.share({ title: recipe.title, text: `Mira esta receta de Bon Appétit: ${recipe.title}`, url: recipeUrl.href });
    } catch (error) {
      if (error.name !== 'AbortError') showToast('No se pudo compartir la receta.');
    }
    return;
  }
  try {
    await copyText(recipeUrl.href);
    showToast('Enlace de la receta copiado');
  } catch {
    showToast('No se pudo copiar el enlace.');
  }
}

const handleGridClick = event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) return toggleSave(saveButton.dataset.save);
  const recipeButton = event.target.closest('[data-recipe]');
  if (recipeButton) showRecipe(recipeButton.dataset.recipe);
};
grid.addEventListener('click', handleGridClick);
savoryGrid.addEventListener('click', handleGridClick);
plannerDays.addEventListener('click', event => {
  const removeButton = event.target.closest('[data-remove-recipe]');
  if (removeButton) {
    const day = removeButton.dataset.removeDay;
    weeklyPlan[day] = (weeklyPlan[day] || []).filter(id => id !== removeButton.dataset.removeRecipe);
    persistWeeklyPlan();
    renderWeeklyPlan();
    return;
  }
  const recipeButton = event.target.closest('[data-recipe]');
  if (recipeButton) showRecipe(recipeButton.dataset.recipe);
});
carouselTrack.addEventListener('click', event => {
  const button = event.target.closest('[data-recipe]');
  if (button) showRecipe(button.dataset.recipe);
});
carouselPrev.addEventListener('click', () => moveCarousel(-1));
carouselNext.addEventListener('click', () => moveCarousel(1));
carouselToggle.addEventListener('click', () => {
  carouselPaused = !carouselPaused;
  if (!carouselPaused) carouselFocused = false;
  updateCarouselToggle();
});
carouselSection.addEventListener('focusin', event => {
  if (event.target === carouselToggle) return;
  carouselFocused = true;
  if (!carouselPaused) {
    carouselPaused = true;
    updateCarouselToggle();
  }
});
carouselSection.addEventListener('focusout', event => {
  if (!carouselSection.contains(event.relatedTarget)) carouselFocused = false;
});
reducedMotionPreference.addEventListener('change', event => {
  if (!event.matches) return;
  carouselPaused = true;
  updateCarouselToggle();
});
carouselTrack.addEventListener('keydown', event => {
  if (event.target !== carouselTrack) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveCarousel(event.key === 'ArrowLeft' ? -1 : 1);
});
carouselTrack.addEventListener('scroll', updateCarousel, { passive: true });
window.addEventListener('resize', updateCarousel);
search.addEventListener('input', () => { render(); renderSavory(); });
chips.forEach(chip => chip.addEventListener('click', () => {
  if (chip.dataset.filter === 'todas') selectedFilters.clear();
  else if (selectedFilters.has(chip.dataset.filter)) selectedFilters.delete(chip.dataset.filter);
  else selectedFilters.add(chip.dataset.filter);
  chips.forEach(item => {
    const isActive = item.dataset.filter === 'todas' ? selectedFilters.size === 0 : selectedFilters.has(item.dataset.filter);
    item.classList.toggle('active', isActive);
    item.setAttribute('aria-pressed', String(isActive));
  });
  render();
  renderSavory();
}));
function closeTimeMenu({ restoreFocus = false } = {}) {
  maxTimeMenu.hidden = true;
  maxTimeTrigger.setAttribute('aria-expanded', 'false');
  if (restoreFocus) maxTimeTrigger.focus();
}

function selectMaxTime(value) {
  maxTime = Number(value);
  const selectedOption = timeOptions.find(option => Number(option.dataset.time) === maxTime);
  maxTimeValue.textContent = maxTime ? `Hasta ${maxTime} min` : 'Cualquier tiempo';
  timeOptions.forEach(option => {
    const selected = option === selectedOption;
    option.setAttribute('aria-selected', String(selected));
    option.tabIndex = selected ? 0 : -1;
  });
  closeTimeMenu({ restoreFocus: true });
  render();
  renderSavory();
}

function openTimeMenu() {
  maxTimeMenu.hidden = false;
  maxTimeTrigger.setAttribute('aria-expanded', 'true');
  (timeOptions.find(option => Number(option.dataset.time) === maxTime) || timeOptions[0]).focus();
}

maxTimeTrigger.addEventListener('click', () => {
  if (maxTimeMenu.hidden) openTimeMenu();
  else closeTimeMenu();
});
timeOptions.forEach(option => option.addEventListener('click', () => selectMaxTime(option.dataset.time)));
maxTimeMenu.addEventListener('keydown', event => {
  const index = timeOptions.indexOf(document.activeElement);
  if (event.key === 'Escape') {
    event.preventDefault();
    closeTimeMenu({ restoreFocus: true });
    return;
  }
  let nextIndex = index;
  if (event.key === 'ArrowDown') nextIndex = (index + 1) % timeOptions.length;
  else if (event.key === 'ArrowUp') nextIndex = (index - 1 + timeOptions.length) % timeOptions.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = timeOptions.length - 1;
  else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (index >= 0) selectMaxTime(timeOptions[index].dataset.time);
    return;
  } else return;
  event.preventDefault();
  timeOptions[nextIndex].focus();
});
document.addEventListener('click', event => {
  if (!document.querySelector('#time-select').contains(event.target) && !maxTimeMenu.hidden) closeTimeMenu();
});
maxTimeTrigger.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown' && event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  openTimeMenu();
});
document.querySelector('#clear-filters').addEventListener('click', () => {
  search.value = '';
  maxTime = 0;
  maxTimeValue.textContent = 'Cualquier tiempo';
  timeOptions.forEach(option => {
    const selected = option.dataset.time === '0';
    option.setAttribute('aria-selected', String(selected));
    option.tabIndex = selected ? 0 : -1;
  });
  selectedFilters.clear();
  showSaved = false;
  chips.forEach(chip => {
    const isAll = chip.dataset.filter === 'todas';
    chip.classList.toggle('active', isAll);
    chip.setAttribute('aria-pressed', String(isAll));
  });
  savedToggle.setAttribute('aria-pressed', 'false');
  savedToggle.querySelector('span').textContent = '♡';
  render();
  renderSavory();
});
surpriseButton.addEventListener('click', () => {
  const options = allRecipes.filter(recipe => recipe.id !== lastSurpriseId);
  const recipe = options[Math.floor(Math.random() * options.length)];
  lastSurpriseId = recipe.id;
  showRecipe(recipe.id);
});
savedToggle.addEventListener('click', () => {
  showSaved = !showSaved;
  savedToggle.setAttribute('aria-pressed', String(showSaved));
  savedToggle.querySelector('span').textContent = showSaved ? '♥' : '♡';
  render();
  renderSavory();
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  const url = new URL(window.location.href);
  if (!url.searchParams.has('receta')) return;
  url.searchParams.delete('receta');
  window.history.replaceState(null, '', url);
});
dialog.querySelector('.dialog-body').addEventListener('click', handleRecipeToolClick);
dialog.querySelector('.dialog-body').addEventListener('change', event => {
  if (!event.target.matches('.step-check')) return;
  const checks = [...dialog.querySelectorAll('.step-check')];
  const completed = checks.filter(check => check.checked).length;
  dialog.querySelector('.step-progress').textContent = `${completed} de ${checks.length} pasos listos`;
});
clearPlanButton.addEventListener('click', () => {
  weeklyPlan = {};
  persistWeeklyPlan();
  renderWeeklyPlan();
  showToast('Tu semana quedó libre');
});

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

const revealTargets = document.querySelectorAll('.inspiration-section, .recipe-section, .note-section, .site-footer, .section-heading');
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
renderCarousel();
renderWeeklyPlan();
startCarouselAutoplay();
heroVideo.addEventListener('play', () => syncHeroVideoControl(true));
heroVideo.addEventListener('pause', () => syncHeroVideoControl(false));
heroMotionToggle.addEventListener('click', () => {
  if (heroVideo.paused) startHeroVideo();
  else heroVideo.pause();
});
reducedMotionPreference.addEventListener('change', event => {
  if (event.matches) heroVideo.pause();
});
startHeroVideo();
const requestedRecipe = new URLSearchParams(window.location.search).get('receta');
if (requestedRecipe) showRecipe(requestedRecipe);
