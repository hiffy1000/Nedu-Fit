// ---------- Tailwind theme (if using CDN config injection) ----------
tailwind.config = {
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37",
        orange: "#FF8C00",
        dark: "#000000",
      },
    },
  },
};

// ---------- Helpers ----------
const fmtNGN = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function safeImageAttrs(
  imgEl,
  fallback = "https://via.placeholder.com/600x800?text=No+image"
) {
  imgEl.onerror = null;
  imgEl.addEventListener("error", () => {
    imgEl.src = fallback;
  });
}

// ---------- Product data (kept exactly as provided) ----------
const products = [
  {
    id: 1,
    title: "The Premium Senator Agbada",
    price: 300000,
    description:
      "Handcrafted premium senator agbada made with the finest fabrics. Perfect for weddings, ceremonies, and special occasions.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1737391669_3549821066655973827_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1737391669_3549821066655973827_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1737391669_3549821066655973827_30014923707.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1737391669_3549821066630678671_30014923707.jpg",
    ],
  },
  {
    id: 2,
    title: "The “Golden Orbit” Agbada",
    price: 500000,
    description:
      "Elegant classic senator agbada with intricate embroidery. Designed for comfort and style.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739808375_3570093869019302003_30014923707.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739808375_3570093869019430744_30014923707.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739808375_3570093868817950122_30014923707-937x1019.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739808375_3570093869019430744_30014923707.jpg",
    ],
  },
  {
    id: 3,
    title: "The “Regalia” Agbada Dress.",
    price: 500000,
    description:
      "Contemporary regalia design blending traditional and modern aesthetics. Lightweight and comfortable.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/04/akinfaminu_1744882645_3612659930516317643_524960053-937x1170.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/04/akinfaminu_1744882645_3612659930516262316_524960053.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/04/akinfaminu_1744882645_3612659930507932138_524960053-937x1170.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/04/akinfaminu_1744882645_3612659930541424156_524960053.jpg",
    ],
  },
  {
    id: 4,
    title: "The “Regal Shrom” Agbada",
    price: 800000,
    description:
      "A walnut-brown Aso Oke Agbada with shades of brown and gold beaded detailing, paired with a Dashiki and Sokoto.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739807999_3570090712495111628_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739807999_3570090712495111628_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739807999_3570090712637717592_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/02/dejiandkola_africa_1739807999_3570090712436493118_30014923707.jpg",
    ],
  },
  {
    id: 5,
    title: "The HEA 8 Suit",
    price: 500000,
    description:
      "THE HEA 8 is a tuxedo suit in deep charcoal black. The knitted fabric is framed by a silk-taped shawl lapel, while polished metal buttons add a refined touch. Paired with a double-breasted waistcoat and tailored trousers, this ensemble is perfect for weddings, galas, and special occasions.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/08/dejiandkola_1754667342_3694739918568122284_4138217776-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/08/dejiandkola_1754667342_3694739918568092542_4138217776.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/08/dejiandkola_1754667342_3694739918576647810_4138217776.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/08/dejiandkola_1754667342_3694739918568177649_4138217776.jpg",
    ],
  },
  {
    id: 6,
    title: "African senator kaftan native.",
    price: 80000,
    description:
      "A white, curved & square-shaped pocket with floral embroidery details, 3/4 sleeve African senator Kaftan native.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329278644_3606470156341586_7147067976309846936_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329278644_3606470156341586_7147067976309846936_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/330348301_711197187079968_2234649546337258624_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329764945_1242105053377136_5990679759676511943_n.jpg",
    ],
  },
  {
    id: 7,
    title: "square and anchor embroidery kaftan",
    price: 100000,
    description:
      "An eggplant purple, front flap with black Swarovski button, square and anchor embroidery detailing kaftan and Sokoto",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2022/11/313076098_515776863781173_3806704302318932587_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2022/11/313076098_515776863781173_3806704302318932587_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2022/11/313212934_1298336064273431_5453946609268086493_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2025/08/dejiandkola_1754667342_3694739918568177649_4138217776.jpg",
    ],
  },
  {
    id: 8,
    title: "A Light brown, dripping overcoat mixed kimono, Damask.",
    price: 300000,
    description:
      "Damask 3/4 sleeve kaftan and Sokoto with a light brown, dripping overcoat mixed kimono. Features a curved pocket with floral embroidery details.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715162_3334430917357974265_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715162_3334430917357974265_30014923707.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715162_3334430917357992849_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715162_3334430917357974265_30014923707.jpg",
    ],
  },
  {
    id: 9,
    title: "Burgundy Senator Kaftan",
    price: 100000,
    description:
      "senator kaftan with a zip line and arewa embroidery, shirt sleeve design. Perfect for formal occasions.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/02/421883217_18018771941003708_5108309620627920959_n-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/02/421915398_18018771959003708_5049255788797495491_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/02/420127740_18018771950003708_3845894696727206137_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/02/421883217_18018771941003708_5108309620627920959_n.jpg",
    ],
  },
  {
    id: 10,
    title: "Jointed Stripe Kimono",
    price: 200000,
    description:
      "A Jointed Stripe, mixed brown & orange layered back close kimono with embroidery details, Damask 3/4 sleeve kaftan & Sokoto",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715318_3334432223027964123_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715318_3334432223036439283_30014923707-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715318_3334432223036298891_30014923707.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/04/dejiandkola_africa_1711715318_3334432223027972139_30014923707.jpg",
    ],
  },
  {
    id: 11,
    title: "Charcoal Black Senator Kaftan",
    price: 100000,
    description:
      "A charcoal black, thrown javelin embroidery detail, 3/4 sleeve African senator kaftan native.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329864394_1212800086331786_5327087503899287162_n-937x1170.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329812259_713011327150685_8240345564696598612_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329834581_722090792906160_7022076540404518976_n.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2023/02/329773207_725079002479240_8435640479063266000_n.jpg",
    ],
  },
  {
    id: 12,
    title: "The “Mega” Suit.",
    price: 500000,
    description:
      "Luxurious gold embroidered agbada for the most special occasions. Hand-stitched detailing.",
    images: [
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/05/dejiandkola_1714589966_3358546521635633555_4138217776-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/05/dejiandkola_1714589966_3358546521652425855_4138217776-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/05/dejiandkola_1714589966_3358546521643845923_4138217776-937x1171.jpg",
      "https://wp-media-dejiandkola.s3.eu-west-2.amazonaws.com/2024/05/dejiandkola_1714589966_3358546521870487070_4138217776-565x706.jpg",
    ],
  },
];

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// ---------- DOM ----------
const productGrid = qs("#product-grid");
const productDetailsSection = qs("#product-details");
const cartSection = qs("#cart");
const checkoutSection = qs("#checkout");
const cartItemsContainer = qs("#cart-items");
const checkoutItemsContainer = qs("#checkout-items");
const cartCount = qs("#cart-count");
const mobileMenuButton = qs("#mobile-menu-button");
const mobileMenu = qs("#mobile-menu");

// Product details DOM (some elements expected in your HTML)
const mainImageEl = qs("#main-product-image");
const productTitleEl = qs("#product-title");
const productPriceEl = qs("#product-price");
const productDescEl = qs("#product-description");
const thumbnailsWrap = qs("#product-thumbnails"); // create this container in your HTML
const addToCartDetailsBtn = qs("#add-to-cart-details");
const quantityInput = qs("#product-quantity"); // input in details
const relatedProductsContainer = qs("#related-products");

// ---------- Utils for cart storage ----------
function saveCartToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function loadCartFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart") || "[]");
}

// ---------- Rendering products ----------
function renderProducts(list = products) {
  if (!productGrid) return;
  productGrid.innerHTML = "";

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className =
      "product-card bg-white rounded-lg shadow-md overflow-hidden";

    card.innerHTML = `
      <div class="overflow-hidden">
        <img src="${product.images[0]}" 
             alt="${product.title}" 
             class="product-image w-full h-64 object-cover"
             loading="lazy">
      </div>
      <div class="p-4">
        <h3 class="font-bold text-lg mb-2">${product.title}</h3>
        <p class="text-gold font-bold text-xl mb-4">${fmtNGN.format(
          product.price
        )}</p>
        <div class="flex justify-between">
          <button class="view-details bg-gray-200 text-black font-bold py-2 px-4 rounded hover:bg-gray-300" data-id="${
            product.id
          }">
            View Details
          </button>
          <button class="add-to-cart bg-gold text-black font-bold py-2 px-4 rounded btn-gold" data-id="${
            product.id
          }">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    // ensure image fallback
    const img = card.querySelector("img");
    safeImageAttrs(img);

    productGrid.appendChild(card);
  });
}

// ---------- Show product details with thumbnails ----------
function showProductDetails(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // set details text
  if (productTitleEl) productTitleEl.textContent = product.title;
  if (productPriceEl) productPriceEl.textContent = fmtNGN.format(product.price);
  if (productDescEl) productDescEl.textContent = product.description;

  // main image
if (mainImageEl && product.images && product.images.length > 0) {
  mainImageEl.src = product.images[0] || "https://via.placeholder.com/600x800?text=No+image";
  mainImageEl.alt = product.title || "Product image";
  safeImageAttrs(mainImageEl);
}

(product.images || []).forEach((imgUrl, index) => {
  const t = document.createElement("img");
  t.src = imgUrl || "https://via.placeholder.com/100x100?text=No+image";
  t.alt = `${product.title || "Product"} - ${index + 1}`;
  t.dataset.index = String(index);
  t.className =
    "thumbnail w-16 h-16 object-cover rounded cursor-pointer mr-2 border";
  safeImageAttrs(t);

  // 👇 This is the missing part
  t.addEventListener("click", () => {
    if (mainImageEl) {
      mainImageEl.src = imgUrl;
      mainImageEl.alt = product.title || "Product image";
    }

    // remove highlight from all thumbnails
    thumbnailsWrap
      .querySelectorAll(".thumbnail")
      .forEach((x) => x.classList.remove("ring-2", "ring-gold"));

    // add highlight to clicked one
    t.classList.add("ring-2", "ring-gold");
  });

  thumbnailsWrap.appendChild(t);
});
  // highlight first thumbnail by default
  // Add-to-cart button in details
  if (addToCartDetailsBtn) {
    addToCartDetailsBtn.dataset.id = String(product.id);
    addToCartDetailsBtn.onclick = () => {
      const qty = parseInt(quantityInput?.value) || 1;
      addToCart(product.id, qty);
    };
  }

  // related products
  if (relatedProductsContainer) {
    relatedProductsContainer.innerHTML = "";
    products
      .filter((p) => p.id !== product.id)
      .slice(0, 4)
      .forEach((rp) => {
        const rc = document.createElement("div");
        rc.className =
          "product-card bg-white rounded-lg shadow-md overflow-hidden";
        rc.innerHTML = `
          <div class="overflow-hidden">
            <img src="${rp.images[0]}" alt="${
          rp.title
        }" class="product-image w-full h-64 object-cover" loading="lazy">
          </div>
          <div class="p-4">
            <h3 class="font-bold text-lg mb-2">${rp.title}</h3>
            <p class="text-gold font-bold text-xl mb-4">${fmtNGN.format(
              rp.price
            )}</p>
            <div class="flex justify-between">
              <button class="view-details bg-gray-200 text-black font-bold py-2 px-4 rounded hover:bg-gray-300" data-id="${
                rp.id
              }">View Details</button>
              <button class="add-to-cart bg-gold text-black font-bold py-2 px-4 rounded btn-gold" data-id="${
                rp.id
              }">Add to Cart</button>
            </div>
          </div>
        `;
        safeImageAttrs(rc.querySelector("img"));
        relatedProductsContainer.appendChild(rc);
      });
  }

  // show/hide sections
  qs("#products")?.classList.add("hidden");
  productDetailsSection?.classList.remove("hidden");
  cartSection?.classList.add("hidden");
  checkoutSection?.classList.add("hidden");
}

// ---------- Cart operations (single clean set) ----------
function addToCart(productId, quantity = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) existing.quantity += quantity;
  else
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      quantity,
    });

  saveCartToStorage();
  updateCartCount();
  renderCart();
  alert(`${product.title} has been added to your cart!`);
}

function updateCartItemQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCartToStorage();
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCartToStorage();
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  const count = cart.reduce((t, i) => t + i.quantity, 0);
  if (cartCount) cartCount.textContent = String(count);
}

// ---------- Render cart table ----------
function renderCart() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <tr>
        <td colspan="5" class="py-8 text-center text-gray-500">
          Your cart is empty. <a href="#products" class="text-gold hover:underline">Continue shopping</a>
        </td>
      </tr>
    `;
    qs("#cart-subtotal") &&
      (qs("#cart-subtotal").textContent = fmtNGN.format(0));
    qs("#cart-shipping") &&
      (qs("#cart-shipping").textContent = fmtNGN.format(0));
    qs("#cart-total") && (qs("#cart-total").textContent = fmtNGN.format(0));
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("tr");
    row.className = "border-b border-gray-200";
    row.innerHTML = `
      <td class="py-4">
        <div class="flex items-center">
          <img src="${item.image}" alt="${
      item.title
    }" class="w-16 h-16 object-cover rounded mr-4" loading="lazy">
          <span>${item.title}</span>
        </div>
      </td>
      <td class="py-4">${fmtNGN.format(item.price)}</td>
      <td class="py-4">
        <div class="flex items-center">
          <button class="quantity-btn decrease-quantity border border-gray-300 px-2 py-1 rounded-l" data-id="${
            item.id
          }">-</button>
          <span class="quantity border-t border-b border-gray-300 px-3 py-1">${
            item.quantity
          }</span>
          <button class="quantity-btn increase-quantity border border-gray-300 px-2 py-1 rounded-r" data-id="${
            item.id
          }">+</button>
        </div>
      </td>
      <td class="py-4">${fmtNGN.format(item.price * item.quantity)}</td>
      <td class="py-4">
        <button class="remove-btn bg-red-100 text-red-700 px-3 py-1 rounded remove-item" data-id="${
          item.id
        }">Remove</button>
      </td>
    `;
    safeImageAttrs(row.querySelector("img"));
    cartItemsContainer.appendChild(row);
  });

  const subtotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
  const shippingThreshold = 1000000;
  const shipping = subtotal > shippingThreshold ? 0 : 5000;
  const total = subtotal + shipping;

  qs("#cart-subtotal") &&
    (qs("#cart-subtotal").textContent = fmtNGN.format(subtotal));
  qs("#cart-shipping") &&
    (qs("#cart-shipping").textContent = fmtNGN.format(shipping));
  qs("#cart-total") && (qs("#cart-total").textContent = fmtNGN.format(total));
}

// ---------- Render checkout and Paystack integration ----------
/**
 * Paystack public key - replace with your actual public key
 * Example: pk_live_xxx... for live or pk_test_xxx for test
 */
const PAYSTACK_PUBLIC_KEY = "pk_live_47d1c66e4e1219f9d7ae6864928a4c7a234f4025";

function loadPaystackScriptIfNeeded(cb) {
  if (window.PaystackPop) {
    cb();
    return;
  }
  const existing = document.querySelector(
    'script[src="https://js.paystack.co/v1/inline.js"]'
  );
  if (existing) {
    existing.addEventListener("load", cb);
    existing.addEventListener("error", () =>
      console.error("Failed to load Paystack script")
    );
    return;
  }
  const s = document.createElement("script");
  s.src = "https://js.paystack.co/v1/inline.js";
  s.async = true;
  s.onload = cb;
  s.onerror = () => console.error("Failed to load Paystack script");
  document.head.appendChild(s);
}

function payWithPaystack(amountNGN, customerEmail, metadata = {}) {
  loadPaystackScriptIfNeeded(() => {
    if (!window.PaystackPop) {
      alert("Payment service not available. Please try again later.");
      return;
    }
    const handler = PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email:
        customerEmail ||
        prompt("Enter your email for payment receipt:", "") ||
        "customer@example.com",
      amount: Math.round(amountNGN * 100), // kobo
      currency: "NGN",
      ref:
        "ORD-" +
        Date.now() +
        "-" +
        Math.random().toString(36).slice(2, 8).toUpperCase(),
      metadata: {
        custom_fields: [
          {
            display_name: "Cart",
            variable_name: "cart_data",
            value: JSON.stringify(metadata.cart || []),
          },
        ],
      },
      callback: function (response) {
        // Successful payment
        alert("Payment successful! Reference: " + response.reference);
        // clear cart and update UI
        cart = [];
        saveCartToStorage();
        updateCartCount();
        renderCart();
        renderCheckout();
        // you can redirect to a thank-you page here if you wish
        // window.location.href = "/thank-you.html?ref=" + response.reference;
      },
      onClose: function () {
        // user closed the popup
        // optional: inform user
        // console.log("Payment popup closed");
      },
    });
    handler.openIframe();
  });
}

function removeExistingPayButton() {
  const old = qs("#pay-now-btn-wrap");
  if (old) old.remove();
}

function renderCheckout() {
  if (!checkoutItemsContainer) return;
  checkoutItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    checkoutItemsContainer.innerHTML = `<div class="text-center text-gray-500 py-4">Your cart is empty.</div>`;
    qs("#checkout-subtotal") &&
      (qs("#checkout-subtotal").textContent = fmtNGN.format(0));
    qs("#checkout-shipping") &&
      (qs("#checkout-shipping").textContent = fmtNGN.format(0));
    qs("#checkout-total") &&
      (qs("#checkout-total").textContent = fmtNGN.format(0));
    removeExistingPayButton();
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className =
      "flex justify-between items-center py-4 border-b border-gray-200";
    row.innerHTML = `
      <div class="flex items-center">
        <img src="${item.image}" alt="${
      item.title
    }" class="w-12 h-12 object-cover rounded mr-4" loading="lazy">
        <div>
          <h4 class="font-medium">${item.title}</h4>
          <p class="text-sm text-gray-500">Qty: ${item.quantity}</p>
        </div>
      </div>
      <span>${fmtNGN.format(item.price * item.quantity)}</span>
    `;
    safeImageAttrs(row.querySelector("img"));
    checkoutItemsContainer.appendChild(row);
  });

  const subtotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping = subtotal > 1000000 ? 0 : 5000;
  const total = subtotal + shipping;

  qs("#checkout-subtotal") &&
    (qs("#checkout-subtotal").textContent = fmtNGN.format(subtotal));
  qs("#checkout-shipping") &&
    (qs("#checkout-shipping").textContent = fmtNGN.format(shipping));
  qs("#checkout-total") &&
    (qs("#checkout-total").textContent = fmtNGN.format(total));

  // create Pay Now UI (ensure only one)
  removeExistingPayButton();
  const btnWrap = document.createElement("div");
  btnWrap.id = "pay-now-btn-wrap";
  btnWrap.className = "mt-6 flex justify-end";
  btnWrap.innerHTML = `
    <input type="email" id="customer-email" placeholder="Enter your email" />
  <button id="pay-now-btn" class="bg-gold text-black font-bold py-2 px-6 rounded shadow">
      Pay Now
    </button>
  `;
  checkoutSection?.appendChild(btnWrap);

qs("#pay-now-btn").addEventListener("click", () => {
  let email = qs("#customer-email").value.trim();
  if (!email || !email.includes("@")) {
    alert("Please enter a valid email");
    return;
  }
  payWithPaystack(total, email, { cart });
});

}

// ---------- Global event delegation ----------
document.addEventListener("click", (e) => {
  const t = e.target;

  // view details
  if (t.closest(".view-details")) {
    const id = parseInt(t.closest(".view-details").dataset.id, 10);
    showProductDetails(id);
    return;
  }

  // add to cart buttons
  if (t.closest(".add-to-cart")) {
    const id = parseInt(t.closest(".add-to-cart").dataset.id, 10);
    addToCart(id, 1);
    return;
  }

  // increase / decrease quantity in cart
  if (t.classList.contains("decrease-quantity")) {
    const id = parseInt(t.dataset.id, 10);
    updateCartItemQuantity(id, -1);
    return;
  }
  if (t.classList.contains("increase-quantity")) {
    const id = parseInt(t.dataset.id, 10);
    updateCartItemQuantity(id, +1);
    return;
  }

  // remove item
  if (t.classList.contains("remove-item")) {
    const id = parseInt(t.dataset.id, 10);
    removeFromCart(id);
    return;
  }

  // navigation buttons (if present)
  if (t.id === "back-to-products") {
    showProductsPage();
    return;
  }
  if (t.id === "back-to-cart") {
    showCartPage();
    return;
  }
  if (t.id === "proceed-checkout") {
    showCheckoutPage();
    return;
  }
});

// Mobile menu toggle
mobileMenuButton?.addEventListener("click", () => {
  mobileMenu?.classList.toggle("hidden");
});

// Hash routing
window.addEventListener("hashchange", () => {
  if (location.hash === "#products") showProductsPage();
  else if (location.hash === "#cart") showCartPage();
  else if (location.hash === "#checkout") showCheckoutPage();
});

// ---------- Navigation helpers ----------
function showSection(which) {
  const show = (el, visible) => {
    if (!el) return;
    el.classList.toggle("hidden", !visible);
  };
  show(qs("#products"), which === "products");
  show(productDetailsSection, which === "details");
  show(cartSection, which === "cart");
  show(checkoutSection, which === "checkout");
  if (which === "cart") renderCart();
  if (which === "checkout") renderCheckout();
}
function showProductsPage() {
  showSection("products");
}
function showCartPage() {
  showSection("cart");
}
function showCheckoutPage() {
  showSection("checkout");
}

// ---------- Init ----------
function init() {
  loadCartFromStorage();
  renderProducts();
  updateCartCount();
  renderCart();
  renderCheckout();

  if (location.hash === "#cart") showCartPage();
  else if (location.hash === "#checkout") showCheckoutPage();
  else showProductsPage();
}

document.addEventListener("DOMContentLoaded", init);
