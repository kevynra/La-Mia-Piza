/* ==========================================================
   LA MÍA PIZZA · DATOS EDITABLES
   Todo lo que quieras cambiar (precios, teléfono, horario,
   productos) está aquí. No necesitas tocar nada más.
   ========================================================== */
window.LAMIA = {
  config: {
    nombre: 'La Mía Pizza',
    whatsapp: '573234562461',            // número de pedidos (sin + ni espacios)
    whatsappVisible: '323 456 2461',
    telefono: '3234562461',              // el que aparece en Google Maps
    telefonoVisible: '323 456 2461',
    instagram: 'lamiapizzacali',
    direccion: 'Cra. 26p #85-2 a 85-40, Marroquín II, Cali',
    referencia: 'Marroquín II, diagonal a la Cra. 26p #103',
    abre: 11,                            // hora de apertura (24h)  ← CONFIRMA ESTA HORA
    cierra: 23,                          // 23 = 11 p.m. (24 = medianoche)
    rating: 4.6,
    reseñas: 9,
    pagos: ['Efectivo', 'Nequi'],
    mapsQuery: 'La Mia Pizza Cra. 26p #85-2 Marroquin II Cali',
    googleReview: 'https://www.google.com/maps/search/?api=1&query=La+Mia+Pizza+Cra+26p+85-40+Marroquin+II+Cali'
  },

  /* Categorías del menú */
  cats: [
    { id: 'clasicas',  n: 'Pizzas clásicas',    e: '🍕' },
    { id: 'especiales',n: 'Pizzas especiales',  e: '⭐' },
    { id: 'hamb',      n: 'Hamburguesas',       e: '🍔' },
    { id: 'salchi',    n: 'Salchipapas',        e: '🍟' },
    { id: 'calzones',  n: 'Calzones',           e: '🥟' },
    { id: 'lasanas',   n: 'Lasañas y más',      e: '🍝' },
    { id: 'bebidas',   n: 'Jugos y bebidas',    e: '🥤' }
  ],

  /* Tamaños de pizza */
  sizes: ['Personal', 'Mediana', 'Familiar'],

  /* Productos
     t  = tipo de ilustración si no hay foto (pizza, calzon, salchi, lasana, maicito, jugo, lache, limonada, gaseosa, agua)
     tp = toppings para la ilustración de pizza
     p  = precios (uno por tamaño). null = "consultar precio"
     tag = etiqueta opcional ('Más pedida', 'Nuevo', 'Picante', 'Premium')                */
  items: [
    /* ---------- PIZZAS CLÁSICAS ---------- */
    { id: 'margarita', c: 'clasicas', n: 'Margarita', d: 'Tomate, albahaca y orégano', t: 'pizza', tp: ['tomate', 'albahaca'], p: [12000, 32000, 42000] },
    { id: 'hawaiana', c: 'clasicas', n: 'Hawaiana', d: 'Queso, jamón y piña', img: 'assets/pizza.jpg', t: 'pizza', tp: ['jamon', 'pina'], p: [12000, 32000, 42000] },
    { id: 'jamonqueso', c: 'clasicas', n: 'Jamón y Queso', d: 'Queso mozzarella y jamón', t: 'pizza', tp: ['jamon'], p: [12000, 32000, 42000] },
    { id: 'pepperoni', c: 'clasicas', n: 'Pepperoni', d: 'Queso mozzarella y pepperoni', t: 'pizza', tp: ['pepperoni'], p: [12000, 37000, 47000] },

    /* ---------- PIZZAS ESPECIALES ---------- */
    { id: 'burrata', c: 'especiales', n: 'Burrata', d: 'Mozzarella, parmesano, burrata, albahaca y orégano', t: 'pizza', tp: ['burrata', 'albahaca'], p: [13000, 37000, 50000] },
    { id: 'pollochampi', c: 'especiales', n: 'Pollo Champiñón', d: 'Pollo desmechado y champiñones', img: 'assets/pollo.jpg', t: 'pizza', tp: ['pollo', 'champi'], p: [12000, 37000, 47000] },
    { id: 'pollojamon', c: 'especiales', n: 'Pollo Jamón', d: 'Pollo desmechado y jamón', t: 'pizza', tp: ['pollo', 'jamon'], p: [12000, 37000, 47000] },
    { id: 'criolla', c: 'especiales', n: 'Criolla', d: 'Desmechada de res, chorizo, maduro y queso parmesano', t: 'pizza', tp: ['carne', 'chorizo', 'maduro'], p: [18000, 47000, 60000] },
    { id: 'samba', c: 'especiales', n: 'Samba', d: 'Mozzarella, parmesano y el toque de la casa', t: 'pizza', tp: ['burrata', 'tomate'], p: [13000, 37000, 47000] },
    { id: 'picante', c: 'especiales', n: 'La Mía Picante', d: 'Pollo en salsa BBQ, mozzarella, cebolla morada y pimentón ahumado', t: 'pizza', tp: ['pollo', 'cebolla', 'pimenton'], p: [15000, 37000, 47000], tag: 'Picante' },
    { id: 'trescarnes', c: 'especiales', n: 'Tres Carnes', d: 'Desmechada de res, pollo y tocineta', t: 'pizza', tp: ['carne', 'pollo', 'tocineta'], p: [18000, 47000, 60000] },

    /* ---------- HAMBURGUESAS ---------- */
    { id: 'angus', c: 'hamb', n: 'Hamburguesa Angus', d: 'Carne Angus, queso crema, cebolla crispy y mermelada de tocineta. Con papas.', img: 'assets/angus.jpg', p: [20000], tag: 'Nuevo' },
    { id: 'comboclasico', c: 'hamb', n: 'Combo Clásico', d: '2 hamburguesas + gaseosa Postobón', img: 'assets/burger2.jpg', p: [28000] },
    { id: 'combopremium', c: 'hamb', n: 'Combo Premium', d: '2 hamburguesas con queso fundido + gaseosa Postobón', img: 'assets/burger3.jpg', p: [34000], tag: 'Premium' },

    /* ---------- SALCHIPAPAS ---------- */
    { id: 'sp-sencilla', c: 'salchi', n: 'Pequeña Sencilla', d: 'Deliciosas papas con salchicha. Incluye salsas y ripio.', t: 'salchi', p: [6000] },
    { id: 'sp-gratinada', c: 'salchi', n: 'Pequeña Gratinada', d: 'Papas con salchicha cubiertas con queso gratinado. Incluye salsas y ripio.', t: 'salchi', p: [7500] },
    { id: 'sp-grande', c: 'salchi', n: 'Grande Gratinada', d: 'Porción grande de papas con salchicha y bastante queso gratinado.', t: 'salchi', p: [12000] },
    { id: 'sp-especial', c: 'salchi', n: 'Salchipapa Especial', d: 'Carne desmechada, pollo desmechado, tocineta, guacamole y ripio de chicharrón.', t: 'salchi', p: [30000] },

    /* ---------- CALZONES ---------- */
    { id: 'cz-hawaiana', c: 'calzones', n: 'Calzón Hawaiano', d: 'Queso, jamón y piña', t: 'calzon', p: [22000] },
    { id: 'cz-jamonqueso', c: 'calzones', n: 'Calzón Jamón y Queso', d: 'Mozzarella y jamón', t: 'calzon', p: [22000] },
    { id: 'cz-margarita', c: 'calzones', n: 'Calzón Margarita', d: 'Tomate, albahaca y mozzarella', t: 'calzon', p: [22000] },
    { id: 'cz-caprese', c: 'calzones', n: 'Calzón Caprese', d: 'Tomate, mozzarella y albahaca fresca', t: 'calzon', p: [22000] },
    { id: 'cz-pollochampi', c: 'calzones', n: 'Calzón Pollo Champiñón', d: 'Pollo desmechado y champiñones', t: 'calzon', p: [22000] },
    { id: 'cz-trescarnes', c: 'calzones', n: 'Calzón Tres Carnes', d: 'Desmechada de res, pollo y tocineta', t: 'calzon', p: [25000] },

    /* ---------- LASAÑAS Y MÁS ---------- */
    { id: 'ls-bolonesa', c: 'lasanas', n: 'Lasaña Boloñesa', d: 'Gratinada al horno', img: 'assets/lasana.jpg', p: [19000] },
    { id: 'ls-mixta', c: 'lasanas', n: 'Lasaña Mixta', d: 'Gratinada al horno', img: 'assets/lasana.jpg', p: [19000] },
    { id: 'ls-trescarnes', c: 'lasanas', n: 'Lasaña Tres Carnes', d: 'Gratinada al horno', img: 'assets/lasana.jpg', p: [19000] },
    { id: 'mz-kabano', c: 'lasanas', n: 'Maicitos Pollo Kábano', d: 'Maicitos con pollo y kábano', t: 'maicito', p: null },
    { id: 'mz-pollojamon', c: 'lasanas', n: 'Maicitos Pollo Jamón', d: 'Maicitos con pollo y jamón', t: 'maicito', p: null },

    /* ---------- BEBIDAS ---------- */
    { id: 'jugo', c: 'bebidas', n: 'Jugo natural en agua', d: 'Mango, mora o lulo', t: 'jugo', p: [5000], opts: ['Mango', 'Mora', 'Lulo'] },
    { id: 'lache', c: 'bebidas', n: 'Lache', d: 'Bebida natural', t: 'lache', p: [7000] },
    { id: 'limonada', c: 'bebidas', n: 'Limonada de hierbabuena', d: 'Natural y bien fría', t: 'limonada', p: [7000] },
    { id: 'gaseosa', c: 'bebidas', n: 'Gaseosa personal', d: 'Postobón y más sabores', t: 'gaseosa', p: [4000] },
    { id: 'agua-gas', c: 'bebidas', n: 'Agua con gas', d: 'Botella personal', t: 'agua', p: [2500] },
    { id: 'agua', c: 'bebidas', n: 'Agua sin gas', d: 'Botella personal', t: 'agua', p: [2000] }
  ],

  /* Especialidades de la casa (sin precio fijo → se pregunta por WhatsApp) */
  casa: [
    { id: 'estofada', n: 'Pizza Estofada', d: 'Rellena de queso, con salsa napolitana y el sabor que tú elijas.', t: 'pizza', tp: ['burrata', 'tomate'], tag: 'De la casa' },
    { id: 'dulcemia', n: 'Dulce Mía', d: 'Chocolate, fresas y banano, bañada con helado de vainilla.', t: 'dulce', tag: 'Postre' }
  ]
};
