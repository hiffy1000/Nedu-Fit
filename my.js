// ====================
// Helpers
// ====================
const fmtNGN = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

// Load cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ====================
// Add to Cart
// ====================
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    const id = e.target.dataset.id;
    const name = e.target.dataset.name;
    const price = parseInt(e.target.dataset.price);
    const image = e.target.dataset.image || "https://via.placeholder.com/100";

    let cart = getCart();

    // check if item already exists
    let existing = cart.find(item => item.id == id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id, name, price, image, quantity: 1 });
    }

    saveCart(cart);
    renderCart();
  }
});

// ====================
// Remove from Cart
// ====================
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-item")) {
    let id = e.target.dataset.id;
    let cart = getCart();

    // remove item by filtering
    cart = cart.filter(item => item.id != id);

    saveCart(cart);
    renderCart();
  }
});

// ====================
// Render Cart
// ====================
function renderCart() {
  let cart = getCart();
  let cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return; // don’t break if the page doesn’t have a cart section

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="text-gray-500">Your cart is empty.</p>`;
    return;
  }

  cart.forEach(item => {
    cartContainer.innerHTML += `
      <div class="cart-item flex items-center gap-4 border-b py-2">
        <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded">
        <div class="flex-1">
          <p class="font-semibold">${item.name}</p>
          <p class="text-sm text-gray-600">${fmtNGN.format(item.price)} x ${item.quantity}</p>
        </div>
        <button class="remove-item bg-red-500 text-white px-3 py-1 rounded" data-id="${item.id}">
          Remove
        </button>
      </div>
    `;
  });
}

// ====================
// Run on Page Load
// ====================
document.addEventListener("DOMContentLoaded", renderCart);
