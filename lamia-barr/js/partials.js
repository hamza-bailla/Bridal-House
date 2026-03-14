/* ============================================
   LAMIA BARR — Shared HTML Partials
   ============================================ */

const HEADER_HTML = `
<header>
  <nav>
    <a href="index.html" class="logo" style="gap:0">
      <img src="images/logo-crown.svg" alt="Lamia Barr — Bridal House" 
           style="height:52px;width:auto;filter:brightness(1.1)">
    </a>

    <ul class="nav-links">
      <li><a href="index.html">Accueil</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="shop.html">Boutique</a></li>
      <li class="dropdown">
        <a href="#">Pages ▾</a>
        <ul class="dropdown-menu">
          <li><a href="team.html">Notre Équipe</a></li>
          <li><a href="gallery.html">Galerie</a></li>
          <li><a href="reviews.html">Avis Clients</a></li>
          <li><a href="promos.html">Promotions</a></li>
          <li><a href="wishlist.html">Ma Liste</a></li>
          <li><a href="cart.html">Mon Panier</a></li>
        </ul>
      </li>
      <li><a href="booking.html">Rendez-vous</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>

    <div class="nav-actions">
      <button class="nav-icon-btn" onclick="window.location.href='wishlist.html'" title="Favoris">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <span class="nav-badge wishlist-badge" style="display:none">0</span>
      </button>
      <button class="nav-icon-btn" onclick="window.location.href='cart.html'" title="Panier">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <span class="nav-badge cart-badge" style="display:none">0</span>
      </button>
      <button class="nav-icon-btn" onclick="window.location.href='login.html'" title="Mon compte">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </button>
      <a href="booking.html" class="btn btn-gold" style="padding:11px 24px;font-size:11px;">
        <span>Réserver</span>
      </a>
      <button class="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
</header>

<!-- Mobile Nav -->
<div class="mobile-nav">
  <button class="mobile-nav-close">✕</button>
  <ul>
    <li><a href="index.html">Accueil</a></li>
    <li><a href="services.html">Services</a></li>
    <li><a href="shop.html">Boutique</a></li>
    <li><a href="team.html">Équipe</a></li>
    <li><a href="gallery.html">Galerie</a></li>
    <li><a href="booking.html">Rendez-vous</a></li>
    <li><a href="reviews.html">Avis</a></li>
    <li><a href="promos.html">Promotions</a></li>
    <li><a href="contact.html">Contact</a></li>
    <li><a href="login.html">Mon Compte</a></li>
  </ul>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-about">
        <div style="margin-bottom:24px">
          <img src="images/logo-crown.svg" alt="Lamia Barr — Bridal House" style="height:60px;width:auto">
        </div>
        <p>Votre salon de beauté de prestige à Casablanca. Coiffure, esthétique et onglerie pour la femme moderne.</p>
        <div class="footer-social">
          <a href="#" title="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
              <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
            </svg>
          </a>
          <a href="#" title="Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a href="#" title="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </a>
          <a href="#" title="TikTok">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h4>Liens Rapides</h4>
        <ul>
          <li><a href="index.html">Accueil</a></li>
          <li><a href="services.html">Nos Services</a></li>
          <li><a href="shop.html">Boutique</a></li>
          <li><a href="team.html">Notre Équipe</a></li>
          <li><a href="gallery.html">Galerie</a></li>
          <li><a href="booking.html">Rendez-vous</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Coiffure & Brushing</a></li>
          <li><a href="services.html">Soins Capillaires</a></li>
          <li><a href="services.html">Onglerie & Nail Art</a></li>
          <li><a href="services.html">Maquillage Mariée</a></li>
          <li><a href="services.html">Hammam & Épilation</a></li>
          <li><a href="services.html">Soins Visage</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Newsletter</h4>
        <p style="font-size:13px;color:rgba(250,247,242,0.5);margin-bottom:20px;line-height:1.7">
          Abonnez-vous pour recevoir nos offres et nouveautés.
        </p>
        <div class="footer-newsletter">
          <input type="email" placeholder="Votre adresse email">
          <button class="btn btn-gold" style="width:100%" onclick="showToast('Merci pour votre abonnement !')">
            <span>S'abonner</span>
          </button>
        </div>
        <div style="margin-top:24px">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:10px">Horaires</div>
          <div style="font-size:13px;color:rgba(250,247,242,0.5);line-height:1.9">
            Lun – Sam : 9h00 – 21h00<br>
            Dimanche : 10h00 – 18h00
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copy">© 2025 <span>Lamia Barr</span> — Bridal House Group. Tous droits réservés.</p>
      <ul class="footer-links">
        <li><a href="#">Confidentialité</a></li>
        <li><a href="#">Conditions</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </div>
  </div>
</footer>
`;

// Inject header & footer
document.addEventListener('DOMContentLoaded', () => {
  const headerPlaceholder = document.querySelector('#header-placeholder');
  if (headerPlaceholder) headerPlaceholder.innerHTML = HEADER_HTML;

  const footerPlaceholder = document.querySelector('#footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;
});
