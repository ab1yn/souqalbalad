// ========================================
// سوق البلد - Main Application Logic
// ========================================

// Mobile menu toggle
function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const menuToggle = document.querySelector('.mobile-menu-toggle');

  if (navMenu) {
    navMenu.classList.toggle('active');

    // Update icon
    if (menuToggle) {
      menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    }
  }
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const navbarHeight = 70;
    const targetPosition = section.offsetTop - navbarHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });

    // Close mobile menu if open
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList.contains('active')) {
      toggleMobileMenu();
    }

    // Update active nav link
    updateActiveNavLink(sectionId);
  }
}

// Update active navigation link
function updateActiveNavLink(sectionId) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === sectionId) {
      link.classList.add('active');
    }
  });
}

// Open product detail modal
function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const modal = document.getElementById('productModal');
  const modalBody = document.getElementById('productModalBody');

  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
      <div>
        <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: var(--radius-lg); margin-bottom: 1rem;">
        <div style="background: var(--color-cream); padding: 1.5rem; border-radius: var(--radius-md);">
          <h4 style="color: var(--color-petra-rose); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            👤 عن الصانع
          </h4>
          <div style="display: flex; gap: 1rem; align-items: start; margin-bottom: 1rem;">
            <img src="${product.maker.image}" alt="${product.maker.name}" 
                 style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--color-petra-rose);">
            <div>
              <h5 style="margin-bottom: 0.25rem; color: var(--color-deep-earth);">${product.maker.name}</h5>
              <p style="color: var(--color-dark-gray); margin: 0; font-size: 0.9rem;">📍 ${product.maker.region}</p>
            </div>
          </div>
          <p style="line-height: 1.8; color: var(--color-deep-earth);">${product.maker.story}</p>
        </div>
      </div>
      
      <div>
        <div style="background: var(--color-petra-rose); color: white; display: inline-block; padding: 0.5rem 1rem; border-radius: var(--radius-full); font-size: 0.85rem; font-weight: 600; margin-bottom: 1rem;">
          ${product.categoryAr}
        </div>
        <h2 style="font-size: 2rem; margin-bottom: 1rem; color: var(--color-deep-earth);">${product.name}</h2>
        <p style="font-size: 1.125rem; color: var(--color-dark-gray); margin-bottom: 1.5rem; line-height: 1.8;">${product.description}</p>
        
        <div style="background: linear-gradient(135deg, var(--color-olive-green), var(--color-sage)); color: white; padding: 1rem 1.5rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
          <div style="font-size: 0.9rem; opacity: 0.9; margin-bottom: 0.25rem;">السعر</div>
          <div style="font-size: 2.5rem; font-weight: 800;">${product.price.toFixed(2)} <span style="font-size: 1.25rem;">دينار</span></div>
        </div>
        
        <div style="background: var(--color-off-white); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; border-right: 4px solid var(--color-desert-sand);">
          <h4 style="color: var(--color-desert-sand); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            🍳 طريقة التحضير
          </h4>
          <p style="line-height: 1.8; color: var(--color-deep-earth);">${product.preparation}</p>
        </div>
        
        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
          <div style="flex: 1; text-align: center; background: var(--color-cream); padding: 1rem; border-radius: var(--radius-md);">
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">✓</div>
            <div style="font-size: 0.85rem; color: var(--color-dark-gray);">منتج بلدي أصيل</div>
          </div>
          <div style="flex: 1; text-align: center; background: var(--color-cream); padding: 1rem; border-radius: var(--radius-md);">
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🚚</div>
            <div style="font-size: 0.85rem; color: var(--color-dark-gray);">توصيل سريع</div>
          </div>
          <div style="flex: 1; text-align: center; background: var(--color-cream); padding: 1rem; border-radius: var(--radius-md);">
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">📦</div>
            <div style="font-size: 0.85rem; color: var(--color-dark-gray);">متوفر: ${product.stock}</div>
          </div>
        </div>
        
        <div style="display: flex; gap: 1rem;">
          <button class="btn btn-primary btn-lg" style="flex: 2;" onclick="addToCart(${product.id}); closeProductModal();">
            🛒 أضف إلى السلة
          </button>
          <button class="btn btn-outline" style="flex: 1;" onclick="closeProductModal();">
            إغلاق
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close product modal
function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Open checkout modal
function openCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  const modalBody = document.getElementById('checkoutModalBody');

  if (!modal || !modalBody) return;

  const cartItems = getCart();
  const total = getCartTotal();

  modalBody.innerHTML = `
    <div style="max-width: 600px; margin: 0 auto;">
      <h2 style="text-align: center; margin-bottom: 2rem; color: var(--color-deep-earth);">إتمام الطلب</h2>
      
      <div style="background: var(--color-cream); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2rem;">
        <h3 style="margin-bottom: 1rem; color: var(--color-petra-rose);">ملخص الطلب</h3>
        ${cartItems.map(item => `
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--color-light-gray);">
            <span>${item.name} × ${item.quantity}</span>
            <span style="font-weight: 600;">${(item.price * item.quantity).toFixed(2)} دينار</span>
          </div>
        `).join('')}
        <div style="display: flex; justify-content: space-between; margin-top: 1rem; font-size: 1.25rem; font-weight: 700; color: var(--color-olive-green);">
          <span>المجموع الكلي</span>
          <span>${total.toFixed(2)} دينار</span>
        </div>
      </div>
      
      <form id="checkoutForm" onsubmit="submitOrder(event)">
        <div style="margin-bottom: 1.5rem;">
          <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--color-deep-earth);">الاسم الكامل *</label>
          <input type="text" required style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-light-gray); border-radius: var(--radius-md); font-family: var(--font-arabic); font-size: 1rem;" placeholder="أدخل اسمك الكامل">
        </div>
        
        <div style="margin-bottom: 1.5rem;">
          <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--color-deep-earth);">رقم الهاتف *</label>
          <input type="tel" required style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-light-gray); border-radius: var(--radius-md); font-family: var(--font-arabic); font-size: 1rem;" placeholder="07XXXXXXXX">
        </div>
        
        <div style="margin-bottom: 1.5rem;">
          <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--color-deep-earth);">العنوان *</label>
          <textarea required rows="3" style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-light-gray); border-radius: var(--radius-md); font-family: var(--font-arabic); font-size: 1rem; resize: vertical;" placeholder="المدينة، الحي، الشارع، رقم البناية"></textarea>
        </div>
        
        <div style="margin-bottom: 2rem;">
          <label style="display: block; margin-bottom: 1rem; font-weight: 600; color: var(--color-deep-earth);">طريقة الدفع *</label>
          <div style="display: grid; gap: 1rem;">
            <label style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 2px solid var(--color-light-gray); border-radius: var(--radius-md); cursor: pointer; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--color-petra-rose)'" onmouseout="this.style.borderColor='var(--color-light-gray)'">
              <input type="radio" name="payment" value="cash" checked style="width: 20px; height: 20px;">
              <div>
                <div style="font-weight: 600; margin-bottom: 0.25rem;">💵 الدفع عند الاستلام</div>
                <div style="font-size: 0.85rem; color: var(--color-dark-gray);">ادفع نقداً عند استلام طلبك</div>
              </div>
            </label>
            <label style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 2px solid var(--color-light-gray); border-radius: var(--radius-md); cursor: pointer; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--color-petra-rose)'" onmouseout="this.style.borderColor='var(--color-light-gray)'">
              <input type="radio" name="payment" value="online" style="width: 20px; height: 20px;">
              <div>
                <div style="font-weight: 600; margin-bottom: 0.25rem;">💳 الدفع الإلكتروني</div>
                <div style="font-size: 0.85rem; color: var(--color-dark-gray);">ادفع بأمان عبر بطاقة الائتمان</div>
              </div>
            </label>
          </div>
        </div>
        
        <div style="display: flex; gap: 1rem;">
          <button type="submit" class="btn btn-primary btn-lg" style="flex: 2;">
            ✓ تأكيد الطلب
          </button>
          <button type="button" class="btn btn-outline" style="flex: 1;" onclick="closeCheckoutModal();">
            إلغاء
          </button>
        </div>
      </form>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close checkout modal
function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Submit order
function submitOrder(event) {
  event.preventDefault();

  // Simulate order submission
  closeCheckoutModal();

  // Show success message
  const successModal = document.createElement('div');
  successModal.className = 'modal active';
  successModal.innerHTML = `
    <div class="modal-backdrop" onclick="this.parentElement.remove(); document.body.style.overflow = '';"></div>
    <div class="modal-content" style="max-width: 500px; text-align: center; padding: 3rem;">
      <div style="font-size: 4rem; margin-bottom: 1rem;">✓</div>
      <h2 style="color: var(--color-olive-green); margin-bottom: 1rem;">تم استلام طلبك بنجاح!</h2>
      <p style="color: var(--color-dark-gray); margin-bottom: 2rem; line-height: 1.8;">
        شكراً لك على طلبك من سوق البلد. سنتواصل معك قريباً لتأكيد التوصيل.
      </p>
      <button class="btn btn-primary" onclick="this.closest('.modal').remove(); document.body.style.overflow = ''; clearCart(); closeCart();">
        حسناً
      </button>
    </div>
  `;

  document.body.appendChild(successModal);
}

// Handle scroll events for navbar
function handleScroll() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = 'var(--shadow-lg)';
  } else {
    navbar.style.boxShadow = 'var(--shadow-md)';
  }

  // Update active section based on scroll position
  const sections = ['home', 'featured', 'products', 'heritage-box', 'about'];
  const navbarHeight = 70;

  for (const sectionId of sections) {
    const section = document.getElementById(sectionId);
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navbarHeight + 100 && rect.bottom >= navbarHeight + 100) {
        updateActiveNavLink(sectionId);
        break;
      }
    }
  }
}

// Initialize app
function initApp() {
  // Initialize products and cart
  initProducts();
  initCart();

  // Add scroll event listener
  window.addEventListener('scroll', handleScroll);

  // Close modals on backdrop click
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      closeProductModal();
      closeCheckoutModal();
      closeCart();
    }
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCheckoutModal();
      closeCart();
    }
  });

  console.log('🛒 سوق البلد - تم تحميل الموقع بنجاح');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
