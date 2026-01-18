const ordersList = document.getElementById("ordersList");
const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {
  ordersList.innerHTML = `
    <div class="empty-orders">
      <i class="fa-solid fa-box-open"></i>
      <h3>No orders yet</h3>
      <p>You haven’t placed any orders.</p>
      <a href="index.html" class="btn">Start Shopping</a>
    </div>
  `;
} else {
  orders.forEach((order, index) => {
    ordersList.innerHTML += `
      <div class="order-card">
        <h4>Order #${index + 1}</h4>
        <p><strong>Date:</strong> ${order.date}</p>
        <p><strong>Total Items:</strong> ${order.items}</p>
        <p><strong>Total Amount:</strong> ₹${order.total}</p>
        <span class="order-status">Delivered</span>
      </div>
    `;
  });
}
