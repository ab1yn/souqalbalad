// ========================================
// سوق البلد - Shopping Cart Management
// ========================================

// Cart state
let cart = JSON.parse(localStorage.getItem('souqAlBaladCart')) || [];

// Get cart
function getCart() {
  return cart;
}

// Get cart count
function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total
function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Add to cart
function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  updateCartUI();
  showCartNotification(`تمت إضافة ${product.name} إلى السلة`);
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

// Update quantity
function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart();
      updateCartUI();
    }
  }
}

// Clear cart
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('souqAlBaladCart', JSON.stringify(cart));
}

// Update cart UI
function updateCartUI() {
  updateCartBadge();
  renderCartItems();
  updateCartTotal();
}

// Update cart badge
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const count = getCartCount();

  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'block' : 'none';
  }
}

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.querySelector('.cart-footer');

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'block';
    if (cartFooter) cartFooter.style.display = 'none';
    cartItemsContainer.innerHTML = '';
    return;
  }

  if (cartEmpty) cartEmpty.style.display = 'none';
  if (cartFooter) cartFooter.style.display = 'block';

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toFixed(2)} دينار</div>
        <div class="cart-item-quantity">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="حذف">
        🗑️
      </button>
    </div>
  `).join('');
}

// Update cart total
function updateCartTotal() {
  const totalElement = document.getElementById('cartTotal');
  if (totalElement) {
    totalElement.textContent = `${getCartTotal().toFixed(2)} دينار`;
  }
}

// Toggle cart sidebar
function toggleCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (cartSidebar) {
    cartSidebar.classList.toggle('active');

    // Add backdrop
    if (cartSidebar.classList.contains('active')) {
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      backdrop.id = 'cartBackdrop';
      backdrop.onclick = closeCart;
      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';
    } else {
      closeCart();
    }
  }
}

// Close cart
function closeCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  const backdrop = document.getElementById('cartBackdrop');

  if (cartSidebar) {
    cartSidebar.classList.remove('active');
  }

  if (backdrop) {
    backdrop.remove();
  }

  document.body.style.overflow = '';
}

// Show cart notification
function showCartNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, var(--color-olive-green), var(--color-sage));
    color: white;
    padding: 1rem 1.5rem;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
    font-weight: 600;
  `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Proceed to checkout
function proceedToCheckout() {
  if (cart.length === 0) {
    alert('السلة فارغة! الرجاء إضافة منتجات أولاً');
    return;
  }

  closeCart();
  openCheckoutModal();
}

// Initialize cart on page load
function initCart() {
  updateCartUI();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getCart,
    getCartCount,
    getCartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };
}
