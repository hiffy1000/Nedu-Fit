// ----------------------
// Currency Formatter (₦)
// ----------------------
const fmtNGN = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});

// ----------------------
// DOM Elements
// ----------------------
const cartSidebar = document.getElementById("cart-sidebar");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const emptyCartMessage = document.getElementById("empty-cart-message");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEls = document.querySelectorAll(".cart-count"); // cart counters
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

// ----------------------
// Cart State
// ----------------------
let cart = [];
const SHIPPING_FEE = 5000;

// ----------------------
// Sidebar Functions
// ----------------------
function openCartSidebar() {
  cartSidebar.classList.remove("translate-x-full");
}

function closeCartSidebar() {
  cartSidebar.classList.add("translate-x-full");
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", closeCartSidebar);
}

// ----------------------
// Cart Count
// ----------------------
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEls.forEach((el) => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? "inline-block" : "none";
  });
}

// ----------------------
// Persistence
// ----------------------
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem("cart");
  if (saved) cart = JSON.parse(saved);
}

// ----------------------
// Cart Rendering
// ----------------------
function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    emptyCartMessage.style.display = "block";
    updateCartTotals();
    updateCartCount();
    saveCart();
    return;
  } else {
    emptyCartMessage.style.display = "none";
  }

  cart.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("flex", "items-center", "justify-between", "mb-4");

    cartItem.innerHTML = `
      <div class="flex items-center space-x-4">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
        <div>
          <p class="font-semibold">${item.name}</p>
          <p class="text-sm text-gray-500">${fmtNGN.format(item.price)}</p>
        </div>
      </div>
      <div class="flex items-center space-x-2">
        <button class="px-2 py-1 bg-gray-200 rounded decrease-qty">-</button>
        <span class="font-semibold">${item.quantity}</span>
        <button class="px-2 py-1 bg-gray-200 rounded increase-qty">+</button>
        <button class="text-red-500 remove-item">✕</button>
      </div>
    `;

    // Decrease quantity
    cartItem.querySelector(".decrease-qty").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart.splice(index, 1);
      }
      renderCart();
    });

    // Increase quantity
    cartItem.querySelector(".increase-qty").addEventListener("click", () => {
      item.quantity++;
      renderCart();
    });

    // Remove item
    cartItem.querySelector(".remove-item").addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });

    cartItemsContainer.appendChild(cartItem);
  });

  updateCartTotals();
  updateCartCount();
  saveCart();
}

// ----------------------
// Totals Calculation
// ----------------------
function updateCartTotals() {
  let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let total = subtotal > 0 ? subtotal + SHIPPING_FEE : 0;

  cartSubtotalEl.textContent = fmtNGN.format(subtotal);
  cartTotalEl.textContent = fmtNGN.format(total);
}

// ----------------------
// Add to Cart Logic
// ----------------------
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name");
    const price = parseFloat(button.getAttribute("data-price"));
    const image = button.getAttribute("data-image");

    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        image: image,
        quantity: 1,
      });
    }

    renderCart();
    openCartSidebar();
  });
});

// ----------------------
// Cart Trigger (top icon)
// ----------------------
document.querySelectorAll(".cart-trigger").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openCartSidebar();
  });
});

// ----------------------
// Mobile Menu Toggle
// ----------------------
if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("open"); 
    mobileMenu.classList.toggle("hidden"); 
  });
}


// ----------------------
// Initial Render
// ----------------------
loadCart();
renderCart();
