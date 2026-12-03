/* =====================================================================
   PRECIOS Y STOCK DE PUNTO SANO
   Este archivo manda sobre la página: lo que cambies acá se ve en la web.

   CÓMO CAMBIAR ALGO (desde el celular o la compu):
   1. Entrá a github.com/francogavazza/punto-sano y abrí este archivo (precios.js).
   2. Tocá el lápiz (Edit) arriba a la derecha.
   3. Cambiá solo los números o true/false. No borres comas ni comillas.
   4. Abajo tocá "Commit changes". En 1 o 2 minutos se ve en la web.

   QUÉ SIGNIFICA CADA DATO:
   precio: 6000   → precio por unidad (sin puntos: 6000, no 6.000)
   promo2: 5000   → precio de CADA UNO llevando 2 o más. Poné 0 para sacar la promo.
   promo6: 16000  → (alfajores) precio de la media docena. 0 para sacarla.
   stock: true    → hay stock.  stock: false → aparece "Sin stock" y no se puede comprar.
   precio: 0      → aparece "Precio a confirmar" (como el pan dulce).
   ===================================================================== */
window.PUNTO_SANO_PRECIOS = {

  // ----- BUDINES -----
  "b-vainilla": { precio: 6000, promo2: 5000, stock: true },   // Budín de vainilla · 350 g
  "b-limon": { precio: 7000, promo2: 6000, stock: true },   // Budín de limón · 350 g
  "b-vainilla-chips": { precio: 9000, promo2: 8000, stock: true },   // Budín de vainilla con chips · 350 g
  "b-banana-chips": { precio: 10000, promo2: 9000, stock: true },   // Budín de banana con chips · 350 g
  "b-chocolate-cubierto": { precio: 10000, promo2: 9000, stock: true },   // Budín de chocolate · 350 g
  "b-almendras": { precio: 15000, promo2: 14000, stock: true },   // Budín de almendras · 350 g
  "bg-vainilla": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · vainilla · 1 kg
  "bg-vainilla-chips": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · vainilla con chips · 1 kg
  "bg-banana-chips": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · banana con chips · 1 kg
  "bg-vainilla-banana-chips": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · vainilla, banana y chips · 1 kg
  "bg-chocolate-banana": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · chocolate y banana · 1 kg
  "bg-chocolate": { precio: 30000, promo2: 0, stock: true },   // Budín grande de almendras · chocolate · 1 kg

  // ----- ALFAJORES -----
  "a-almendras": { precio: 4000, promo6: 21500, stock: true },   // Chocolate y almendras
  "a-glaseado-ddl": { precio: 3000, promo6: 16000, stock: true },   // Glaseado

  // ----- BIZCOCHUELOS -----
  "bc-vainilla": { precio: 10000, stock: true },   // Bizcochuelo de vainilla
  "bc-marmolado": { precio: 12000, stock: true },   // Bizcochuelo marmolado
  "bc-chocolate": { precio: 15000, stock: true },   // Bizcochuelo de chocolate

  // ----- CHIPÁ -----
  "ch-250": { precio: 9000, stock: true },   // Chipa · 250 g
  "ch-500": { precio: 15000, stock: true },   // Chipa · 500 g

  // ----- PIZZA -----
  "pp-24": { precio: 6000, promo2: 5000, stock: true },   // Prepizza
  "pz-jyq": { precio: 12000, promo2: 10000, stock: true },   // Pizza de paleta y queso

  // ----- PAN SIN TACC -----
  "p-almendras": { precio: 15000, stock: true },   // Pan de almendras
  "p-coco": { precio: 17000, stock: true },   // Pan de coco

  // ----- PAN DULCE -----
  "pd-chips": { precio: 0, stock: true },   // Pan dulce con chips de chocolate
  "pd-chocolate": { precio: 0, stock: true },   // Pan dulce de chocolate
  "pd-frutos-secos": { precio: 0, stock: true },   // Pan dulce de frutos secos
  "pd-frutos-chocolate": { precio: 0, stock: true },   // Pan dulce de frutos secos y chocolate

  // ----- CONFITURAS NAVIDEÑAS (precio por kilo) -----
  "n-garrapinada-mani": { precio: 10000, stock: true },   // Garrapiñada de maní
  "n-garrapinada-nuez": { precio: 40000, stock: true },   // Garrapiñada de nuez
  "n-mani-chocolate": { precio: 20000, stock: true },   // Maní bañado en chocolate
  "n-rocklets": { precio: 25000, stock: true },   // Rocklets
  "n-marroc": { precio: 35000, stock: true },   // Marroc en cubitos
  "n-garrapinada-almendras": { precio: 35000, stock: true },   // Garrapiñada de almendras
  "n-pasas-chocolate": { precio: 40000, stock: true },   // Pasas de uva bañadas en chocolate
  "n-almendras-chocolate": { precio: 45000, stock: true },   // Almendras bañadas en chocolate
  "n-arandanos-chocolate": { precio: 45000, stock: true },   // Arándanos bañados en chocolate
  "n-bocaditos-ddl": { precio: 50000, stock: true },   // Bocaditos de chocolate rellenos con dulce de leche
  "n-avellanas-chocolate": { precio: 55000, stock: true },   // Avellanas bañadas en chocolate
  "n-pistachos-chocolate": { precio: 120000, stock: true },   // Pistachos bañados en chocolate semiamargo

  // ----- HUELLA HERBAL -----
  "y-manzanilla-coco": { precio: 10000, stock: true },   // Manzanilla y coco
  "y-coco": { precio: 8000, stock: true },   // Coco
  "y-hierbas": { precio: 0, stock: false },   // Manzanilla, cedrón, burrito y coco rallado
  "y-cacao-coco": { precio: 0, stock: false },   // Cascarilla de cacao y coco

  // ----- CAFÉ -----
  "c-brasil-500-grano": { precio: 32000, stock: true },   // Café premium brasilero · 500 g · En grano
  "c-brasil-500-molido": { precio: 32000, stock: true },   // Café premium brasilero · 500 g · Molido
  "c-brasil-1000-grano": { precio: 51000, stock: true },   // Café premium brasilero · 1 kg · En grano
  "c-brasil-1000-molido": { precio: 51000, stock: true },   // Café premium brasilero · 1 kg · Molido
  "c-colombia-500-grano": { precio: 36000, stock: true },   // Café premium colombiano · 500 g · En grano
  "c-colombia-500-molido": { precio: 36000, stock: true },   // Café premium colombiano · 500 g · Molido
  "c-colombia-1000-grano": { precio: 63000, stock: true },   // Café premium colombiano · 1 kg · En grano
  "c-colombia-1000-molido": { precio: 63000, stock: true },   // Café premium colombiano · 1 kg · Molido

  // ----- PROTEÍNAS -----
  "s-ena-100whey-900-vainilla": { precio: 80000, stock: true },   // Proteína ENA 100% Whey · 900 g · Vainilla
  "s-ena-whey-930-vainilla": { precio: 95000, stock: true },   // Proteína ENA Truemade · 930 g · Vainilla
  "s-ena-whey-930-chocolate": { precio: 95000, stock: true },   // Proteína ENA Truemade · 930 g · Chocolate
  "s-ena-whey-930-frutilla": { precio: 95000, stock: true },   // Proteína ENA Truemade · 930 g · Frutilla
  "s-ena-whey-930-cookies-cream": { precio: 95000, stock: true },   // Proteína ENA Truemade · 930 g · Cookies & Cream
  "s-ena-whey-930-banana": { precio: 95000, stock: true },   // Proteína ENA Truemade · 930 g · Banana

  // ----- CREATINA -----
  "s-ena-creatina-electrolitos-302-pink": { precio: 30000, stock: true },   // Creatina ENA + Electrolitos · 302 g · Pink Lemonade

  // ----- PREENTRENOS -----
  "s-ena-prewar-400-fruit-punch": { precio: 35000, stock: true },   // Preentreno ENA Pre War · 400 g · Fruit Punch
};
