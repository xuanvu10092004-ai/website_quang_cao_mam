/**
 * ============================================================
 *  APP.JS – Logic render sản phẩm và tương tác trang
 *  Yêu cầu: data.js phải được load trước file này (xem index.html)
 * ============================================================
 */


/* ============================================================
   TIỆN ÍCH
   ============================================================ */

/**
 * Định dạng số tiền theo chuẩn Việt Nam (ví dụ: 100.000đ)
 * @param {number} amount - Số tiền nguyên
 * @returns {string}
 */
function formatVND(amount) {
  return amount.toLocaleString('vi-VN') + 'đ';
}

/**
 * Lấy link Zalo từ cấu hình CONTACT trong data.js
 * Zalo chưa hỗ trợ pre-fill tin nhắn qua deeplink công khai,
 * nên link dẫn thẳng vào trang Zalo cá nhân.
 * @returns {string}
 */
function getZaloLink() {
  return CONTACT.zaloLink;
}


/* ============================================================
   RENDER SẢN PHẨM
   ============================================================ */

/**
 * Render phần ảnh của thẻ sản phẩm.
 * Nếu có ảnh thật → hiện ảnh.
 * Nếu ảnh lỗi / chưa có → hiện placeholder với hình vẽ chai SVG.
 * @param {Object} product - Dữ liệu sản phẩm từ PRODUCTS
 * @returns {string} HTML string
 */
function renderCardVisual(product) {
  // Hình vẽ chai mắm đơn giản bằng SVG – placeholder khi chưa có ảnh thật
  const bottleSVG = `
    <svg class="placeholder-bottle" width="80" height="130" viewBox="0 0 80 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Nắp chai -->
      <rect x="30" y="4" width="20" height="10" rx="2" fill="#98724D" opacity="0.5"/>
      <!-- Cổ chai -->
      <rect x="33" y="14" width="14" height="16" rx="2" fill="#98724D" opacity="0.35"/>
      <!-- Thân chai -->
      <path d="M20 34 Q16 42 16 58 L16 104 Q16 114 24 116 L56 116 Q64 114 64 104 L64 58 Q64 42 60 34 Z"
            fill="#C58B32" opacity="0.2" stroke="#98724D" stroke-width="1.2" stroke-opacity="0.4"/>
      <!-- Nhãn trên chai -->
      <rect x="22" y="60" width="36" height="38" rx="2" fill="#98724D" opacity="0.12"/>
      <!-- Đường kẻ nhãn -->
      <line x1="26" y1="72" x2="54" y2="72" stroke="#98724D" stroke-width="0.8" stroke-opacity="0.3"/>
      <line x1="26" y1="80" x2="54" y2="80" stroke="#98724D" stroke-width="0.8" stroke-opacity="0.3"/>
      <line x1="26" y1="88" x2="45" y2="88" stroke="#98724D" stroke-width="0.8" stroke-opacity="0.3"/>
    </svg>`;

  return `
    <div class="card-visual">
      <img
        src="${product.image}"
        alt="Ảnh sản phẩm ${product.name}"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <!-- Khung giữ chỗ – hiện khi ảnh chưa có hoặc bị lỗi -->
      <div class="card-placeholder" style="display:none; position:absolute; inset:0;">
        ${bottleSVG}
        <span class="placeholder-hint">Ảnh sản phẩm<br/>sắp cập nhật</span>
      </div>
    </div>`;
}

/**
 * Render nhãn góc badge (Phổ biến / Ngon nhất / ...).
 * Trả về chuỗi rỗng nếu badge không có.
 * @param {string} badge
 * @returns {string} HTML string
 */
function renderBadge(badge) {
  if (!badge) return '';
  return `<span class="product-badge" aria-label="Nhãn: ${badge}">${badge}</span>`;
}

/**
 * Render danh sách đặc điểm sản phẩm (gạch đầu dòng).
 * @param {string[]} details
 * @returns {string} HTML string
 */
function renderFeatures(details) {
  return details.map(d => `<li>${d}</li>`).join('');
}

/**
 * Render một thẻ sản phẩm hoàn chỉnh.
 * Thẻ gồm: ảnh (trái/trên), giá, tên, mô tả, đặc điểm, nút Zalo.
 * @param {Object} product - Dữ liệu sản phẩm
 * @returns {string} HTML string
 */
function renderProductCard(product) {
  return `
    <article class="product-card" role="listitem" aria-label="Sản phẩm: ${product.name}">

      ${renderBadge(product.badge)}
      ${renderCardVisual(product)}

      <!-- Thông tin sản phẩm -->
      <div class="card-body">

        <!-- Giá tiền – hiển thị nổi bật nhất -->
        <div>
          <div class="card-price">${formatVND(product.price)}</div>
          <div class="card-price-unit">/ chai · 1 lít (1.000 ml)</div>
        </div>

        <!-- Tên sản phẩm -->
        <h3 class="card-name">${product.name}</h3>

        <!-- Mô tả ngắn -->
        <p class="card-desc">${product.desc}</p>

        <!-- Danh sách đặc điểm -->
        <ul class="card-features" aria-label="Đặc điểm sản phẩm">
          ${renderFeatures(product.detail)}
        </ul>

        <!-- Nút nhắn Zalo hỏi mua – nằm dưới cùng card -->
        <a
          href="${getZaloLink()}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-ask-zalo"
          aria-label="Nhắn Zalo hỏi mua ${product.name}"
        >Nhắn Zalo hỏi mua</a>

      </div>
    </article>`;
}

/**
 * Render toàn bộ danh sách sản phẩm vào lưới #products-grid.
 * Dữ liệu đọc từ mảng PRODUCTS trong data.js.
 */
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // Xử lý khi không có sản phẩm nào
  if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) {
    grid.innerHTML = `<p class="noscript-msg">Chưa có sản phẩm. Thêm vào mảng PRODUCTS trong data.js.</p>`;
    return;
  }

  grid.innerHTML = PRODUCTS.map(renderProductCard).join('');
}


/* ============================================================
   NAVBAR – STICKY & HAMBURGER MENU
   ============================================================ */

/**
 * Khởi tạo navbar:
 * - Thêm class .scrolled khi cuộn xuống (tạo shadow)
 * - Toggle menu mobile khi click nút hamburger
 * - Đánh dấu nav-link active theo section đang xem (IntersectionObserver)
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navbar) return;

  // Thêm shadow khi cuộn xuống khỏi top
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Mở/đóng menu mobile khi nhấn hamburger
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);

      // Animation 3 thanh → X khi mở
      toggle.classList.toggle('open', isOpen);
    });

    // Đóng menu khi click vào một mục
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Đóng menu khi click ngoài
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Đánh dấu active link theo section đang xem
  const sections = document.querySelectorAll('section[id]');

  if (sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach(s => observer.observe(s));
  }
}


/* ============================================================
   HERO – HIỆU ỨNG TẢI ẢNH
   ============================================================ */

/**
 * Thêm class .loaded cho hero khi ảnh nền đã sẵn sàng,
 * kích hoạt animation scale nhẹ.
 */
function initHero() {
  const hero = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  if (!hero || !heroBg) return;

  // Lấy URL ảnh từ CSS background-image
  const bgStyle = window.getComputedStyle(heroBg).backgroundImage;
  const urlMatch = bgStyle.match(/url\(['"]?(.+?)['"]?\)/);

  if (urlMatch && urlMatch[1]) {
    const img = new Image();
    img.onload = () => hero.classList.add('loaded');
    img.onerror = () => hero.classList.add('loaded'); // vẫn remove scale dù ảnh lỗi
    img.src = urlMatch[1];
  } else {
    // Không có ảnh → vẫn thêm loaded để layout không bị kẹt
    hero.classList.add('loaded');
  }
}


/* ============================================================
   SCROLL REVEAL – Hiện từng phần khi người dùng lướt tới
   ============================================================ */

function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll('main > section'))
    .filter(section => section.id !== 'hero');

  if (targets.length === 0) return;

  targets.forEach(section => {
    section.classList.add('scroll-reveal');

    const revealItems = section.querySelectorAll(`
      .section-label, .section-title, .title-rule, .story-text, .heritage-story, .heritage-process,
      .story-values, .quality-grid, .products-intro, .products-note, .products-grid,
      .proof-wholesale, .proof-feedback, .values-inner, .contact-inner
    `);

    revealItems.forEach((item, index) => {
      item.classList.add('scroll-item');
      item.style.setProperty('--item-delay', `${Math.min(index, 6) * 70}ms`);
    });
  });

  // Trình duyệt cũ không có IntersectionObserver: hiện nội dung bình thường.
  if (!('IntersectionObserver' in window)) {
    targets.forEach(section => section.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -12% 0px',
    threshold: 0.12
  });

  targets.forEach(section => observer.observe(section));
}


/* ============================================================
   SCROLL-TO-TOP
   ============================================================ */

/**
 * Hiện nút cuộn lên đầu trang khi đã cuộn xuống > 400px.
 */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   INJECT THÔNG TIN LIÊN HỆ
   Điền href động từ CONTACT trong data.js
   ============================================================ */

/**
 * Gắn href cho tất cả phần tử có data-contact:
 *   data-contact="call"     → tel:0943...
 *   data-contact="zalo"     → https://zalo.me/...
 *   data-contact="facebook" → https://facebook.com/...
 */
function injectContactInfo() {
  document.querySelectorAll('[data-contact="call"]')
    .forEach(el => { el.href = `tel:${CONTACT.phone}`; });

  document.querySelectorAll('[data-contact="zalo"]')
    .forEach(el => { el.href = CONTACT.zaloLink; });

  document.querySelectorAll('[data-contact="facebook"]')
    .forEach(el => { el.href = CONTACT.facebookLink; });
}


/* ============================================================
   LIGHTBOX – PHÓNG TO ẢNH KHI NHẤN
   ============================================================ */

/**
 * Khởi tạo lightbox cho các ảnh có class .js-zoomable:
 * - Nhấn vào ảnh → mở lightbox hiển thị ảnh rõ nét
 * - Nhấn nút đóng, nhấn nền tối hoặc phím Escape → đóng lightbox
 */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');
  const zoomables = document.querySelectorAll('.js-zoomable');

  if (!lightbox || !lightboxImg || zoomables.length === 0) return;

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxImg.alt = '';
  }

  zoomables.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  // Nhấn ra ngoài ảnh (vào nền tối) để đóng
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Nhấn phím Escape để đóng
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}


/* ============================================================
   KHỞI ĐỘNG ỨNG DỤNG
   Chạy sau khi DOM đã sẵn sàng
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();    // 1. Render danh sách sản phẩm
  initNavbar();        // 2. Navbar sticky + hamburger + active link
  initHero();          // 3. Hero animation khi ảnh tải xong
  initScrollReveal();  // 4. Hiện section khi lướt tới
  initLightbox();      // 5. Phóng to ảnh đóng thùng & tin nhắn khách hàng
  initScrollTop();     // 6. Nút cuộn lên đầu trang
  injectContactInfo(); // 7. Điền link điện thoại / Zalo / Facebook
});
