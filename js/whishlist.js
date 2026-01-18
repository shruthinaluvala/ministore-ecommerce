let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(product) {
  if (!wishlist.includes(product)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Added to wishlist");
  }
}
