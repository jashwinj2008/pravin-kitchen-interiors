/**
 * PRAVIN KITCHEN & INTERIORS — GLOBAL JAVASCRIPT
 * Handles shared functionalities: nav, mobile menu, dynamic quote modal, and scroll triggers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMICALLY INJECT PRE-FLIGHT ESTIMATOR MODAL
  injectQuoteModal();

  // 2. NAVBAR SCROLL EFFECT
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (nav) {
      nav.classList.toggle('is-scrolled', window.scrollY > 64);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. MOBILE MENU
  const ham = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  let isNavOpen = false;

  if (ham && mobileNav) {
    ham.addEventListener('click', () => {
      isNavOpen = !isNavOpen;
      ham.classList.toggle('open', isNavOpen);
      ham.setAttribute('aria-expanded', isNavOpen);
      mobileNav.classList.toggle('open', isNavOpen);
      document.body.style.overflow = isNavOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        isNavOpen = false;
        ham.classList.remove('open');
        ham.setAttribute('aria-expanded', false);
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 4. WIRE UP QUOTE MODAL TRIGGERS
  const quoteButtons = document.querySelectorAll('.nav-cta, .btn-quote-trigger, a[href="#quote"], a[href="contact.html?quote=true"]');
  const modal = document.getElementById('quoteModal');

  quoteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Prevent going to contact.html if we want to open the modal instead
      e.preventDefault();
      openQuoteModal();
    });
  });

  // Check URL query parameters for quote trigger (useful when coming from other pages)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('quote') === 'true') {
    setTimeout(openQuoteModal, 500);
  }

  // 5. ACCORDION (FAQ) - Shared logic if present
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', false);
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', true);
      }
    });
  });

  // 6. SMOOTH ANCHOR SCROLLER & DELAYED HASH LOAD
  // Handle smooth scroll on click for hash links on the same page
  document.querySelectorAll('a[href^="#"], a[href*="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#quote') return;

      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;
      const anchor = href.substring(hashIndex);

      const target = document.querySelector(anchor);
      if (target) {
        const pathNoHash = window.location.pathname.replace(/\/$/, "");
        const linkPath = link.pathname.replace(/\/$/, "");
        
        if (linkPath === "" || linkPath === pathNoHash || link.hostname === window.location.hostname) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, null, anchor);
        }
      }
    });
  });

  // Handle onload hash scroll to bypass layout shifts
  if (window.location.hash) {
    const targetHash = window.location.hash;
    window.addEventListener('load', () => {
      setTimeout(() => {
        const target = document.querySelector(targetHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150); // Safe cushion for dynamic assets/GSAP to settle
    });
  }
});

/* ============================================================
   ESTIMATOR MODAL INJECTION & LOGIC
============================================================ */
function injectQuoteModal() {
  if (document.getElementById('quoteModal')) return;

  const modalHtml = `
    <div class="qmodal" id="quoteModal" role="dialog" aria-modal="true" aria-labelledby="qmodal-title">
      <div class="qmodal-backdrop"></div>
      <div class="qmodal-container">
        <button class="qmodal-close" id="qmodalClose" aria-label="Close modal">
          <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        
        <div class="qmodal-steps">
          <!-- Step 1: Space selection -->
          <div class="qmodal-step active" data-step="1">
            <span class="qmodal-eyebrow">Step 1 of 3</span>
            <h3 id="qmodal-title" class="qmodal-title">Which space are we transforming?</h3>
            <div class="qmodal-grid">
              <button class="qmodal-card" data-val="kitchen">
                <span class="qmodal-card-icon">🍳</span>
                <span class="qmodal-card-label">Modular Kitchen</span>
              </button>
              <button class="qmodal-card" data-val="living">
                <span class="qmodal-card-icon">🛋️</span>
                <span class="qmodal-card-label">Living Room</span>
              </button>
              <button class="qmodal-card" data-val="bedroom">
                <span class="qmodal-card-icon">🛏️</span>
                <span class="qmodal-card-label">Bedroom Suite</span>
              </button>
              <button class="qmodal-card" data-val="full-home">
                <span class="qmodal-card-icon">🏡</span>
                <span class="qmodal-card-label">Full Home Interiors</span>
              </button>
            </div>
            <div class="qmodal-actions">
              <button class="btn btn-primary qmodal-next" disabled>Next Step</button>
            </div>
          </div>

          <!-- Step 2: Quality Tier -->
          <div class="qmodal-step" data-step="2">
            <span class="qmodal-eyebrow">Step 2 of 3</span>
            <h3 class="qmodal-title">Select your preferred material standard</h3>
            <div class="qmodal-grid">
              <button class="qmodal-card" data-val="premium">
                <span class="qmodal-card-tag">Premium</span>
                <span class="qmodal-card-desc">BWR Marine Plywood, branded hardware, clean matte laminates.</span>
              </button>
              <button class="qmodal-card" data-val="luxury">
                <span class="qmodal-card-tag">Luxury</span>
                <span class="qmodal-card-desc">German hardware (Hafele/Blum), acrylic/PU finishes, quartz stone.</span>
              </button>
              <button class="qmodal-card" data-val="bespoke">
                <span class="qmodal-card-tag">Bespoke</span>
                <span class="qmodal-card-desc">Veneer styling, Italian marble features, custom-crafted details.</span>
              </button>
            </div>
            <div class="qmodal-actions">
              <button class="btn btn-ghost-dark qmodal-prev">Back</button>
              <button class="btn btn-primary qmodal-next" disabled>Next Step</button>
            </div>
          </div>

          <!-- Step 3: Contact Info -->
          <div class="qmodal-step" data-step="3">
            <span class="qmodal-eyebrow">Step 3 of 3</span>
            <h3 class="qmodal-title">Where should we send your estimate?</h3>
            <form id="qmodalForm">
              <div class="qmodal-field">
                <label class="qmodal-label">Your Name</label>
                <input type="text" id="qName" class="qmodal-input" placeholder="e.g. Suresh Kumar" required>
              </div>
              <div class="qmodal-field">
                <label class="qmodal-label">Phone Number</label>
                <input type="tel" id="qPhone" class="qmodal-input" placeholder="e.g. +91 98765 43210" required>
              </div>
              <div class="qmodal-field">
                <label class="qmodal-label">Email Address</label>
                <input type="email" id="qEmail" class="qmodal-input" placeholder="e.g. suresh@example.com" required>
              </div>
              <div class="qmodal-actions">
                <button type="button" class="btn btn-ghost-dark qmodal-prev">Back</button>
                <button type="submit" class="btn btn-primary">Generate Quote</button>
              </div>
            </form>
          </div>

          <!-- Success State -->
          <div class="qmodal-step" data-step="success">
            <span class="qmodal-success-icon">✓</span>
            <h3 class="qmodal-title">Estimate Request Received</h3>
            <p class="qmodal-success-desc">Pravin & our senior designers have received your preferences. We will call you within 24 hours to present a customized initial estimate and plan.</p>
            <div class="qmodal-actions" style="justify-content: center;">
              <button class="btn btn-primary" id="qmodalFinish">Close Window</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Inject into body
  const div = document.createElement('div');
  div.innerHTML = modalHtml;
  document.body.appendChild(div.firstElementChild);

  // Styling for the modal (glassmorphism design matching tokens.css)
  const styles = `
    .qmodal {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .qmodal.open { display: flex; }
    .qmodal-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(8, 22, 12, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .qmodal-container {
      position: relative;
      background: var(--color-surface-base);
      max-width: 600px;
      width: 100%;
      padding: 48px;
      border-radius: var(--card-radius);
      box-shadow: var(--shadow-card-hover);
      z-index: 2;
    }
    .qmodal-close {
      position: absolute;
      top: 24px; right: 24px;
      width: 36px; height: 36px;
      border-radius: 50%;
      border: 1px solid var(--color-border-base);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      transition: background var(--transition-fast);
    }
    .qmodal-close:hover { background: var(--color-brand-pale); }
    .qmodal-close svg { width: 14px; height: 14px; stroke: var(--color-brand-primary); fill: none; stroke-width: 2.5; }
    
    .qmodal-step { display: none; }
    .qmodal-step.active { display: block; }
    
    .qmodal-eyebrow {
      font-family: var(--font-sans);
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-brand-accent);
      display: block;
      margin-bottom: 12px;
    }
    .qmodal-title {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 400;
      color: var(--color-text-primary);
      margin-bottom: 28px;
      line-height: 1.15;
    }
    
    .qmodal-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 32px;
    }
    .qmodal-step[data-step="2"] .qmodal-grid {
      grid-template-columns: 1fr;
    }
    
    .qmodal-card {
      background: var(--color-surface-warm);
      border: 1px solid var(--color-border-base);
      border-radius: var(--card-radius);
      padding: 24px;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: all var(--transition-fast);
      cursor: pointer;
    }
    .qmodal-card:hover {
      border-color: var(--color-brand-primary);
      background: var(--color-surface-base);
    }
    .qmodal-card.selected {
      border-color: var(--color-brand-primary);
      background: var(--color-brand-pale);
      box-shadow: 0 0 0 1px var(--color-brand-primary);
    }
    .qmodal-card-icon { font-size: 2rem; }
    .qmodal-card-label { font-family: var(--font-sans); font-size: 0.85rem; font-weight: 600; color: var(--color-text-primary); }
    
    .qmodal-card-tag { font-family: var(--font-sans); font-size: 0.9rem; font-weight: 700; color: var(--color-brand-primary); }
    .qmodal-card-desc { font-size: 0.8rem; color: var(--color-text-secondary); line-height: 1.5; }
    
    .qmodal-field { margin-bottom: 20px; }
    .qmodal-label { display: block; font-family: var(--font-sans); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px; color: var(--color-text-primary); }
    .qmodal-input {
      width: 100%;
      padding: 14px 18px;
      border: 1px solid var(--color-border-base);
      background: var(--color-surface-warm);
      border-radius: var(--card-radius);
      outline: none;
      font-family: var(--font-body);
      font-size: 0.9rem;
      transition: all var(--transition-fast);
    }
    .qmodal-input:focus { border-color: var(--color-brand-primary); background: var(--color-surface-base); }
    
    .qmodal-actions { display: flex; gap: 12px; justify-content: flex-end; }
    
    .qmodal-success-icon {
      width: 64px; height: 64px;
      background: var(--color-brand-pale);
      color: var(--color-brand-primary);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.8rem; font-weight: 700;
      margin: 0 auto 24px;
    }
    .qmodal-success-desc { text-align: center; font-size: 0.95rem; color: var(--color-text-secondary); line-height: 1.7; margin-bottom: 32px; }

    @media (max-width: 600px) {
      .qmodal-container { padding: 32px 24px; }
      .qmodal-grid { grid-template-columns: 1fr; }
      .qmodal-title { font-size: 1.8rem; }
    }
  `;

  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);

  // Setup modal interactive states
  setupModalLogic();
}

function openQuoteModal() {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    resetModal();
  }
}

function closeQuoteModal() {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function resetModal() {
  const steps = document.querySelectorAll('.qmodal-step');
  steps.forEach(s => s.classList.remove('active'));
  document.querySelector('.qmodal-step[data-step="1"]').classList.add('active');

  const cards = document.querySelectorAll('.qmodal-card');
  cards.forEach(c => c.classList.remove('selected'));

  const nextBtns = document.querySelectorAll('.qmodal-next');
  nextBtns.forEach(btn => btn.setAttribute('disabled', 'true'));

  const form = document.getElementById('qmodalForm');
  if (form) form.reset();
}

function setupModalLogic() {
  const modal = document.getElementById('quoteModal');
  const closeBtn = document.getElementById('qmodalClose');
  const backdrop = modal.querySelector('.qmodal-backdrop');

  closeBtn.addEventListener('click', closeQuoteModal);
  backdrop.addEventListener('click', closeQuoteModal);

  let selection = { space: null, quality: null };

  // Step 1 logic
  const step1 = modal.querySelector('.qmodal-step[data-step="1"]');
  const step1Cards = step1.querySelectorAll('.qmodal-card');
  const step1Next = step1.querySelector('.qmodal-next');

  step1Cards.forEach(c => {
    c.addEventListener('click', () => {
      step1Cards.forEach(x => x.classList.remove('selected'));
      c.classList.add('selected');
      selection.space = c.dataset.val;
      step1Next.removeAttribute('disabled');
    });
  });

  step1Next.addEventListener('click', () => {
    step1.classList.remove('active');
    modal.querySelector('.qmodal-step[data-step="2"]').classList.add('active');
  });

  // Step 2 logic
  const step2 = modal.querySelector('.qmodal-step[data-step="2"]');
  const step2Cards = step2.querySelectorAll('.qmodal-card');
  const step2Next = step2.querySelector('.qmodal-next');
  const step2Prev = step2.querySelector('.qmodal-prev');

  step2Cards.forEach(c => {
    c.addEventListener('click', () => {
      step2Cards.forEach(x => x.classList.remove('selected'));
      c.classList.add('selected');
      selection.quality = c.dataset.val;
      step2Next.removeAttribute('disabled');
    });
  });

  step2Next.addEventListener('click', () => {
    step2.classList.remove('active');
    modal.querySelector('.qmodal-step[data-step="3"]').classList.add('active');
  });

  step2Prev.addEventListener('click', () => {
    step2.classList.remove('active');
    step1.classList.add('active');
  });

  // Step 3 logic
  const step3 = modal.querySelector('.qmodal-step[data-step="3"]');
  const step3Prev = step3.querySelector('.qmodal-prev');
  const form = document.getElementById('qmodalForm');

  step3Prev.addEventListener('click', () => {
    step3.classList.remove('active');
    step2.classList.add('active');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    step3.classList.remove('active');
    modal.querySelector('.qmodal-step[data-step="success"]').classList.add('active');
  });

  // Finish logic
  document.getElementById('qmodalFinish').addEventListener('click', closeQuoteModal);
}
