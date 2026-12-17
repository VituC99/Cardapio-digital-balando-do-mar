const abas = document.querySelectorAll("details");

abas.forEach(function (aba) {
  aba.addEventListener("toggle", function () {
    if (!aba.open) return;
    abas.forEach(function (outra) {
      if (outra !== aba) outra.open = false;
    });
  });
});

const idiomasDisponiveis = ["pt", "en", "es"];
const idiomaPadrao = "pt";

const traducoes = {
  en: {
    "Cardápio": "Menu",
    "Bebidas": "Drinks",
    "Petiscos": "Appetizers",
    "Caldos": "Broths",
    "Carnes": "Meats",
    "Aves": "Poultry",
    "Frutos do Mar": "Seafood",
    "Porções": "Sides",
    "Águas e Refrigerantes": "Water & Soft Drinks",
    "Sucos": "Juices",
    "Cervejas": "Beers",
    "Outras bebidas alcoólicas": "Other alcoholic drinks",
    "Água sem gás": "Still water",
    "Água com gás": "Sparkling water",
    "Água de coco": "Coconut water",
    "Refrigerante em lata": "Canned soft drink",
    "Refrigerante 1 litro": "1-liter soft drink",
    "Abacaxi": "Pineapple",
    "Goiaba": "Guava",
    "Manga": "Mango",
    "Maracujá": "Passion fruit",
    "Graviola": "Soursop",
    "Cerveja sem Álcool": "Non-alcoholic beer",
    "Cerveja em lata": "Canned beer",
    "Batata Frita": "French fries",
    "Peixe Frito": "Fried fish",
    "Arroz": "Rice",
    "Salada": "Salad",
    "Camarão": "Shrimp",
    "Sururú": "Sururu (small mussels)",
    "Polvo": "Octopus",
    "Feijão": "Beans",
    "Todos os pratos servem 2 pessoas e acompanham arroz, feijão ou pirão e farofa.": "All dishes serve 2 people and come with rice, beans or pirão (cassava-flour porridge), and farofa (toasted cassava flour).",
  },
  es: {
    "Cardápio": "Menú",
    "Bebidas": "Bebidas",
    "Petiscos": "Tapas",
    "Caldos": "Caldos",
    "Carnes": "Carnes",
    "Aves": "Aves",
    "Frutos do Mar": "Mariscos",
    "Porções": "Guarniciones",
    "Águas e Refrigerantes": "Agua y Refrescos",
    "Sucos": "Jugos",
    "Cervejas": "Cervezas",
    "Outras bebidas alcoólicas": "Otras bebidas alcohólicas",
    "Água sem gás": "Agua sin gas",
    "Água com gás": "Agua con gas",
    "Água de coco": "Agua de coco",
    "Refrigerante em lata": "Refresco en lata",
    "Refrigerante 1 litro": "Refresco de 1 litro",
    "Abacaxi": "Piña",
    "Goiaba": "Guayaba",
    "Manga": "Mango",
    "Maracujá": "Maracuyá",
    "Graviola": "Guanábana",
    "Cerveja sem Álcool": "Cerveza sin alcohol",
    "Cerveja em lata": "Cerveza en lata",
    "Batata Frita": "Papas fritas",
    "Peixe Frito": "Pescado frito",
    "Arroz": "Arroz",
    "Salada": "Ensalada",
    "Camarão": "Camarones",
    "Sururú": "Sururú (mejillones pequeños)",
    "Polvo": "Pulpo",
    "Feijão": "Frijoles",
    "Todos os pratos servem 2 pessoas e acompanham arroz, feijão ou pirão e farofa.": "Todos los platos sirven 2 personas y vienen con arroz, frijoles o pirão (gachas de harina de mandioca) y farofa (harina de mandioca tostada).",
  },
};

const elementos = document.querySelectorAll("h1, h2, summary, .nome, .aviso");

elementos.forEach(function (el) {
  el.dataset.original = el.textContent.trim();
});

function traduzir(idioma) {
  document.documentElement.lang = idioma;

  elementos.forEach(function (el) {
    const original = el.dataset.original;
    let texto = original;
    if (traducoes[idioma] && traducoes[idioma][original]) {
      texto = traducoes[idioma][original];
    }
    if (el.textContent !== texto) {
      el.textContent = texto;
    }
  });
}

function codigoCurto(texto) {
  return String(texto).slice(0, 2).toLowerCase();
}

function descobrirIdioma() {
  const daUrl = codigoCurto(new URLSearchParams(window.location.search).get("lang") || "");
  if (idiomasDisponiveis.includes(daUrl)) return daUrl;

  const preferidos = navigator.languages || [navigator.language];
  for (const lingua of preferidos) {
    const codigo = codigoCurto(lingua);
    if (idiomasDisponiveis.includes(codigo)) return codigo;
  }

  return idiomaPadrao;
}

traduzir(descobrirIdioma());