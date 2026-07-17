// ---------- mobile nav toggle ----------
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// ---------- product data ----------
const PRODUCTS = [
  { id: 1, name: 'Classic Cotton Shirt', category: 'Men', price: 1499,
    img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Urban Street Hoodie', category: 'Men', price: 1899,
    img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Premium Oversized T-Shirt', category: 'Men', price: 999,
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Elegant Floral Dress', category: 'Women', price: 2299,
    img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop' },
  { id: 5, name: 'Tailored Denim Jacket', category: 'Men', price: 2599,
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop' },
  { id: 6, name: 'Silk Wrap Blouse', category: 'Women', price: 1799,
    img: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=800&auto=format&fit=crop' },
  { id: 7, name: 'Relaxed Linen Trousers', category: 'Women', price: 1699,
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop' },
  { id: 8, name: 'Everyday Knit Sweater', category: 'Unisex', price: 2099,
    img: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop' },
];

// ---------- collections page rendering ----------
const grid = document.querySelector('[data-grid]');
if (grid) {
  const searchInput = document.querySelector('[data-search]');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const emptyState = document.querySelector('[data-empty]');
  let activeFilter = 'All';

  function money(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  function render() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const items = PRODUCTS.filter(p => {
      const matchesQuery = p.name.toLowerCase().includes(q);
      const matchesFilter = activeFilter === 'All' || p.category === activeFilter;
      return matchesQuery && matchesFilter;
    });

    grid.innerHTML = items.map(p => `
      <article class="card">
        <div class="card__media">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="card__tag">New</span>
        </div>
        <div class="card__body">
          <p class="card__cat">${p.category}</p>
          <h3 class="card__name">${p.name}</h3>
          <div class="card__row">
            <span class="card__price">${money(p.price)}</span>
            <button class="card__add" aria-label="Add ${p.name} to bag">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </button>
          </div>
        </div>
      </article>
    `).join('');

    if (emptyState) emptyState.classList.toggle('is-visible', items.length === 0);
  }

  searchInput?.addEventListener('input', render);
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      render();
    });
  });

  render();
}

// ---------- contact form ----------
const form = document.querySelector('[data-contact-form]');
if (form) {
  const status = document.querySelector('[data-form-status]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field before sending.';
      status.classList.remove('ok');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'That email address doesn\'t look right.';
      status.classList.remove('ok');
      return;
    }

    status.textContent = `Thanks ${name.split(' ')[0]}, your message is on its way. We'll reply to ${email} soon.`;
    status.classList.add('ok');
    form.reset();
  });
}