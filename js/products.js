let products = getProducts();
let filteredProducts = [...products];

// ---------- RENDER ----------
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  list.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <div class="img-box">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <p class="stock">${p.category}</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>
         Add to Cart
        </button>

      </div>
    `;
  });
}

// ---------- SEARCH ----------
function searchProducts(value) {
  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(value.toLowerCase())
  );
  renderProducts(filteredProducts);
}

// ---------- CATEGORY ----------
function filterCategory(category) {
  filteredProducts =
    category === "All Categories" || category === "All"
      ? products
      : products.filter(p => p.category === category);

  renderProducts(filteredProducts);
}

// ---------- SORT ----------
function sortProducts() {
  filteredProducts.sort((a, b) => a.price - b.price);
  renderProducts(filteredProducts);
}

// ---------- PRICE FILTER ----------
function filterByPrice(maxPrice) {
  document.getElementById("priceValue").innerText = "₹" + maxPrice;
  filteredProducts = products.filter(p => p.price <= maxPrice);
  renderProducts(filteredProducts);
}

// ---------- INIT ----------
renderProducts(products);
