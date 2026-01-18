/* -------------------- DATA -------------------- */

// Product list (single source of truth)
let products = [
  { id: 101, name: "Laptop", price: 55000, stock: 5, category: "Electronics" },
  { id: 102, name: "Mouse", price: 500, stock: 20, category: "Accessories" },
  { id: 103, name: "Keyboard", price: 1200, stock: 15, category: "Accessories" },
  { id: 104, name: "Headphones", price: 2500, stock: 10, category: "Electronics" }
];


// Cart persistence
let cart = JSON.parse(localStorage.getItem("cart")) || {};

let total = 0;

// DOM references
const cartItems = document.getElementById("cartItems");
const totalDisplay = document.getElementById("total");
const productTable = document.getElementById("productTable");

/* -------------------- PRODUCT RENDERING -------------------- */

function renderProducts(list = products) {
  productTable.innerHTML = "";

  list.forEach(product => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td>${product.stock}</td>
      <td>
        <button onclick="addToCart('${product.name}', ${product.price})"
          ${product.stock === 0 ? "disabled" : ""}>
          Add
        </button>
      </td>
    `;

    productTable.appendChild(row);
  });
}


/* -------------------- CART FUNCTIONS -------------------- */

function addToCart(name, price) {
  const product = products.find(p => p.name === name);

  if (product.stock <= 0) {
    alert("Out of stock!");
    return;
  }

  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { price: price, qty: 1 };
  }

  product.stock -= 1;
  renderCart();
  renderProducts();
}

function removeItem(name) {
  const product = products.find(p => p.name === name);
  product.stock += cart[name].qty;

  delete cart[name];
  renderCart();
  renderProducts();
}

function changeQty(name, delta) {
  const product = products.find(p => p.name === name);

  if (delta === 1 && product.stock <= 0) {
    alert("No more stock available!");
    return;
  }

  cart[name].qty += delta;
  product.stock -= delta;

  if (cart[name].qty <= 0) {
    delete cart[name];
  }

  renderCart();
  renderProducts();
}

function clearCart() {
  for (let item in cart) {
    const product = products.find(p => p.name === item);
    product.stock += cart[item].qty;
  }

  cart = {};
  localStorage.removeItem("cart");
  renderCart();
  renderProducts();
}

/* -------------------- CART RENDERING -------------------- */

function renderCart() {
  cartItems.innerHTML = "";
  total = 0;

  for (let item in cart) {
    const cost = cart[item].price * cart[item].qty;
    total += cost;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item} - ₹${cart[item].price} × ${cart[item].qty}
      <button onclick="changeQty('${item}', 1)">+</button>
      <button onclick="changeQty('${item}', -1)">−</button>
      <button onclick="removeItem('${item}')">Remove</button>
    `;
    cartItems.appendChild(li);
  }
  document.getElementById("cartCount").textContent =
  Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

  let finalAmount = applyDiscount(total) - couponDiscount;
  totalDisplay.textContent = `Total: ₹${finalAmount}`;

  localStorage.setItem("cart", JSON.stringify(cart));
}

/* -------------------- BUSINESS LOGIC -------------------- */

function applyDiscount(amount) {
  if (amount > 5000) {
    return amount * 0.9; // 10% discount
  }
  return amount;
}
/* -------------------- COUPON LOGIC -------------------- */
let couponApplied = false;
let couponDiscount = 0;

function applyCoupon() {
  const code = document.getElementById("coupon").value;
  const msg = document.getElementById("couponMsg");

  if (code === "SAVE10" && total >= 3000 && !couponApplied) {
    couponDiscount = total * 0.1;
    couponApplied = true;
    msg.textContent = "Coupon applied! 10% off.";
  } else if (couponApplied) {
    msg.textContent = "Coupon already applied.";
  } else {
    msg.textContent = "Invalid or ineligible coupon.";
  }

  renderCart();
}

/* -------------------- SORTING -------------------- */

function sortProducts() {
  products.sort((a, b) => a.price - b.price);
  renderProducts();
}
/* -------------------- FILTER LOGIC -------------------- */

function filterByCategory() {
  const selected = document.getElementById("categoryFilter").value;

  if (selected === "All") {
    renderProducts();
    return;
  }

  const filtered = products.filter(p => p.category === selected);
  renderProducts(filtered);
}
/* -------------------- SEARCH LOGIC -------------------- */

function searchProduct(keyword) {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );
  renderProducts(filtered);
}
/* -------------------- SUMMARY LOGIC -------------------- */

function showSummary() {
  if (Object.keys(cart).length === 0) {
    alert("Cart is empty!");
    return;
  }

  const order = {
    items: cart,
    amount: applyDiscount(total) - couponDiscount,
    date: new Date().toLocaleString()
  };

  let history = JSON.parse(localStorage.getItem("orders")) || [];
  history.push(order);
  localStorage.setItem("orders", JSON.stringify(history));

  alert("Order placed successfully!");

  clearCart();
  couponApplied = false;
  couponDiscount = 0;
}
/* -------------------- ORDER HISTORY LOGIC -------------------- */

function viewOrders() {
  const history = JSON.parse(localStorage.getItem("orders")) || [];

  if (history.length === 0) {
    alert("No past orders.");
    return;
  }

  let msg = "Order History:\n\n";
  history.forEach((order, index) => {
    msg += `Order ${index + 1} | ₹${order.amount} | ${order.date}\n`;
  });

  alert(msg);
}


/* -------------------- INITIAL LOAD -------------------- */

renderProducts();
renderCart();
