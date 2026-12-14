/* =====================================================================
   JOTORO: THIS IS THE ONLY FILE YOU NEED TO EDIT FOR DAY-TO-DAY UPDATES
   ---------------------------------------------------------------------
   Este es el único archivo que hay que editar para actualizar la web:
   precios, platos, fotos, horarios y promociones.

   AÑADIR UNA FOTO A UN PLATO
     1. Guarda la foto en  assets/img/   (ejemplo: kbbq-tacos.jpg)
     2. Añade al plato:    photo: "kbbq-tacos.jpg"
     El plato se convierte solo en una tarjeta grande con foto.

   MARCAR COMO FAVORITO:   fav: true

   DESPUÉS DE CAMBIAR EL MENÚ: abre Terminal en esta carpeta y escribe
     node tools/actualizar-menu.js
   Así Google lee el menú nuevo. (Los clientes ya lo ven aunque no lo hagas.)
   ===================================================================== */

window.JOTORO = {

  /* Barra de promoción arriba de la web.
     active: true la enciende. days: 0=domingo, 1=lunes, 2=martes ... 6=sábado.
     days: [] la muestra todos los días. CONFIRMA EL PRECIO ANTES DE ENCENDERLA. */
  promo: {
    active: false,
    days: [2],
    text: "Taco Tuesday is on: $5 tacos and $6 margaritas",
    linkText: "See the menu",
    link: "menu.html"
  },

  /* Horario, formato 24 h. 24 = medianoche. Orden: domingo a sábado. */
  hours: [
    { day: "Sunday",    open: 11, close: 22 },
    { day: "Monday",    open: 11, close: 22 },
    { day: "Tuesday",   open: 11, close: 23 },
    { day: "Wednesday", open: 11, close: 23 },
    { day: "Thursday",  open: 11, close: 23 },
    { day: "Friday",    open: 11, close: 24 },
    { day: "Saturday",  open: 11, close: 24 }
  ],

  orderUrl: "https://www.toasttab.com/jotorro-mexican-615-channelside-drive-suite-114",

  /* Los eplatos con foto de la portada (usa el "name" exacto del menú). */
  homeFavorites: [
    "Supreme Guacamole",
    "El Gringo Beef Tacos",
    "Crispy Tempura Fish",
    "Birria Tacos",
    "Chicken Quesadilla"
  ],

  /* RESEÑAS DE GOOGLE (portada). Las frases cambian cada 5 segundos.
     REGLAS: nunca inventar. Cada frase sale de una reseña real y pública
     de JoToro en Google. Se puede recortar a la mejor frase (15 palabras o
     menos) y corregir tildes o puntuación, pero NO cambiar palabras ni
     juntar dos reseñas. Elige 3, mejor de 5 estrellas y recientes.
     Ejemplo:  { text: "La frase exacta del cliente." },
     Con nombre (solo si hace falta):  { text: "...", name: "María G." },
     Guarda en un documento aparte el texto completo, la fecha y el enlace
     de cada reseña usada, como prueba de dónde salió.

     ⚠️ ACTUALIZAR CADA 2 O 3 MESES: "rating" y "count" deben ser los mismos
     números que salen en Google Maps. Última revisión: 13 Dec 2026. */
  reviews: {
    title: "What people are saying",
    rating: 4.0,
    count: 1282,
    googleUrl: "https://maps.google.com/?cid=1265753628769354554",
    quotes: [
      { text: "First time here and food was excellent. Their salsa is amazing." },
      { text: "Great fajitas, perfect spot to visit before you go to the Lightning game." },
      { text: "Very satisfied with the happy hour, had 5 delicious tacos and 2 frozen margaritas." }
    ]
  },




  menu: [
    { tab: "Food", sections: [
      { name: "Chips & Dips", items: [
        { name: "Supreme Guacamole", price: 16, desc: "Roasted corn, pico, jalapeño, pickled onion & cotija", photo: "supreme-guacamole.jpg" },
        { name: "Classic Guacamole", price: 14 },
        { name: "The Three Amigos", price: 20, desc: "House salsa, classic guac, creamy queso" },
        { name: "El Dorado Queso Dip", price: 16, desc: "Creamy queso blanco with Tex-Mex ground beef, pico, fresh jalapeño, topped with roasted corn, cotija & sour cream" },
        { name: "Queso Blanco", price: 12 },
        { name: "Salsa", price: 6 }
      ]},
      { name: "House Tacos", note: "Two per order on fresh flour tortillas. Blue corn on request. Make it a plate with rice and beans for +$3.", items: [
        { name: "Grilled Baja Shrimp*", price: 18, desc: "Blackened with Thai-chili lime, lettuce, pickled onion, sesame & cilantro", photo: "baja-shrimp-tacos.jpg" },
        { name: "El Gringo Beef Tacos", price: 18, desc: "Tex-Mex ground beef, lettuce, pico, crema, jack & colby cheese", photo: "gringo-beef-tacos.jpg", fav: true },
        { name: "Crispy Tempura Fish", price: 18, desc: "Chipotle mayo, pickled red onion, lettuce & buttermilk dill dressing", photo: "tempura-fish-tacos.jpg" },
        { name: "Birria Tacos", price: 18, desc: "Slow-braised beef, pepper jack cheese, diced onion, with spicy beef broth for dipping", photo: "birria-tacos.jpg", fav: true },
        { name: "Chicken al Carbon", price: 18, desc: "Chargrilled chipotle chicken, salsa cruda, onion, lettuce & radish" },
        { name: "Steak Ranchero*", price: 18, desc: "Marinated, chargrilled steak, salsa ranchera, pico, lettuce, cilantro" },
        { name: "The KBBQ Special", price: 18, desc: "Slow-braised Korean barbecue beef, awesome sauce, radish, cilantro, scallion" },
        { name: "Grilled Tofu & Pineapple", price: 16, desc: "Marinated tofu, pineapple salsa, vegan chipotle mayo, lettuce, pickled red onion" },
        { name: "Bean & Cheese Tacos", price: 14, desc: "Black beans, shredded jack cheese, lettuce, pico, crema" }
      ]},
      { name: "Fajitas", note: "Served sizzling with guacamole, sour cream, cheese, pico de gallo and lettuce on the side. Make it a plate with rice and beans for +$3.", items: [
        { name: "Chicken Fajitas", price: 26 },
        { name: "Steak Fajitas", price: 32 },
        { name: "Shrimp Fajitas", price: 32 }
      ]},
      { name: "Quesadillas", note: "Make it a plate with rice and beans for +$3.", items: [
        { name: "Chicken Quesadilla", price: 18, desc: "Chipotle chicken, salsa cruda, pico de gallo & crema", photo: "chicken-quesadilla.jpg", fav: true },
        { name: "Birria Quesadilla", price: 18, desc: "Slow-braised beef, pepper jack cheese, diced onion, cilantro, pico and spicy beef broth for dipping" },
        { name: "Steak Quesadilla*", price: 18, desc: "Chargrilled steak, pepper jack cheese, salsa ranchera, pico, cilantro" }
      ]},
      { name: "Burritos", note: "Rolled with fresh flour tortillas, or make it a bowl.", items: [
        { name: "Chicken Fundido Burrito", price: 19, desc: "Chipotle chicken, queso fundido, rice, beans, pickled onion, crema, pico and hot sauce drizzle", fav: true },
        { name: "Steak Burrito “East L.A. Style”", price: 19, desc: "Marinated, chargrilled steak, ranchero sauce, rice, beans, crema & cheese", fav: true },
        { name: "KBBQ Beef Burrito", price: 19, desc: "Slow-braised Korean barbecue beef, salsa ranchera, sesame, scallion, rice, beans, crema & cheese" },
        { name: "The Gringo Burrito", price: 19, desc: "Tex-Mex ground beef, house queso, salsa ranchera, crema, pico, rice, beans & cheese" }
      ]},
      { name: "Nachos", items: [
        { name: "Street Corn Chicken Nachos", price: 18, desc: "Chicken, grilled corn, queso, pickled red onion, radish, jalapeño, cotija cheese", fav: true },
        { name: "Gringo Nachos", price: 16, desc: "Tex-Mex ground beef, queso blanco, pickled red onion, fresh jalapeño, sour cream" },
        { name: "Veggie Nachos", price: 14, desc: "Black beans, queso, grilled corn, pickled red onion, radish, jalapeño, cotija cheese, pico, cilantro" }
      ]},
      { name: "Salads", items: [
        { name: "Classic Taco Salad", price: 18, desc: "Tex-Mex ground beef, black beans, pico, jalapeño, crema, salsa, cilantro in a crispy tortilla shell", fav: true },
        { name: "Mexican Cobb Salad", price: 18, desc: "Chargrilled chipotle chicken, grilled corn, black beans, red onion, avocado, pico, fresh jalapeño, jack cheese, chipotle ranch. Substitute shrimp +$4" }
      ]},
      { name: "Sweet", items: [
        { name: "Dulce de Leche Donut Sundae", price: 10, desc: "Glazed donut with cinnamon ice cream, caramel drizzle" }
      ]}
    ]},

    { tab: "Drinks", sections: [
      { name: "Margs", items: [
        { name: "Fast & Furious Flight", price: 24, desc: "A sampling of our four best sellers: Mi Casa, The Bull, Prickly Pear & Frozen Margarita", photo: "flight.jpg" },
        { name: "The Bull", price: 14, desc: "Tradicional Silver, grain alcohol, lychee, coconut puree, lime. The strongest drink in the house!", photo: "the-bull.jpg" },
        { name: "Mi Casa", price: 13, desc: "Tradicional Silver, house sour, lime and orange", photo: "margarita.jpg" },
        { name: "Cloud 9 Margarita", price: 16, desc: "Winner of Tampa Bay’s Annual Margarita Wars! Reposado tequila, Cointreau, fresh lime juice, grenadine and our house-made cotton candy syrup. Rimmed with cotton candy crystals" },
        { name: "Prickly Pear", price: 14, desc: "El Texano Blanco, prickly pear syrup, fresh lime" },
        { name: "Pretty Boy", price: 15, desc: "El Mayor Blanco, pineapple, lime, raspberry puree, Grand Marnier" },
        { name: "Paloma", price: 14, desc: "Dobel Diamante, Jarritos grapefruit soda, fresh lime. The original skinny margarita" },
        { name: "Golden Margarita", price: 16, desc: "Old School version. Mi Casa with a kicker of Grand Marnier" },
        { name: "The Skinny Superior", price: 15, desc: "Dobel Diamante, fresh OJ, lime, touch of agave" }
      ]},
      { name: "Frozens", items: [
        { name: "Pineapple Mangonada", price: 14, desc: "Our specialty! House piña colada, chamoy, mango and tajín" },
        { name: "Frozen Margarita", price: 13, desc: "A frozen version of the Mi Casa" },
        { name: "Piña Colada", price: 13, desc: "JoToro house version. Dole Whip, Coco Lopez, coconut rum" },
        { name: "Frozen Flight", price: 22, desc: "A sampling of Frozen Margarita, Pineapple Mangonada, Strawberry Margarita & Piña Colada" }
      ]},
      { name: "Cocktails", items: [
        { name: "Spicy Watermelon", price: 14, desc: "Jalapeño-infused reposado tequila, chili liqueur, fresh watermelon, lime" },
        { name: "Spicy Peyote", price: 14, desc: "Jalapeño-infused reposado tequila, 400 Conejos Mezcal, chili liqueur, lime, muddled pineapple" },
        { name: "Dragonfruit Mojito", price: 14, desc: "Bacardi Light Rum, dragonfruit, prickly pear simple syrup, mint" },
        { name: "Old Fashioned Añejo", price: 16, desc: "Dobel Añejo, orange bitters, simple syrup, orange zest, filthy cherry" },
        { name: "Coconut Kiwi Martini", price: 15, desc: "1800 Coconut Tequila, coconut water, creme of coconut, kiwi, agave, lime" },
        { name: "Strawberry Sangria", price: 13, desc: "Rosé, strawberry purée, simple syrup, lime, fruit" },
        { name: "Mango Peach Sangria", price: 15, desc: "Prosecco, peach purée, muddled mango, orange juice" }
      ]},
      { name: "Squeeze Me!", note: "Your favorite margaritas or cocktails in a jumbo squeeze bottle.", items: [
        { name: "22-Ounce Squeeze Bottle", price: 22 },
        { name: "Refills", price: 14 }
      ]},
      { name: "Well-Dressed & Loaded", items: [
        { name: "Michelada", price: 9, desc: "Modelo, house tomato juice-lime-spice blend, salty tajín rim" },
        { name: "Loaded Jarritos", price: 12, desc: "Mango, Strawberry, Pineapple, or Guava Jarritos with a shot of Los Sundays Tequila, 1800 Coconut Tequila, or Tito’s Vodka" },
        { name: "Loaded Corona", price: 12, desc: "Bottled Corona or Corona Light, loaded up with a shot of tequila and rimmed with salt or tajín" }
      ]},
      { name: "Cold Beers", compact: true, groups: [
        { name: "Draft", items: [["Corona Premier", 8.5], ["Dos Equis Amber", 8], ["Michelob Ultra", 7.5], ["Modelo Especial", 8.5], ["Pacifico", 8.5], ["Cigar City Jai Alai", 9]] },
        { name: "Bottles", items: [["Coors Light", 7], ["Corona", 8], ["Corona Light", 8], ["Miller Lite", 7], ["Modelo Negra", 8], ["PBR", 7], ["Stella Artois", 7.5], ["Yuengling", 7]] },
        { name: "Canned Cocktails", items: [["High Noon Hard Seltzers", 8], ["High Noon Tequila", 8], ["Jose Cuervo Sparkling Cocktails", 9], ["Surfside Cocktails", 9]] }
      ]}
    ]},

    { tab: "Tequila", sections: [
      { name: "Blanco", columns: ["1 oz pour", "Margarita"], rows: [["1800 Silver",7,13],["1800 Cristalino",10,17],["Aguasol Blanco",8.5,15],["Casamigos Blanco",9.5,16],["Casa Azul Blanco",9.5,16],["Código 1530 Blanco",9,15],["Dobel Diamante",8,14],["Don Fulano Blanco",8,14],["Don Julio Blanco",9,15],["El Tesoro Blanco",9,15],["El Texano Blanco",7,13],["El Mayor Blanco",8,14],["Espolòn Blanco",7,13],["Gran Centenario Cristalino",11,18],["Gran Coramino Cristalino",9.5,16],["Flecha Azul Blanco",8,14],["Jose Cuervo Reserva de Familia Platino",10,17],["Lalo Blanco",8.5,14],["Lana Blanco",10,17],["Los Sundays Blanco",8,14],["Milagro Silver",7,13],["NuevoUno Blanco",9.5,16],["Patrón Silver",9,15],["Siempre Plata",8,14],["Siempre Supremo",11,18],["Siete Leguas Blanco",9.5,17],["Tequila Ocho Plata",9,14]] },
      { name: "Reposado", columns: ["1 oz pour", "Margarita"], rows: [["1800 Repo",8,14],["Aguasol Repo",9,15],["Casamigos Repo",11,18],["Dobel Reposado",9,15],["Don Fulano Repo",10,17],["Don Julio Repo",10,17],["Dulce Oro Honey Repo",10,17],["El Tesoro Repo",11.5,18],["El Mayor Repo",8,14],["Flecha Azul Repo",9,15],["Gran Coramino Repo",10,17],["Jose Cuervo Reserva de Familia Repo",12,20],["Lana Repo",11,17],["Los Sundays Repo",8.5,15],["Nosotros Repo",9,15],["NuevoUno Repo",11,18],["Siempre Repo",9.5,16],["Tequila Ocho Repo",9.5,16]] },
      { name: "Añejo", columns: ["1 oz pour", "Margarita"], rows: [["1800 Añejo",9.5,16],["Dobel Añejo",10,17],["Don Julio Añejo",11,18],["El Mayor Añejo",9,15],["Flecha Azul Añejo",10,17],["Gran Centenario Añejo",10,17],["Gran Coramino Añejo",9.5,16],["NuevoUno Añejo",13,21],["Siempre Añejo",10,17],["Tequila Ocho Añejo",12,19]] },
      { name: "Sabor", columns: ["1 oz pour", "Margarita"], rows: [["21 Seeds Grapefruit Hibiscus",8,14],["21 Seeds Valencia Orange",8,14],["1800 Coconut",7.5,13],["Chica-Chida Peanut Butter",7,12],["Los Sundays Jalapeño",8,14],["Tanteo Chipotle",8,14],["Tanteo Habanero",8,14]] },
      { name: "Mezcal", columns: ["1 oz pour", "Margarita"], rows: [["400 Conejos",8,14],["Bozal Espadín",9.5,16],["Casamigos",13.5,22],["Código 1530",12,19],["Del Maguey Vida",10,17],["Ilegal Joven",9.5,16],["Montelobos Joven",9.5,16],["SuCasa Mezcal",9,15]] },
      { name: "Super Premium", note: "Because you only live once.", columns: ["1 oz pour", "2 oz pour"], rows: [["1800 Milenio Extra Añejo",35,55],["818 Ocho Extra Añejo",28,42],["Avión 44 Extra Añejo",32,50],["Casa Dragones Blanco",18,25],["Casa Dragones Añejo",32,50],["Casamigos Añejo",18,25],["Cierto Repo",16,28],["Cierto Añejo",28,45],["Cierto Extra Añejo",48,68],["Clase Azul Reposado",32,50],["Clase Azul Gold",50,70],["Código 1530 Añejo",22,35],["Flecha Azul Extra Añejo",48,68],["Gran Centenario Leyenda",32,50],["Gran Coramino Añejo",20,32],["Dobel 50 Cristalino",25,40],["Don Julio 1942 Añejo",32,50],["El Mayor Extra Añejo",20,32],["El Tesoro Paradiso",28,45],["Jose Cuervo Reserva de Familia Extra Añejo",32,50],["Komos Extra Añejo Cristalino",25,40],["Siempre Vivo",18,24],["Tears of Llorona Extra Añejo",50,70],["Tequila Ocho Extra Añejo",32,50],["Clase Azul Añejo",85,125],["Dobel 50 Silver Oak",100,175],["Jose Cuervo 250th Anniversario Extra Añejo",300,null]] }
    ]}
  ]
};
