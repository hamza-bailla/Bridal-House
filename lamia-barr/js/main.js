/* ============================================
   LAMIA BARR — Main JavaScript
   ============================================ */

// ---- HEADER SCROLL ----
const header = document.querySelector('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ---- MOBILE NAV ----
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileClose = document.querySelector('.mobile-nav-close');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  mobileClose && mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  document.addEventListener('click', (e) => {
    if (!mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      mobileNav.classList.remove('open');
    }
  });
}

// ---- TOAST ----
function showToast(message, icon = '✓') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span style="color:var(--gold);font-size:18px;">${icon}</span> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ---- CART ----
let cart = JSON.parse(localStorage.getItem('lamia_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('lamia_wishlist') || '[]');

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  badges.forEach(b => { b.textContent = total; b.style.display = total ? 'flex' : 'none'; });
}

function updateWishlistBadge() {
  const badges = document.querySelectorAll('.wishlist-badge');
  badges.forEach(b => {
    b.textContent = wishlist.length;
    b.style.display = wishlist.length ? 'flex' : 'none';
  });
}

function addToCart(id, name, price, img) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, name, price, img, qty: 1 });
  localStorage.setItem('lamia_cart', JSON.stringify(cart));
  updateCartBadge();
  showToast(`${name} ajouté au panier`);
}

function addToWishlist(id, name, price, img) {
  const exists = wishlist.find(i => i.id === id);
  if (exists) {
    wishlist = wishlist.filter(i => i.id !== id);
    showToast(`${name} retiré des favoris`, '♡');
  } else {
    wishlist.push({ id, name, price, img });
    showToast(`${name} ajouté aux favoris`, '♥');
  }
  localStorage.setItem('lamia_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
}

// ---- TESTIMONIALS SLIDER ----
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');

function showSlide(n) {
  slides.forEach(s => s.classList.remove('active'));
  currentSlide = (n + slides.length) % slides.length;
  if (slides[currentSlide]) slides[currentSlide].classList.add('active');
}

document.querySelector('.t-prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('.t-next')?.addEventListener('click', () => showSlide(currentSlide + 1));

if (slides.length) {
  setInterval(() => showSlide(currentSlide + 1), 6000);
}

// ---- PRODUCT FILTER ----
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    productCards.forEach(card => {
      if (cat === 'all' || card.dataset.category === cat) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ---- GALLERY LIGHTBOX ----
const galleryItems = document.querySelectorAll('.gallery-item');
let lightbox = document.querySelector('.lightbox');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `<div class="lightbox-inner"><img src=""/><button class="lightbox-close">✕</button></div>`;
      document.body.appendChild(lightbox);
      lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    }
    lightbox.querySelector('img').src = img.src;
    lightbox.classList.add('open');
  });
});

// ---- STAR RATING ----
const ratingStars = document.querySelectorAll('.rating-star');
let selectedRating = 0;

ratingStars.forEach((star, i) => {
  star.addEventListener('mouseover', () => {
    ratingStars.forEach((s, j) => s.classList.toggle('active', j <= i));
  });
  star.addEventListener('mouseout', () => {
    ratingStars.forEach((s, j) => s.classList.toggle('active', j < selectedRating));
  });
  star.addEventListener('click', () => {
    selectedRating = i + 1;
    document.querySelector('#rating-value') && (document.querySelector('#rating-value').value = selectedRating);
  });
});

// ---- COPY PROMO CODE ----
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const code = btn.parentElement.querySelector('span').textContent;
    navigator.clipboard.writeText(code).then(() => showToast(`Code "${code}" copié !`, '📋'));
  });
});

// ---- COUNTER ANIMATION ----
function animateCounter(el, target) {
  let start = 0;
  const duration = 2000;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  let startTime = null;
  requestAnimationFrame(step);
}

const counters = document.querySelectorAll('.stat-number[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, parseInt(entry.target.dataset.target));
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ---- SCROLL ANIMATIONS ----
const animEls = document.querySelectorAll('[data-anim]');
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anim-visible');
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
animEls.forEach(el => animObserver.observe(el));

// ---- BOOKING FORM ----
const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = bookingForm.querySelector('button[type="submit"]');
    btn.textContent = 'Confirmation...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('Rendez-vous confirmé ! Nous vous contacterons bientôt.', '📅');
      bookingForm.reset();
      btn.textContent = 'Confirmer le rendez-vous';
      btn.disabled = false;
    }, 1500);
  });
}

// ---- CONTACT FORM ----
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Envoi en cours...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('Message envoyé avec succès !');
      contactForm.reset();
      btn.textContent = 'Envoyer le message';
      btn.disabled = false;
    }, 1500);
  });
}

// ---- REVIEW FORM ----
const reviewForm = document.querySelector('#review-form');
if (reviewForm) {
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedRating) { showToast('Veuillez sélectionner une note', '⚠'); return; }
    showToast('Avis publié avec succès ! Merci.');
    reviewForm.reset();
    selectedRating = 0;
    ratingStars.forEach(s => s.classList.remove('active'));
  });
}

// ---- CART PAGE ----
function renderCart() {
  const tbody = document.querySelector('#cart-tbody');
  if (!tbody) return;
  if (!cart.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:60px;color:var(--text-light);">Votre panier est vide</td></tr>`;
    updateCartSummary();
    return;
  }
  tbody.innerHTML = cart.map(item => `
    <tr>
      <td><div class="cart-product">
        <img src="${item.img}" alt="${item.name}" style="width:80px;height:80px;object-fit:cover;">
        <div>
          <div class="cart-product-name">${item.name}</div>
        </div>
      </div></td>
      <td style="color:var(--gold);font-weight:500">${item.price} MAD</td>
      <td><input class="qty-input" type="number" min="1" value="${item.qty}" onchange="updateQty('${item.id}', this.value)"></td>
      <td style="font-weight:500">${item.price * item.qty} MAD</td>
      <td><button class="remove-btn" onclick="removeFromCart('${item.id}')">✕</button></td>
    </tr>
  `).join('');
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const subtotalEl = document.querySelector('#cart-subtotal');
  const totalEl = document.querySelector('#cart-total');
  if (subtotalEl) subtotalEl.textContent = subtotal + ' MAD';
  if (totalEl) totalEl.textContent = (subtotal + (subtotal > 0 ? 30 : 0)) + ' MAD';
}

function updateQty(id, val) {
  const item = cart.find(i => i.id === id);
  if (item) { item.qty = Math.max(1, parseInt(val) || 1); }
  localStorage.setItem('lamia_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('lamia_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCart();
  showToast('Article retiré du panier', '🗑');
}

// ---- WISHLIST PAGE ----
function renderWishlist() {
  const grid = document.querySelector('#wishlist-grid');
  if (!grid) return;
  if (!wishlist.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 0;color:var(--text-light);">
      <p style="font-size:18px;margin-bottom:20px;">Votre liste de souhaits est vide</p>
      <a href="shop.html" class="btn btn-gold"><span>Découvrir nos produits</span></a>
    </div>`;
    return;
  }
  grid.innerHTML = wishlist.map(item => `
    <div class="product-card">
      <div class="product-img">
        <img src="${item.img}" alt="${item.name}">
        <div class="product-actions">
          <button class="product-action-btn" onclick="removeFromCart_wish('${item.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-name">${item.name}</div>
        <div class="product-footer">
          <div class="product-price">${item.price} MAD</div>
          <button class="add-cart-btn" onclick="addToCart('${item.id}','${item.name}',${item.price},'${item.img}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function removeFromCart_wish(id) {
  wishlist = wishlist.filter(i => i.id !== id);
  localStorage.setItem('lamia_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  renderWishlist();
}

// ---- AUTH ----
const loginForm = document.querySelector('#login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector('button[type="submit"]');
    btn.textContent = 'Connexion...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('Connexion réussie ! Bienvenue.');
      setTimeout(() => window.location.href = 'index.html', 1500);
    }, 1200);
  });
}

const registerForm = document.querySelector('#register-form');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pwd = registerForm.querySelector('#pwd').value;
    const cpwd = registerForm.querySelector('#cpwd').value;
    if (pwd !== cpwd) { showToast('Les mots de passe ne correspondent pas', '⚠'); return; }
    const btn = registerForm.querySelector('button[type="submit"]');
    btn.textContent = 'Création...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('Compte créé avec succès ! Bienvenue chez Lamia Barr.');
      setTimeout(() => window.location.href = 'index.html', 1500);
    }, 1200);
  });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBadge();
  renderCart();
  renderWishlist();
  if (slides.length) showSlide(0);
});
