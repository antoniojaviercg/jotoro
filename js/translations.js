/* =====================================================================
   TRADUCCIONES AL ESPAÑOL
   ---------------------------------------------------------------------
   La web está escrita en inglés. Aquí está cómo se dice cada texto en
   español. Cuando alguien pulsa "Español", la web usa estos textos.

   - "page": los textos fijos de la página (títulos, botones, párrafos).
   - "text": el menú y los mensajes automáticos. Se busca por el texto
     EXACTO en inglés que hay en content.js.

   Si añades un plato nuevo en content.js y no lo añades aquí, en español
   se verá en inglés. No se rompe nada.
   Los nombres de los platos y bebidas no se traducen, son marca.
   Las frases de las reseñas de Google tampoco: se dejan como las escribió
   el cliente.
   ===================================================================== */

window.JOTORO_ES = {

  page: {
    skip: "Ir al contenido principal",
    nav_main: "Principal",
    nav_menu: "Menú",
    nav_drinks: "Bebidas",
    nav_groups: "Grupos",
    nav_hours: "Horario y ubicación",
    order_online: "Pedir en línea",
    book: "Reservar mesa",
    logo_alt: "Inicio de JoToro",
    quick: "Accesos rápidos",
    dock_menu: "Menú",
    dock_home: "Inicio",
    dock_order: "Pedir",
    dock_book: "Reservar",

    /* Portada */
    home_title: "JoToro | Cocina Tex-Mex y bar de tequila en Channelside, Tampa",
    hero_h1: "<span>Este</span> <span>es el</span> <span>lugar</span>",
    hero_alt: "Dos tacos de camarón a la parrilla con cebolla encurtida en un plato azul y blanco",
    hero_p: "Tex-Mex hecho en casa y margaritas doradas en Sparkman Wharf, en el centro de Tampa.",
    see_menu: "Ver el menú",
    fav_h2: "Ven con hambre",
    see_full_menu: "Ver el menú completo",
    flight_alt: "Cuatro margaritas de colores sobre una tabla de madera con el logo del toro",
    drinks_lead: "¿No sabes qué margarita elegir? Pide cuatro: Mi Casa, The Bull, Prickly Pear y Frozen. Además, en la barra hay más de 90 tequilas y mezcales.",
    see_drinks: "Ver todas las bebidas",
    marg_alt: "Margarita en las rocas con borde de sal y chile, rodaja de limón y bolitas de discoteca",
    place_h2: "Tu taquería de barrio favorita",
    place_p1: "Estamos en la esquina de Sparkman Wharf, con una barra llena de ambiente, mesas afuera y música que va del country a los éxitos de fiesta. Trae a los niños, a los abuelos o a toda la oficina.",
    place_p2: "Nuestros clientes nos dan 4.5 de 5 en <a href=\"https://www.opentable.com/r/jotoro-tampa\" target=\"_blank\" rel=\"noopener\">OpenTable</a>, con más de 800 reseñas.",
    dusk_alt: "La entrada de JoToro en la esquina, iluminada al atardecer junto al cartel de Sparkman Wharf",
    interior_alt: "La recepción de JoToro con un cartel de azulejos que dice Hola y lámparas de colores",
    chef_alt: "El chef Joe Isidori sonriendo",
    chef_h2: "Conoce al chef Joe Isidori",
    chef_p: "Joe empezó en los restaurantes de su padre, estudió en el Culinary Institute of America y cocinó en Miami Beach, Nueva York y Las Vegas. En JoToro lo tiene claro: Tex-Mex hecho en casa.",
    cred1: "Ganó una estrella Michelin",
    cred2: "Tres veces ganador del NYCWFF Burger Bash",
    cred3: "StarChefs Rising Star",
    groups_h2: "Que empiece la fiesta",
    groups_p: "Cumpleaños, cenas de equipo, reuniones familiares. Recibimos grupos de 10 a 200 personas.",
    group_quote: "Pedir presupuesto para grupos",
    call: "Llamar al 855.352.8676",
    day_alt: "La puerta de JoToro bajo un toldo turquesa en Channelside Drive",
    visit_h2: "Encuéntranos en el muelle",
    hours_caption: "Horario",
    directions: "Cómo llegar",
    foot_groups: "Eventos para grupos",
    foot_media: "Prensa",
    foot_privacy: "Política de privacidad",
    foot_small: "© 2026 JoToro. Para comentarios sobre accesibilidad, escribe a <a href=\"mailto:info@jotoro.com?subject=Accessibility%20Inquiry\">info@jotoro.com</a>.",

    /* Página del menú */
    menu_title: "Menú | JoToro Cocina Tex-Mex y bar de tequila, Tampa",
    menu_h1: "El menú",
    search_label: "Buscar en el menú",
    search_ph: "Camarón, birria, picante…",
    tabs_label: "Menús",
    jump_label: "Secciones del menú",
    menu_label: "Menú",
    fine1: "*Estos platos se cocinan al momento o pueden servirse crudos o poco cocidos. Comer carnes, aves, mariscos, pescado o huevos crudos o poco cocidos puede aumentar el riesgo de enfermedades transmitidas por alimentos.",
    fine2: "Como muchos de nuestros platos se preparan a mano, no podemos garantizar los alérgenos de cada plato. Nuestras cocinas no están libres de gluten y puede haber contacto cruzado. Si tienes alguna alergia o intolerancia, avisa a tu mesero."
  },

  /* Búsqueda: palabras en español y su equivalente en inglés,
     para que "camarón" encuentre los platos de "shrimp" */
  search: {
    camaron: "shrimp", camarones: "shrimp", pollo: "chicken", res: "beef", carne: "beef steak",
    bistec: "steak", pescado: "fish", queso: "cheese queso", frijoles: "beans", picante: "spicy jalapeno chili",
    postre: "sweet donut", ensalada: "salad", ensaladas: "salad", cerveza: "beer", cervezas: "beer",
    vegetariano: "veggie tofu beans", vegano: "vegan tofu", pina: "pineapple", fresa: "strawberry",
    sandia: "watermelon", coco: "coconut", aguacate: "guacamole avocado", tacos: "taco"
  },

  /* Días de la semana */
  days: { Sunday: "Domingo", Monday: "Lunes", Tuesday: "Martes", Wednesday: "Miércoles", Thursday: "Jueves", Friday: "Viernes", Saturday: "Sábado" },

  text: {
    /* Mensajes automáticos */
    "Open now until {t}": "Abierto ahora hasta {t}",
    "Opens today at {t}": "Abre hoy a {t}",
    "Closed now. Opens tomorrow at {t}": "Cerrado ahora. Abre mañana a {t}",
    "(today)": "(hoy)",
    "{a} to {b}": "{a} a {b}",
    "JoToro favorite": "Favorito de JoToro",
    "Order online": "Pedir en línea",
    "Close": "Cerrar",
    "{n} result": "{n} resultado",
    "{n} results": "{n} resultados",
    "Nothing on the menu matches “{q}”. Try “shrimp”, “birria” or “spicy”.": "No hay nada en el menú que coincida con “{q}”. Prueba con “camarón”, “birria” o “picante”.",
    "Name": "Nombre",
    "What people are saying": "Lo que dice la gente",
    "{n} reviews on Google": "{n} reseñas en Google",
    "on Google": "en Google",
    "{r} out of 5 stars": "{r} de 5 estrellas",
    "Read all reviews on Google": "Leer todas las reseñas en Google",
    "Our guests review us on Google every week. Tap the button to read what they say.": "Nuestros clientes nos dejan reseñas en Google cada semana. Toca el botón para leerlas.",
    "Google review": "Reseña en Google",
    "Taco Tuesday is on: $5 tacos and $6 margaritas": "Hoy es Taco Tuesday: tacos a $5 y margaritas a $6",
    "See the menu": "Ver el menú",

    /* Pestañas */
    "Food": "Comida",
    "Drinks": "Bebidas",
    "Tequila": "Tequila",

    /* Secciones */
    "Chips & Dips": "Totopos y dips",
    "House Tacos": "Tacos de la casa",
    "Fajitas": "Fajitas",
    "Quesadillas": "Quesadillas",
    "Burritos": "Burritos",
    "Nachos": "Nachos",
    "Salads": "Ensaladas",
    "Sweet": "Postre",
    "Margs": "Margaritas",
    "Frozens": "Frozens",
    "Cocktails": "Cócteles",
    "Squeeze Me!": "Squeeze Me!",
    "Well-Dressed & Loaded": "Bien vestidas y cargadas",
    "Cold Beers": "Cervezas frías",
    "Blanco": "Blanco",
    "Reposado": "Reposado",
    "Añejo": "Añejo",
    "Sabor": "Sabor",
    "Mezcal": "Mezcal",
    "Super Premium": "Super Premium",
    "Draft": "De barril",
    "Bottles": "En botella",
    "Canned Cocktails": "Cócteles en lata",
    "1 oz pour": "Trago de 1 oz",
    "2 oz pour": "Trago de 2 oz",
    "Margarita": "Margarita",

    /* Notas de las secciones */
    "Two per order on fresh flour tortillas. Blue corn on request. Make it a plate with rice and beans for +$3.": "Dos por orden en tortillas de harina recién hechas. Maíz azul si lo pides. Hazlo plato con arroz y frijoles por +$3.",
    "Served sizzling with guacamole, sour cream, cheese, pico de gallo and lettuce on the side. Make it a plate with rice and beans for +$3.": "Llegan chisporroteando, con guacamole, crema agria, queso, pico de gallo y lechuga aparte. Hazlo plato con arroz y frijoles por +$3.",
    "Make it a plate with rice and beans for +$3.": "Hazlo plato con arroz y frijoles por +$3.",
    "Rolled with fresh flour tortillas, or make it a bowl.": "Enrollados en tortillas de harina recién hechas, o pídelo en bowl.",
    "Your favorite margaritas or cocktails in a jumbo squeeze bottle.": "Tus margaritas o cócteles favoritos en una botella gigante para exprimir.",
    "Because you only live once.": "Porque solo se vive una vez.",

    /* Nombres genéricos que sí se traducen */
    "22-Ounce Squeeze Bottle": "Botella para exprimir de 22 oz",
    "Refills": "Rellenos",

    /* Descripciones de la comida */
    "Roasted corn, pico, jalapeño, pickled onion & cotija": "Elote asado, pico, jalapeño, cebolla encurtida y cotija",
    "House salsa, classic guac, creamy queso": "Salsa de la casa, guacamole clásico y queso cremoso",
    "Creamy queso blanco with Tex-Mex ground beef, pico, fresh jalapeño, topped with roasted corn, cotija & sour cream": "Queso blanco cremoso con carne molida Tex-Mex, pico y jalapeño fresco, con elote asado, cotija y crema agria por encima",
    "Blackened with Thai-chili lime, lettuce, pickled onion, sesame & cilantro": "Ennegrecidos con chile tailandés y limón, lechuga, cebolla encurtida, ajonjolí y cilantro",
    "Tex-Mex ground beef, lettuce, pico, crema, jack & colby cheese": "Carne molida Tex-Mex, lechuga, pico, crema y queso jack y colby",
    "Chipotle mayo, pickled red onion, lettuce & buttermilk dill dressing": "Mayonesa de chipotle, cebolla morada encurtida, lechuga y aderezo de suero de leche con eneldo",
    "Slow-braised beef, pepper jack cheese, diced onion, with spicy beef broth for dipping": "Res cocida a fuego lento, queso pepper jack y cebolla picada, con consomé picante para remojar",
    "Chargrilled chipotle chicken, salsa cruda, onion, lettuce & radish": "Pollo al chipotle a la parrilla, salsa cruda, cebolla, lechuga y rábano",
    "Marinated, chargrilled steak, salsa ranchera, pico, lettuce, cilantro": "Bistec marinado a la parrilla, salsa ranchera, pico, lechuga y cilantro",
    "Slow-braised Korean barbecue beef, awesome sauce, radish, cilantro, scallion": "Res estilo barbacoa coreana cocida a fuego lento, salsa especial, rábano, cilantro y cebollín",
    "Marinated tofu, pineapple salsa, vegan chipotle mayo, lettuce, pickled red onion": "Tofu marinado, salsa de piña, mayonesa vegana de chipotle, lechuga y cebolla morada encurtida",
    "Black beans, shredded jack cheese, lettuce, pico, crema": "Frijoles negros, queso jack rallado, lechuga, pico y crema",
    "Chipotle chicken, salsa cruda, pico de gallo & crema": "Pollo al chipotle, salsa cruda, pico de gallo y crema",
    "Slow-braised beef, pepper jack cheese, diced onion, cilantro, pico and spicy beef broth for dipping": "Res cocida a fuego lento, queso pepper jack, cebolla picada, cilantro, pico y consomé picante para remojar",
    "Chargrilled steak, pepper jack cheese, salsa ranchera, pico, cilantro": "Bistec a la parrilla, queso pepper jack, salsa ranchera, pico y cilantro",
    "Chipotle chicken, queso fundido, rice, beans, pickled onion, crema, pico and hot sauce drizzle": "Pollo al chipotle, queso fundido, arroz, frijoles, cebolla encurtida, crema, pico y un toque de salsa picante",
    "Marinated, chargrilled steak, ranchero sauce, rice, beans, crema & cheese": "Bistec marinado a la parrilla, salsa ranchera, arroz, frijoles, crema y queso",
    "Slow-braised Korean barbecue beef, salsa ranchera, sesame, scallion, rice, beans, crema & cheese": "Res estilo barbacoa coreana cocida a fuego lento, salsa ranchera, ajonjolí, cebollín, arroz, frijoles, crema y queso",
    "Tex-Mex ground beef, house queso, salsa ranchera, crema, pico, rice, beans & cheese": "Carne molida Tex-Mex, queso de la casa, salsa ranchera, crema, pico, arroz, frijoles y queso",
    "Chicken, grilled corn, queso, pickled red onion, radish, jalapeño, cotija cheese": "Pollo, elote a la parrilla, queso, cebolla morada encurtida, rábano, jalapeño y queso cotija",
    "Tex-Mex ground beef, queso blanco, pickled red onion, fresh jalapeño, sour cream": "Carne molida Tex-Mex, queso blanco, cebolla morada encurtida, jalapeño fresco y crema agria",
    "Black beans, queso, grilled corn, pickled red onion, radish, jalapeño, cotija cheese, pico, cilantro": "Frijoles negros, queso, elote a la parrilla, cebolla morada encurtida, rábano, jalapeño, queso cotija, pico y cilantro",
    "Tex-Mex ground beef, black beans, pico, jalapeño, crema, salsa, cilantro in a crispy tortilla shell": "Carne molida Tex-Mex, frijoles negros, pico, jalapeño, crema, salsa y cilantro en una tortilla crujiente",
    "Chargrilled chipotle chicken, grilled corn, black beans, red onion, avocado, pico, fresh jalapeño, jack cheese, chipotle ranch. Substitute shrimp +$4": "Pollo al chipotle a la parrilla, elote a la parrilla, frijoles negros, cebolla morada, aguacate, pico, jalapeño fresco, queso jack y aderezo ranch de chipotle. Cámbialo por camarón por +$4",
    "Glazed donut with cinnamon ice cream, caramel drizzle": "Dona glaseada con helado de canela y caramelo por encima",

    /* Descripciones de las bebidas */
    "A sampling of our four best sellers: Mi Casa, The Bull, Prickly Pear & Frozen Margarita": "Una muestra de nuestras cuatro más vendidas: Mi Casa, The Bull, Prickly Pear y Frozen Margarita",
    "Tradicional Silver, grain alcohol, lychee, coconut puree, lime. The strongest drink in the house!": "Tradicional Silver, alcohol de grano, lichi, puré de coco y limón. ¡La bebida más fuerte de la casa!",
    "Tradicional Silver, house sour, lime and orange": "Tradicional Silver, sour de la casa, limón y naranja",
    "Winner of Tampa Bay’s Annual Margarita Wars! Reposado tequila, Cointreau, fresh lime juice, grenadine and our house-made cotton candy syrup. Rimmed with cotton candy crystals": "¡Ganadora del Margarita Wars anual de Tampa Bay! Tequila reposado, Cointreau, jugo de limón fresco, granadina y nuestro jarabe casero de algodón de azúcar. Con borde de cristales de algodón de azúcar",
    "El Texano Blanco, prickly pear syrup, fresh lime": "El Texano Blanco, jarabe de tuna y limón fresco",
    "El Mayor Blanco, pineapple, lime, raspberry puree, Grand Marnier": "El Mayor Blanco, piña, limón, puré de frambuesa y Grand Marnier",
    "Dobel Diamante, Jarritos grapefruit soda, fresh lime. The original skinny margarita": "Dobel Diamante, Jarritos de toronja y limón fresco. La margarita light original",
    "Old School version. Mi Casa with a kicker of Grand Marnier": "Versión de la vieja escuela. Mi Casa con un toque de Grand Marnier",
    "Dobel Diamante, fresh OJ, lime, touch of agave": "Dobel Diamante, jugo de naranja fresco, limón y un toque de agave",
    "Our specialty! House piña colada, chamoy, mango and tajín": "¡Nuestra especialidad! Piña colada de la casa, chamoy, mango y tajín",
    "A frozen version of the Mi Casa": "La versión frozen de la Mi Casa",
    "JoToro house version. Dole Whip, Coco Lopez, coconut rum": "La versión de JoToro. Dole Whip, Coco López y ron de coco",
    "A sampling of Frozen Margarita, Pineapple Mangonada, Strawberry Margarita & Piña Colada": "Una muestra de Frozen Margarita, Pineapple Mangonada, Margarita de fresa y Piña Colada",
    "Jalapeño-infused reposado tequila, chili liqueur, fresh watermelon, lime": "Tequila reposado infusionado con jalapeño, licor de chile, sandía fresca y limón",
    "Jalapeño-infused reposado tequila, 400 Conejos Mezcal, chili liqueur, lime, muddled pineapple": "Tequila reposado infusionado con jalapeño, Mezcal 400 Conejos, licor de chile, limón y piña machacada",
    "Bacardi Light Rum, dragonfruit, prickly pear simple syrup, mint": "Ron Bacardi blanco, pitaya, jarabe de tuna y hierbabuena",
    "Dobel Añejo, orange bitters, simple syrup, orange zest, filthy cherry": "Dobel Añejo, amargo de naranja, jarabe simple, ralladura de naranja y cereza Filthy",
    "1800 Coconut Tequila, coconut water, creme of coconut, kiwi, agave, lime": "Tequila 1800 Coconut, agua de coco, crema de coco, kiwi, agave y limón",
    "Rosé, strawberry purée, simple syrup, lime, fruit": "Vino rosado, puré de fresa, jarabe simple, limón y fruta",
    "Prosecco, peach purée, muddled mango, orange juice": "Prosecco, puré de durazno, mango machacado y jugo de naranja",
    "Modelo, house tomato juice-lime-spice blend, salty tajín rim": "Modelo con nuestra mezcla de jugo de tomate, limón y especias, y borde salado de tajín",
    "Mango, Strawberry, Pineapple, or Guava Jarritos with a shot of Los Sundays Tequila, 1800 Coconut Tequila, or Tito’s Vodka": "Jarritos de mango, fresa, piña o guayaba con un shot de tequila Los Sundays, tequila 1800 Coconut o vodka Tito’s",
    "Bottled Corona or Corona Light, loaded up with a shot of tequila and rimmed with salt or tajín": "Corona o Corona Light en botella, cargada con un shot de tequila y con borde de sal o tajín"
  }
};
