function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const image = document.getElementById("image").value;

  if (!name || !price || !image) {
    alert("All fields required");
    return;
  }

  const products = getProducts();

  products.push({
    id: Date.now(),
    name,
    price: Number(price),
    category,
    image
  });

  saveProducts(products);

  document.getElementById("msg").innerText = "Product added successfully!";
}
