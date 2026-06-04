const CART_STORAGE_KEY = "fram-cart";

// simple cart class to keep items in localStorage
class Cart {
  constructor() {
    this.items = this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  save() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    this.updateBadge();
  }

  add(product) {
    const existing = this.items.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        unit: product.unit,
        price: product.price,
        priceLabel: product.priceLabel,
        quantity: 1,
      });
    }

    this.save();
  }

  remove(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  updateBadge() {
    const badges = document.querySelectorAll("[data-cart-count]");
    const cartLinks = document.querySelectorAll(".cart-link");
    const count = this.getTotalItems();

    badges.forEach((badge) => {
      badge.textContent = count;
    });

    cartLinks.forEach((link) => {
      link.setAttribute("aria-label", `View basket, ${count} items`);
    });
  }
}

const cart = new Cart();

// build one product card for the grid
function renderProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.dataset.productId = product.id;

  article.innerHTML = `
    <div class="product-card__media">
      <img
        class="product-card__image"
        src="${product.image}"
        alt="${product.name}"
        width="400"
        height="400"
        loading="lazy"
      />
      <button type="button" class="add-to-basket" data-add-to-cart="${product.id}">
        Add to basket
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" transform="rotate(-90 12 12)"/>
        </svg>
      </button>
    </div>
    <div class="product-card__info">
      <div class="product-card__meta">
        <h3 class="product-card__name">${product.name}</h3>
        <span class="product-card__price">${product.priceLabel}</span>
      </div>
      <p class="product-card__unit">${product.unit}</p>
    </div>
  `;

  const addButton = article.querySelector("[data-add-to-cart]");
  addButton.addEventListener("click", () => handleAddToCart(product, addButton));

  return article;
}

function handleAddToCart(product, button) {
  cart.add(product);

  // quick feedback when something is added
  const originalText = button.innerHTML;
  button.textContent = "Added!";
  button.disabled = true;

  setTimeout(() => {
    button.innerHTML = originalText;
    button.disabled = false;
  }, 1200);
}

// show checkout page content
function renderCheckout() {
  const container = document.getElementById("checkout-content");
  if (!container) return;

  if (cart.items.length === 0) {
    container.innerHTML = `
      <div class="checkout-empty">
        <p>Your basket is empty.</p>
        <p>Browse our seasonal selection and add produce to get started.</p>
      </div>
      <div class="checkout-actions">
        <a href="products.html" class="btn">Browse our selection</a>
        <a href="index.html" class="btn" style="background: transparent; color: var(--color-text); border: 1px solid var(--color-text);">Back to home</a>
      </div>
    `;
    return;
  }

  const itemsHtml = cart.items
    .map(
      (item) => `
    <li class="checkout-item">
      <div class="checkout-item__info">
        <h2>${item.name}</h2>
        <p>${item.unit} · ${item.quantity} in basket · ${item.priceLabel}</p>
      </div>
      <div>
        <p><strong>${item.price * item.quantity} kr</strong></p>
        <button type="button" class="remove-item" data-remove-id="${item.id}">Remove</button>
      </div>
    </li>
  `
    )
    .join("");

  container.innerHTML = `
    <ul class="checkout-list" id="checkout-list">${itemsHtml}</ul>
    <p class="checkout-total">Total: ${cart.getTotalPrice()} kr</p>
    <div class="checkout-actions">
      <button type="button" class="btn" id="place-order">Place order</button>
      <button type="button" class="btn" id="clear-cart" style="background: transparent; color: var(--color-text); border: 1px solid var(--color-text);">Clear basket</button>
      <a href="products.html" class="btn">Continue shopping</a>
    </div>
    <p class="form-success" id="order-success" role="status" hidden></p>
  `;

  container.querySelectorAll("[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.remove(btn.dataset.removeId);
      renderCheckout();
    });
  });

  const clearBtn = document.getElementById("clear-cart");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.clear();
      renderCheckout();
    });
  }

  const placeOrderBtn = document.getElementById("place-order");
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", () => {
      cart.clear();
      container.innerHTML = `
        <div class="checkout-empty">
          <p>Thank you! Your order has been placed.</p>
          <p>We will deliver fresh produce from our partner farms soon.</p>
        </div>
        <div class="checkout-actions">
          <a href="index.html" class="btn">Back to home</a>
          <a href="products.html" class="btn">Shop more produce</a>
        </div>
      `;
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cart.updateBadge();
});
