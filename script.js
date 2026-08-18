const menu = {
  maki: [
    { name: "Dragon Roll", desc: "Eel & avocado", price: "$18.00", image: "dganll.jpeg ", liked: true },
    { name: "Spicy Tuna", desc: "Fresh tuna, chili", price: "$16.00", image: "scytna.jpeg", liked: false },
    { name: "California Roll", desc: "Crab, avocado", price: "$14.00", image: "calfnall.jpeg", liked: true },
    { name: "Rainbow Roll", desc: "Assorted fish", price: "$22.00", image: "anb.jpeg", liked: false },
    { name: "Salmon Maki", desc: "Norwegian salmon", price: "$15.00", image: "slmn.jpeg", liked: false },
    { name: "Tempura Roll", desc: "Crispy shrimp", price: "$17.00", image: "tma.jpeg", liked: true },
  ],
  nigiri: [
    { name: "Salmon Nigiri", desc: "2 pieces", price: "$8.00", image: "salmng.jpeg", liked: true },
    { name: "Tuna Nigiri", desc: "Bluefin tuna", price: "$10.00", image: "tnang.jpeg", liked: false },
    { name: "Eel Nigiri", desc: "Unagi glaze", price: "$9.00", image: "eelng.jpeg", liked: false },
    { name: "Yellowtail", desc: "Hamachi", price: "$11.00", image: "yellownigri.jpeg", liked: true },
    { name: "Shrimp Nigiri", desc: "Sweet shrimp", price: "$7.00", image: "shrimong.jpeg", liked: false },
    { name: "Octopus Nigiri", desc: "Tako", price: "$9.00", image: "octpsngr.jpeg", liked: false },
  ],
  sashimi: [
    { name: "Tuna Sashimi", desc: "5 slices", price: "$24.00", image: "tnasashm.jpeg", liked: true },
    { name: "Salmon Sashimi", desc: "5 slices", price: "$20.00", image: "salmnsashm.jpeg", liked: false },
    { name: "Mixed Platter", desc: "Chef's selection", price: "$38.00", image: "mxlattsashm.jpeg", liked: true },
    { name: "Yellowtail", desc: "Hamachi cuts", price: "$22.00", image: "ylsashm.jpeg", liked: false },
    { name: "Scallop Sashimi", desc: "Hokkaido", price: "$26.00", image: "scallsashm.jpeg", liked: false },
    { name: "Sea Bass", desc: "Suzuki", price: "$21.00", image: "sabss.jpeg", liked: true },
  ],
  appetizers: [
    { name: "Edamame", desc: "Sea salt", price: "$6.00", image: "11 (1).jpeg", liked: false },
    { name: "Miso Soup", desc: "Traditional", price: "$5.00", image: "misos.jpeg", liked: true },
    { name: "Gyoza", desc: "Pan-fried", price: "$9.00", image: "gayza.jpeg", liked: false },
    { name: "Seaweed Salad", desc: "Wakame", price: "$7.00", image: "salad.jpeg", liked: true },
    { name: "Takoyaki", desc: "Octopus balls", price: "$10.00", image: "takoyak.jpeg", liked: false },
    { name: "Tempura", desc: "Shrimp & veg", price: "$12.00", image: "tempura.jpeg", liked: false },
  ],
};

const ITEMS_PER_PAGE = 4;
let currentCategory = "maki";
let currentPage = 0;
const favorites = new Set();

const grid = document.getElementById("productGrid");
const categoryList = document.getElementById("categoryList");
const btnNext = document.getElementById("btnNext");

function heartSvg(filled) {
  if (filled) {
    return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

function getItems() {
  return menu[currentCategory] || [];
}

function renderProducts() {
  const items = getItems();
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  if (currentPage >= totalPages) currentPage = 0;

  const start = currentPage * ITEMS_PER_PAGE;
  const slice = items.slice(start, start + ITEMS_PER_PAGE);

  grid.innerHTML = slice
    .map((item, i) => {
      const id = `${currentCategory}-${start + i}`;
      const liked = favorites.has(id) || item.liked;
      return `
        <article class="product-card" data-id="${id}">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="product-info">
            <h3 class="product-name">${item.name}</h3>
            <p class="product-desc">${item.desc}</p>
            <p class="product-price">${item.price}</p>
          </div>
          <button type="button" class="btn-fav ${liked ? "liked" : ""}" aria-label="Add to favorites">
            ${heartSvg(liked)}
          </button>
        </article>
      `;
    })
    .join("");

  btnNext.style.visibility = totalPages > 1 ? "visible" : "hidden";
}

categoryList.addEventListener("click", (e) => {
  const btn = e.target.closest(".category-btn");
  if (!btn) return;

  categoryList.querySelectorAll(".category-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.dataset.category;
  currentPage = 0;
  renderProducts();
});

grid.addEventListener("click", (e) => {
  const favBtn = e.target.closest(".btn-fav");
  if (!favBtn) return;

  const card = favBtn.closest(".product-card");
  const id = card.dataset.id;

  if (favorites.has(id)) {
    favorites.delete(id);
    favBtn.classList.remove("liked");
    favBtn.innerHTML = heartSvg(false);
  } else {
    favorites.add(id);
    favBtn.classList.add("liked");
    favBtn.innerHTML = heartSvg(true);
  }
});

btnNext.addEventListener("click", () => {
  const totalPages = Math.ceil(getItems().length / ITEMS_PER_PAGE);
  currentPage = (currentPage + 1) % totalPages;
  renderProducts();
});

renderProducts();
