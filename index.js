// Load products
let products = getProducts();
let filteredProducts = [...products];

// Pagination
let currentPage = 1;
const itemsPerPage = 4;

// Render products
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!grid) {
    console.error("productGrid not found");
    return;
  }

  grid.innerHTML = "";

  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = list.slice(start, start + itemsPerPage);

  pageItems.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <div class="img-box">
          <img src="${p.image}" />
        </div>
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <p class="stock">${p.category}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

// SEARCH
function searchProducts(value) {
  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(value.toLowerCase())
  );
  renderProducts(filteredProducts);
}

// CATEGORY
function filterCategory(category) {
  filteredProducts =
    category === "All"
      ? products
      : products.filter(p => p.category === category);

  renderProducts(filteredProducts);
}

// SORT
function sortProducts() {
  filteredProducts.sort((a, b) => a.price - b.price);
  renderProducts(filteredProducts);
}

// PRICE FILTER
function filterByPrice(maxPrice) {
  document.getElementById("priceValue").innerText = "₹" + maxPrice;
  filteredProducts = products.filter(p => p.price <= maxPrice);
  renderProducts(filteredProducts);
}
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateNavCartCount();
  alert("Added to cart");
}




// INIT
renderProducts(products);
