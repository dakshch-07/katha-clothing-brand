/**
 * कथा (Katha) – every little has a story | Kids Fashion
 * Main JavaScript Engine
 * Centralized Store for Products, Categories, Stories & Config
 */

// Brand Configuration
const KATHA_CONFIG = {
  brandName: "कथा (Katha)",
  tagline: "every little has a story",
  whatsappNumber: "919876543210", // REPLACE with brand's real WhatsApp number with country code
  instagramHandle: "@katha.kidsfashion",
  defaultEnquiryMessage: "Hello Katha Kids! I would love to enquire about: ",
  generalEnquiryMessage: "Hello Katha Kids! I loved your collection and would like to see your catalogue."
};

// 6. Featured Products Data Store (Katha Boutique Girls-Only 0–6Y Collection)
const FEATURED_PRODUCTS = [
  {
    id: "prod-1",
    name: "Blush Pink Sequin Princess Gown",
    category: "Princess Frocks · Birthday Dress",
    price: 2650,
    tag: "Best Seller",
    group: "Best Seller",
    tagClass: "tag-bestseller",
    imagePrimary: "assets/images/boutique/pink-sequin-princess.jpg",
    imageHover: "assets/images/boutique/pink-tutu-train-front.jpg",
    description: "Sparkling pastel pink sequin bodice with layered organza ruffles, sheer flutter sleeves, and matching floral tiara headband."
  },
  {
    id: "prod-2",
    name: "Midnight Black Sequin Party Dress",
    category: "Princess Frocks · Party Wear",
    price: 2899,
    tag: "New Drop",
    group: "New Drop",
    tagClass: "tag-new",
    imagePrimary: "assets/images/boutique/black-sequin-front.jpg",
    imageHover: "assets/images/boutique/black-sequin-back.jpg",
    description: "Show-stopping jet black sequin tulle dress with sheer long puff sleeves, pearl-center waist bow, and matching tulle headband."
  },
  {
    id: "prod-3",
    name: "Ivory Pearl Sequin Princess Dress",
    category: "Princess Frocks · Party Wear",
    price: 2550,
    tag: "Featuring This Month",
    group: "Featuring This Month",
    tagClass: "tag-organic",
    imagePrimary: "assets/images/boutique/white-sequin-dress.jpg",
    imageHover: "assets/images/boutique/white-rosette-front.jpg",
    description: "Dreamy ivory tulle gown encrusted with shimmer sequins, sculpted ruffled skirt, and delicate crystal tiara headband."
  },
  {
    id: "prod-4",
    name: "Champagne Gold Sequin Bow Dress",
    category: "Princess Frocks · Birthday Dress",
    price: 2950,
    tag: "Best Seller",
    group: "Best Seller",
    tagClass: "tag-bestseller",
    imagePrimary: "assets/images/boutique/gold-sequin-dress.jpg",
    imageHover: "assets/images/boutique/pink-sequin-princess.jpg",
    description: "Radiant champagne gold sequin gown with puff sleeves, pearl-centered satin waist bow, and matching sequin bow headband."
  },
  {
    id: "prod-5",
    name: "Snow White 3D Rosette Cape Dress",
    category: "Princess Frocks · Party Wear",
    price: 2790,
    tag: "New Drop",
    group: "New Drop",
    tagClass: "tag-new",
    imagePrimary: "assets/images/boutique/white-rosette-front.jpg",
    imageHover: "assets/images/boutique/white-rosette-back.jpg",
    description: "Hand-crafted white 3D rosette voluminous skirt with pleated tulle bodice, flowing sheer cape, back satin bow, and floral headband."
  },
  {
    id: "prod-6",
    name: "Crimson Red 3D Rosette Cape Gown",
    category: "Princess Frocks · Birthday Dress",
    price: 2850,
    tag: "Featuring This Month",
    group: "Featuring This Month",
    tagClass: "tag-festive",
    imagePrimary: "assets/images/boutique/red-rosette-front.jpg",
    imageHover: "assets/images/boutique/red-rosette-back.jpg",
    description: "Vibrant crimson red 3D rosette skirt paired with draped tulle cape, back satin bow, and matching pearl floral headband."
  },
  {
    id: "prod-7",
    name: "Rose Petal One-Shoulder Train Gown",
    category: "Princess Frocks · Birthday Dress",
    price: 3150,
    tag: "Best Seller",
    group: "Best Seller",
    tagClass: "tag-bestseller",
    imagePrimary: "assets/images/boutique/pink-tutu-train-front.jpg",
    imageHover: "assets/images/boutique/pink-tutu-train-back-1.jpg",
    description: "Whimsical one-shoulder pink and white ruffled tulle dress with statement pearl-centered satin back bow and cascading royal train."
  },
  {
    id: "prod-8",
    name: "Pastel Bow Tulle Trail Dress",
    category: "Princess Frocks · Party Wear",
    price: 2999,
    tag: "New Drop",
    group: "New Drop",
    tagClass: "tag-festive",
    imagePrimary: "assets/images/boutique/pink-tutu-train-back-2.jpg",
    imageHover: "assets/images/boutique/pink-tutu-train-back-1.jpg",
    description: "Heirloom birthday couture gown featuring blush pink tulle bloom on shoulder, oversized satin bow, and soft cotton lining inside."
  }
];

// Helper: Format Indian Rupee currency
function formatINR(amount) {
  return "₹" + amount.toLocaleString('en-IN');
}

// Generate WhatsApp Link helper
function getWhatsAppLink(message) {
  return `https://wa.me/${KATHA_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Initialize Application once DOM is fully parsed
document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedProducts();
  setupPreloader();
  setupHeaderBehavior();
  setupMobileMenu();
  setupSmoothScroll();
  setupAnimations();
  setupWhatsAppLinks();
  setupSmartSearch();
  setupProductDetailPage();
  setupCollectionTabs();
  setupHeroSlider();
  setupSpaNavigationAndHistory();
});

/* ========================================================
   RENDER FEATURED PRODUCTS
   ======================================================== */
function renderFeaturedProducts(filterGroup = "All") {
  const container = document.getElementById("featuredProductsGrid");
  if (!container) return;

  const list = filterGroup === "All"
    ? FEATURED_PRODUCTS
    : FEATURED_PRODUCTS.filter(p => p.group === filterGroup);

  container.innerHTML = list.map((prod) => {
    const waEnquiryMsg = `${KATHA_CONFIG.defaultEnquiryMessage} *${prod.name}* (Code: ${prod.id}, Price: ${formatINR(prod.price)}). Can you share available sizes?`;
    const waLink = getWhatsAppLink(waEnquiryMsg);

    return `
      <div class="product-card" data-product-id="${prod.id}">
        <div class="product-img-wrap">
          <span class="product-tag ${prod.tagClass}">${prod.tag}</span>
          <a href="product.html?id=${prod.id}" aria-label="View ${prod.name}">
            <img src="${prod.imagePrimary}" alt="${prod.name}" class="product-img product-img-primary" loading="lazy" />
            <img src="${prod.imageHover}" alt="${prod.name} back view" class="product-img product-img-hover" loading="lazy" />
          </a>
          <div class="product-enquire-overlay">
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="product-enquire-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.97.531 1.77.818 2.796.818 3.181 0 5.767-2.586 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0 10.455c-.911 0-1.637-.251-2.434-.725l-.174-.103-1.802.473.481-1.758-.114-.181c-.538-.854-.823-1.579-.823-2.396 0-2.614 2.127-4.741 4.742-4.741 2.615 0 4.742 2.127 4.742 4.742s-2.127 4.743-4.742 4.743z"/>
              </svg>
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
        <div class="product-info">
          <div class="product-cat">${prod.category}</div>
          <h3 class="product-name"><a href="product.html?id=${prod.id}">${prod.name}</a></h3>
          <div class="product-price">${formatINR(prod.price)}</div>
        </div>
      </div>
    `;
  }).join("");
}

/* ========================================================
   0. PRELOADER ANIMATION (GSAP)
   ======================================================== */
function setupPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  // Show preloader only once per session so navigating back to Home never reloads it
  if (sessionStorage.getItem("katha_preloader_shown") === "1") {
    preloader.style.display = "none";
    document.body.classList.remove("no-scroll");
    return;
  }
  sessionStorage.setItem("katha_preloader_shown", "1");

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove("no-scroll");
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }
  });

  document.body.classList.add("no-scroll");

  // Step 1: Exact original logo gently fades and lifts up
  tl.to(".loader-logo-img", {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out"
  })
  // Pause briefly for parent to take in the brand beauty
  .to({}, { duration: 0.5 })
  // Step 5: Screen slides up gracefully to reveal the site
  .to(preloader, {
    yPercent: -100,
    duration: 0.8,
    ease: "power3.inOut",
    onComplete: () => {
      document.body.classList.remove("no-scroll");
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }
  })
  // Reveal hero items
  .from(".hero-headline", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.3")
  .from(".hero-subline", {
    y: 25,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.5")
  .from(".hero-cta-group", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.4")
  .from(".hero-card", {
    scale: 0.85,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: "back.out(1.4)"
  }, "-=0.6");
}

/* ========================================================
   1. HEADER BEHAVIOR (Sticky, Blur & Hide on Scroll Down)
   ======================================================== */
function setupHeaderBehavior() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Background blur when scrolled past 60px
    if (currentScrollY > 60) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }

    // Hide on scroll down, show on scroll up (beyond hero)
    if (currentScrollY > 250 && currentScrollY > lastScrollY) {
      header.classList.add("header-hidden");
    } else {
      header.classList.remove("header-hidden");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

/* ========================================================
   MOBILE MENU TOGGLE
   ======================================================== */
function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobileToggle");
  const menuOverlay = document.getElementById("mobileMenuOverlay");
  const closeBtn = document.getElementById("mobileMenuClose");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-menu-cta .btn");

  if (!toggleBtn || !menuOverlay) return;

  function openMenu() {
    toggleBtn.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
  }

  function closeMenu() {
    toggleBtn.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }

  function toggleMenu() {
    if (menuOverlay.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  toggleBtn.addEventListener("click", toggleMenu);
  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

/* ========================================================
   SMOOTH SCROLL (LENIS + ANCHORS)
   ======================================================== */
function setupSmoothScroll() {
  // Use clean native scrolling (avoids Lenis + GSAP double-RAF / touch-scroll jitter)
  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
}

/* ========================================================
   GSAP & SCROLLTRIGGER ANIMATIONS
   ======================================================== */
function setupAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // On mobile/low-RAM devices (<= 991px), keep scrolling 100% native with zero ScrollTrigger/infinite-loop overhead
  if (isReducedMotion || window.innerWidth <= 991) {
    document.querySelectorAll('.age-card, .product-card, .cat-tile, .story-chapter, .promise-item').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // 1. Hero floating cards (infinite subtle floating)
  gsap.to(".hero-card-1", {
    y: -14,
    rotation: -2,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".hero-card-2", {
    y: 12,
    rotation: 5,
    duration: 4.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.5
  });

  gsap.to(".hero-card-3", {
    y: -10,
    rotation: 1,
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1
  });

  // Mouse Parallax for hero cards on desktop only
  if (window.innerWidth > 991) {
    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual) {
      heroVisual.addEventListener("mousemove", (e) => {
        const { left, top, width, height } = heroVisual.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        gsap.to(".hero-card-1", { x: x * 20, y: y * 20, duration: 0.8, ease: "power1.out" });
        gsap.to(".hero-card-2", { x: -x * 25, y: -y * 25, duration: 0.8, ease: "power1.out" });
        gsap.to(".hero-card-3", { x: x * 15, y: -y * 15, duration: 0.8, ease: "power1.out" });
      });

      heroVisual.addEventListener("mouseleave", () => {
        gsap.to(".hero-card-1, .hero-card-2, .hero-card-3", { x: 0, y: 0, duration: 0.8, ease: "power2.out" });
      });
    }
  }

  // 2. Cosmic stars background slow drifting parallax
  gsap.to(".hero-cosmic-bg", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1
    },
    y: 100
  });

  // 3. Brand Promise Strip items stagger reveal
  gsap.from(".promise-item", {
    scrollTrigger: {
      trigger: ".promise-strip",
      start: "top 85%"
    },
    opacity: 0,
    y: 30,
    stagger: 0.12,
    duration: 0.8,
    ease: "power2.out"
  });

  // 4. Shop By Age cards reveal
  gsap.from(".age-card", {
    scrollTrigger: {
      trigger: ".shop-age-section",
      start: "top 85%",
      once: true
    },
    opacity: 0,
    y: 35,
    stagger: 0.12,
    duration: 0.8,
    ease: "power2.out"
  });

  // 5. Category tiles reveal
  gsap.from(".cat-tile", {
    scrollTrigger: {
      trigger: ".shop-cat-section",
      start: "top 85%",
      once: true
    },
    opacity: 0,
    y: 30,
    stagger: 0.08,
    duration: 0.7,
    ease: "power2.out"
  });

  // 6. Featured Products stagger reveal
  gsap.from(".product-card", {
    scrollTrigger: {
      trigger: ".featured-collection-section",
      start: "top 85%",
      once: true
    },
    opacity: 0,
    y: 35,
    stagger: 0.08,
    duration: 0.8,
    ease: "power2.out"
  });

  // 7. Festive Banner parallax image & text
  gsap.from(".festive-image-wrap", {
    scrollTrigger: {
      trigger: ".festive-banner-section",
      start: "top 80%"
    },
    scale: 0.94,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // 8. Story Chapters fade-in
  document.querySelectorAll(".story-chapter").forEach((chapter) => {
    gsap.from(chapter, {
      scrollTrigger: {
        trigger: chapter,
        start: "top 85%"
      },
      opacity: 0,
      y: 50,
      duration: 0.9,
      ease: "power3.out"
    });
  });

  // 9. Elephant Wave on Footer Entry
  const footerElephant = document.querySelector(".footer-elephant-peek");
  if (footerElephant) {
    ScrollTrigger.create({
      trigger: ".site-footer",
      start: "top 85%",
      onEnter: () => {
        gsap.timeline()
          .to(footerElephant, { y: -16, duration: 0.4, ease: "back.out(2)" })
          .to(footerElephant, { rotation: 12, duration: 0.16, yoyo: true, repeat: 3, ease: "sine.inOut" })
          .to(footerElephant, { y: 0, rotation: 0, duration: 0.3, ease: "power2.out" });
      }
    });
  }
}

/* ========================================================
   GLOBAL WHATSAPP LINK ENRICHMENT
   ======================================================== */
function setupWhatsAppLinks() {
  // Bind general WhatsApp CTA buttons
  document.querySelectorAll("[data-wa-action='general']").forEach(btn => {
    btn.href = getWhatsAppLink(KATHA_CONFIG.generalEnquiryMessage);
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
  });

  // Bind newsletter / phone input form
  const newsletterForm = document.getElementById("whatsappNewsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phoneInput = document.getElementById("whatsappPhoneInput");
      const phoneVal = phoneInput ? phoneInput.value.trim() : "";
      const msg = `Hello Katha Kids! Please add me to your VIP WhatsApp catalogue broadcast. My number is ${phoneVal || "this number"}.`;
      window.open(getWhatsAppLink(msg), "_blank");
      if (phoneInput) phoneInput.value = "";
    });
  }
}

/* ========================================================
   SMART YOUTUBE-STYLE SEARCH & SIMILAR RECOMMENDATIONS
   ======================================================== */
function setupSmartSearch() {
  const openBtn = document.getElementById("headerSearchBtn");
  const modal = document.getElementById("searchModal");
  const closeBtn = document.getElementById("searchCloseBtn");
  const input = document.getElementById("searchModalInput");
  const resultsEl = document.getElementById("searchResultsList");
  const labelEl = document.getElementById("searchResultsLabel");
  const chips = document.querySelectorAll(".search-chip");

  if (!openBtn || !modal || !input || !resultsEl) return;

  function renderItems(items, labelText) {
    if (labelEl) labelEl.textContent = labelText;
    resultsEl.innerHTML = items.map(prod => {
      return `
        <a href="product.html?id=${prod.id}" class="search-result-item">
          <img src="${prod.imagePrimary}" alt="${prod.name}" loading="lazy">
          <div class="search-result-meta">
            <h4>${prod.name}</h4>
            <p>${prod.category} · ${formatINR(prod.price)}</p>
            <span class="search-result-wa">View Details →</span>
          </div>
        </a>
      `;
    }).join("");
  }

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      renderItems(FEATURED_PRODUCTS.slice(0, 4), "Trending Girls' Picks ♡");
      return;
    }

    const words = q.split(/\s+/);
    const exact = FEATURED_PRODUCTS.filter(p => {
      const hay = `${p.name} ${p.category} ${p.tag} ${p.description}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });

    if (exact.length > 0) {
      renderItems(exact, `Showing ${exact.length} match${exact.length > 1 ? 'es' : ''} for "${query}"`);
    } else {
      // Smart fallback: show similar/recommended products instead of empty state
      const partial = FEATURED_PRODUCTS.filter(p => {
        const hay = `${p.name} ${p.category} ${p.tag} ${p.description}`.toLowerCase();
        return words.some(w => hay.includes(w));
      });
      const fallback = partial.length > 0 ? partial : FEATURED_PRODUCTS.slice(0, 4);
      renderItems(fallback, `No exact match for "${query}" — you'll love these similar picks ♡`);
    }
  }

  openBtn.addEventListener("click", () => {
    modal.classList.add("active");
    document.body.classList.add("no-scroll");
    runSearch(input.value);
    setTimeout(() => input.focus(), 50);
  });

  function closeModal() {
    modal.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  input.addEventListener("input", (e) => runSearch(e.target.value));
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.query || chip.textContent;
      runSearch(input.value);
    });
  });
}

/* ========================================================
   DYNAMIC PRODUCT DETAIL PAGE RENDERER (product.html)
   ======================================================== */
function setupProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const header = document.getElementById("siteHeader");
  if (header) header.classList.add("header-solid");

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const prod = FEATURED_PRODUCTS.find(p => p.id === id) || FEATURED_PRODUCTS[0];
  if (!prod) return;

  document.title = `${prod.name} | कथा (Katha) Kids Fashion`;

  let selectedSize = "2–3 Years";
  const sizes = ["0–12 Months", "1–2 Years", "2–3 Years", "3–4 Years", "4–5 Years", "5–6 Years"];

  function getWaUrl() {
    const msg = `${KATHA_CONFIG.defaultEnquiryMessage}*${prod.name}* (Size: ${selectedSize}, Price: ${formatINR(prod.price)}). Please share availability!`;
    return getWhatsAppLink(msg);
  }

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="pd-gallery">
        <img src="${prod.imagePrimary}" alt="${prod.name}" class="pd-main-img" id="pdMainImg">
        <div class="pd-thumbs">
          <img src="${prod.imagePrimary}" alt="${prod.name} view 1" class="pd-thumb active" data-src="${prod.imagePrimary}">
          <img src="${prod.imageHover}" alt="${prod.name} view 2" class="pd-thumb" data-src="${prod.imageHover}">
        </div>
      </div>

      <div class="pd-info">
        <span class="product-tag ${prod.tagClass}" style="position:static; display:inline-block;">${prod.tag}</span>
        <div class="product-cat" style="margin-top:10px;">${prod.category}</div>
        <h1 class="pd-title">${prod.name}</h1>
        <div class="pd-price">${formatINR(prod.price)}</div>
        <p class="pd-desc">${prod.description} Crafted with breathable, skin-friendly natural yarns, tagless seams, and a comfort-first fit tailored for little girls aged 0–6 years.</p>

        <span class="pd-size-label">Select Age / Size:</span>
        <div class="pd-sizes" id="pdSizes">
          ${sizes.map(s => `<button type="button" class="pd-size-pill ${s === selectedSize ? 'active' : ''}" data-size="${s}">${s}</button>`).join("")}
        </div>

        <a href="${getWaUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" id="pdWaBtn" style="width:100%;">
          <span>Enquire / Order on WhatsApp</span>
        </a>

        <div class="pd-specs">
          <div>✦ <strong>Fabric:</strong> 100% Pure Organic Cotton / Mulmul Lining</div>
          <div>✦ <strong>Comfort:</strong> Zero scratchy tags, breathable all-day weave</div>
          <div>✦ <strong>Care:</strong> Gentle handwash or cold machine wash</div>
          <div>✦ <strong>Packaging:</strong> Delivered in Katha's keepsake gift box ♡</div>
        </div>
      </div>
    </div>
  `;

  // Thumbnail switcher
  const mainImg = document.getElementById("pdMainImg");
  container.querySelectorAll(".pd-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.dataset.src;
      container.querySelectorAll(".pd-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  // Size selector
  const waBtn = document.getElementById("pdWaBtn");
  container.querySelectorAll(".pd-size-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      selectedSize = pill.dataset.size;
      container.querySelectorAll(".pd-size-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      waBtn.href = getWaUrl();
    });
  });
}

/* ========================================================
   COLLECTION FILTER TABS (Best Seller / New Drop / Featuring)
   ======================================================== */
function setupCollectionTabs() {
  const pills = document.querySelectorAll("#collectionFilterPills .filter-pill");
  if (!pills.length) return;
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderFeaturedProducts(pill.dataset.group || "All");
    });
  });
}

/* ========================================================
   PEEKABOO-STYLE HERO BANNER SLIDER
   ======================================================== */
let heroSliderTimer = null;
function setupHeroSlider() {
  if (heroSliderTimer) {
    clearInterval(heroSliderTimer);
    heroSliderTimer = null;
  }
  const slides = document.querySelectorAll("#pkHeroSlides .pk-hero-slide");
  const dots = document.querySelectorAll("#pkHeroDots .pk-hero-dot");
  const prevBtn = document.getElementById("pkHeroPrev");
  const nextBtn = document.getElementById("pkHeroNext");
  if (!slides.length) return;

  let current = 0;
  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));
  dots.forEach(dot => {
    dot.addEventListener("click", () => goTo(Number(dot.dataset.slide || 0)));
  });

  heroSliderTimer = setInterval(() => goTo(current + 1), 5000);
}

/* ========================================================
   ZERO-RELOAD SPA NAVIGATION & STEP-WISE BACK BUTTON
   ======================================================== */
function setupSpaNavigationAndHistory() {
  const menuToggle = document.getElementById("mobileToggle");
  const menuOverlay = document.getElementById("mobileMenuOverlay");
  const searchModal = document.getElementById("searchModal");

  function closeOverlaysOnly() {
    if (menuOverlay && menuOverlay.classList.contains("active")) {
      if (menuToggle) menuToggle.classList.remove("active");
      menuOverlay.classList.remove("active");
      document.body.classList.remove("no-scroll");
    }
    if (searchModal && searchModal.classList.contains("active")) {
      searchModal.classList.remove("active");
      document.body.classList.remove("no-scroll");
    }
  }

  // Push history state when opening mobile menu or search modal so Back button closes them first
  if (menuToggle && menuOverlay) {
    menuToggle.addEventListener("click", () => {
      if (menuOverlay.classList.contains("active")) {
        history.pushState({ kathaModal: "menu" }, "", window.location.href);
      }
    });
  }
  const searchOpenBtn = document.getElementById("headerSearchBtn");
  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener("click", () => {
      history.pushState({ kathaModal: "search" }, "", window.location.href);
    });
  }

  // Seed initial history guard so stepping back from subpages always stays smooth inside site
  if (!history.state || !history.state.kathaInit) {
    history.replaceState({ kathaInit: true, url: window.location.href }, "", window.location.href);
  }

  let heroIntervalCleared = false;
  async function navigateToUrl(targetUrl, pushState = true) {
    const urlObj = new URL(targetUrl, window.location.href);
    const currentObj = new URL(window.location.href);

    // If clicking the exact same page (e.g. Home -> Home), just close menu and scroll to top without reload
    const normalizePath = (p) => (p === "/" || p.endsWith("/index.html")) ? "/index.html" : p;
    if (normalizePath(urlObj.pathname) === normalizePath(currentObj.pathname) && urlObj.search === currentObj.search) {
      closeOverlaysOnly();
      if (urlObj.hash) {
        const el = document.querySelector(urlObj.hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    try {
      const res = await fetch(urlObj.href);
      if (!res.ok) throw new Error("Fetch failed");
      const htmlText = await res.text();
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const newMain = doc.querySelector("main");
      const curMain = document.querySelector("main");
      if (!newMain || !curMain) throw new Error("Missing <main>");

      closeOverlaysOnly();
      curMain.replaceWith(newMain);
      document.title = doc.title;

      const header = document.getElementById("siteHeader");
      if (header) {
        header.classList.remove("header-hidden", "header-solid");
        if (urlObj.pathname.endsWith("product.html")) {
          header.classList.add("header-solid");
        }
      }

      if (pushState) {
        history.pushState({ kathaInit: true, url: urlObj.href }, "", urlObj.href);
      }

      if (urlObj.hash) {
        const targetEl = document.querySelector(urlObj.hash);
        if (targetEl) targetEl.scrollIntoView({ behavior: "auto" });
        else window.scrollTo(0, 0);
      } else {
        window.scrollTo(0, 0);
      }

      // Re-initialize dynamic sections on the newly swapped <main>
      renderFeaturedProducts();
      setupWhatsAppLinks();
      setupProductDetailPage();
      setupCollectionTabs();
      if (!heroIntervalCleared) {
        setupHeroSlider();
        heroIntervalCleared = true;
      } else {
        setupHeroSlider();
      }
    } catch (err) {
      window.location.href = targetUrl;
    }
  }

  // Intercept internal .html links for zero-reload navigation
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
      if (href && href.startsWith("#")) closeOverlaysOnly();
      return;
    }
    if (link.target === "_blank") return;

    if (href.includes(".html") || href === "/") {
      e.preventDefault();
      navigateToUrl(link.href, true);
    }
  });

  // Handle browser / mobile hardware Back button step-by-step
  window.addEventListener("popstate", () => {
    // Step 1: Close open menu or search modal first if active
    if ((menuOverlay && menuOverlay.classList.contains("active")) ||
        (searchModal && searchModal.classList.contains("active"))) {
      closeOverlaysOnly();
      return;
    }
    // Step 2: Otherwise swap back cleanly to the previous page in history without full reload
    navigateToUrl(window.location.href, false);
  });
}
