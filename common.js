// ---------- PRODUCT INITIALIZATION ----------

  localStorage.setItem(
    "products",
    JSON.stringify([
      { id: 1, name: "Laptop", price: 55000, category: "Electronics", image: "assets/images/laptop.svg" },
      { id: 2, name: "Mouse", price: 500, category: "Accessories", image: "assets/images/mouse.svg" },
      { id: 3, name: "Keyboard", price: 1200, category: "Accessories", image: "assets/images/keyboard.svg" },
      { id: 4, name: "Headphones", price: 2500, category: "Accessories", image: "assets/images/headphones.svg" },
      { id: 5, name: "Monitor", price: 12000, category: "Electronics", image: "assets/images/monitor.svg" },
      { id: 6, name: "Webcam", price: 3000, category: "Electronics", image: "assets/images/webcam.svg" },
      { id: 7, name: "USB Hub", price: 800, category: "Accessories", image: "assets/images/usb.svg" },
      { id: 8, name: "Speaker", price: 4000, category: "Electronics", image: "assets/images/speaker.svg" },
      { id: 9, name: "Joystick", price: 1000, category: "Electronics", image: "assets/images/Joystick.svg" },
      { id: 10, name: "Adapter", price: 4000, category: "Electronics", image: "assets/images/Adapter.svg" }
    ])
  );



// ---------- HELPERS ----------
function getProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

// ---------- CART ----------
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!Array.isArray(cart)) {
    cart = [];
  }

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
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || {};
  const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  const badge = document.querySelector(".cart-badge");
  if (badge) badge.innerText = count;
}
image: "assets/images/laptop.svg"
image: "assets/images/mouse.svg"
image: "assets/images/keyboard.svg"
image: "assets/images/headphones.svg"
image: "assets/images/monitor.svg"
image: "assets/images/webcam.svg"
image: "assets/images/usb hub.svg"
image: "assets/images/speaker.svg"
image: "assets/images/joystick.svg"
image: "assets/images/adapter.svg"
// ---------- INIT ----------
updateCartCount();
