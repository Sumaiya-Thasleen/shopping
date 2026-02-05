
function toggleLogin() {
  document.getElementById("loginDropdown").classList.toggle("show");
}

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

// Close dropdown on outside click
window.addEventListener("click", function (e) {
  const login = document.querySelector(".login");
  const dropdown = document.getElementById("loginDropdown");

  if (login && dropdown && !login.contains(e.target)) {
    dropdown.classList.remove("show");
  }
});
////
function updateTotal() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;
  cart.forEach(item => {
    total += Number(item.price) * Number(item.quantity);
  });

  const totalEl = document.getElementById("totalAmount");
  totalEl.textContent = "₹" + total;
}
