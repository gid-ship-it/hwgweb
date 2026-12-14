// =========================================================================
// RENDER FUNCTIONS & INTERACTIVITY
// =========================================================================
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky Navbar Scroll Behavior
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('hidden');
  mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
});
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Render Safari Packages Grid
const packagesGrid = document.getElementById('packages-grid');
function renderPackages(filter = 'All') {
  const filtered = filter === 'All'
    ? SAFARI_PACKAGES
    : SAFARI_PACKAGES.filter(pkg => pkg.country === filter);

  packagesGrid.innerHTML = filtered.map(pkg => `
    <article class="pkg-card">
      <div class="pkg-media">
        <img src="${pkg.image}" alt="${pkg.title}" loading="lazy" />
        <div class="pkg-media-gradient"></div>
        <div class="pkg-badges">
          <span class="badge-country">${pkg.country}</span>
          <span class="badge-duration">${pkg.duration}</span>
        </div>
        ${pkg.price ? `<span class="pkg-price-tag">${pkg.price}</span>` : ''}
      </div>

      <div class="pkg-body">
        <div>
          <p class="pkg-route">${pkg.route}</p>
          <h3 class="pkg-title">${pkg.title}</h3>
          <p class="pkg-summary">${pkg.summary}</p>
        </div>

        <div class="pkg-footer">
          <button type="button" onclick="openPackageModal('${pkg.id}')" class="btn-itinerary">
            View Full Itinerary (${pkg.days.length} Days)
          </button>
          <button type="button" onclick="inquirePackage('${pkg.title.replace(/'/g, "\\'")}', '${pkg.country}')" title="Customize this safari" aria-label="Customize ${pkg.title}" class="btn-quick-inquire">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// Filter Buttons Logic
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPackages(btn.dataset.filter);
  });
});

// Jump to Destination Filter from Hero or Destination Cards
function jumpToDestination(country) {
  const targetBtn = document.querySelector(`.filter-btn[data-filter="${country}"]`);
  if (targetBtn) targetBtn.click();
  document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
}

// Open Full Itinerary Modal
const modal = document.getElementById('itinerary-modal');
function openPackageModal(id) {
  const pkg = SAFARI_PACKAGES.find(p => p.id === id);
  if (!pkg) return;

  document.getElementById('modal-img').src = pkg.image;
  document.getElementById('modal-img').alt = pkg.title;
  document.getElementById('modal-country').textContent = pkg.country;
  document.getElementById('modal-duration').textContent = pkg.duration;
  document.getElementById('modal-title').textContent = pkg.title;
  document.getElementById('modal-subtitle').textContent = pkg.route;

  const priceBadge = document.getElementById('modal-price');
  if (pkg.price) {
    priceBadge.textContent = pkg.price;
    priceBadge.classList.remove('hidden');
  } else {
    priceBadge.classList.add('hidden');
  }

  const overviewEl = document.getElementById('modal-overview');
  if (pkg.overview) {
    overviewEl.textContent = pkg.overview;
    overviewEl.classList.remove('hidden');
  } else {
    overviewEl.classList.add('hidden');
  }

  document.getElementById('modal-days').innerHTML = pkg.days.map(day => `
    <div class="timeline-item">
      <span class="timeline-dot"></span>
      <h5 class="timeline-day-title">${day.dayTitle}</h5>
      <div class="timeline-paragraphs">
        ${day.description.map(p => `<p>${p}</p>`).join('')}
      </div>
      ${(day.mealPlan || day.accommodation) ? `
        <div class="timeline-tags">
          ${day.mealPlan ? `<span class="tag-meal">Meal Plan: ${day.mealPlan}</span>` : ''}
          ${day.accommodation ? `<span class="tag-lodge">Accommodation: ${day.accommodation}</span>` : ''}
        </div>
      ` : ''}
    </div>
  `).join('');

  document.getElementById('modal-inclusions').innerHTML = pkg.inclusions.map(item => `<li>${item}</li>`).join('');
  document.getElementById('modal-exclusions').innerHTML = pkg.exclusions.map(item => `<li>${item}</li>`).join('');

  const notesBox = document.getElementById('modal-notes-box');
  if (pkg.notes && pkg.notes.length) {
    document.getElementById('modal-notes').innerHTML = pkg.notes.map(n => `<li>${n}</li>`).join('');
    notesBox.classList.remove('hidden');
  } else {
    notesBox.classList.add('hidden');
  }

  document.getElementById('modal-book-btn').onclick = () => {
    closeModal();
    inquirePackage(pkg.title, pkg.country);
  };

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

// Render All 13 Nairobi Excursions
document.getElementById('nairobi-grid').innerHTML = NAIROBI_EXCURSIONS.map(exc => `
  <article class="exc-card">
    <div>
      <div class="exc-top">
        <span class="exc-num">${exc.num}</span>
        <span class="exc-price">${exc.cost} / person</span>
      </div>
      <h3 class="exc-title">${exc.title}</h3>
      <p class="exc-desc">${exc.description}</p>
    </div>

    <div class="exc-footer">
      <div class="exc-meta">
        <p><strong>Inclusions:</strong> ${exc.inclusions}</p>
        <p><strong>Group Size:</strong> ${exc.minPax}</p>
      </div>
      <button type="button" onclick="inquirePackage('${exc.title.replace(/'/g, "\\'")} (Nairobi Day Tour)', 'Kenya')" class="btn-exc-book">
        Book This Experience
      </button>
    </div>
  </article>
`).join('');

// Render All 20 Services
document.getElementById('services-grid').innerHTML = OUR_SERVICES.map((service, idx) => `
  <div onclick="inquirePackage('${service}', 'Suggest a Destination')" class="service-item" role="button" tabindex="0">
    <div class="service-num">${String(idx + 1).padStart(2, '0')}</div>
    <span class="service-name">${service}</span>
  </div>
`).join('');

// Pre-fill Custom Trip Inquiry Form & Scroll smoothly
function inquirePackage(packageName, country) {
  const pkgInput = document.getElementById('packageType');
  pkgInput.value = packageName;

  document.querySelectorAll('input[name="destinations"]').forEach(cb => {
    if (cb.value === country) cb.checked = true;
  });

  document.getElementById('custom-trip').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => pkgInput.focus(), 600);
}

// Custom Package Form Submission Handler -> sends the inquiry to WhatsApp
const WHATSAPP_NUMBER = '254748035242'; // +254 748 035 242 (international format, digits only)
const customForm = document.getElementById('custom-package-form');
const confirmationBox = document.getElementById('form-confirmation');
const summaryEl = document.getElementById('submission-summary');
const whatsappBtn = document.getElementById('whatsapp-send-btn');

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

customForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(customForm);
  const selectedDests = formData.getAll('destinations');
  const destinationsText = selectedDests.length ? selectedDests.join(', ') : 'Open to suggestions';
  const currency = formData.get('currency');
  const budgetAmt = formData.get('budgetAmount') || 'Undecided';
  const budgetText = currency === 'Undecided' ? 'Undecided' : `${currency} ${budgetAmt}`;

  const summary = [
    `HERE WE GO JOURNEYS — CUSTOM JOURNEY REQUEST`,
    `----------------------------------------------------`,
    `Full Name: ${formData.get('fullName')}`,
    `Contact Method: ${formData.get('contactMethod')}`,
    `Destinations: ${destinationsText}`,
    `Preferred Dates / Period: ${formData.get('travelDates')}`,
    `Travelers & Children's Ages: ${formData.get('travelers')}`,
    `Requested Tour / Package Type: ${formData.get('packageType') || 'Custom Safari / Tour'}`,
    `Estimated Budget & Currency: ${budgetText}`,
    `Accommodation & Transport Preferences: ${formData.get('preferences') || 'Flexible'}`,
    `Important Activities & Special Requirements: ${formData.get('specialRequirements') || 'None specified'}`
  ].join('\n');

  const waUrl = buildWhatsAppUrl(summary);
  whatsappBtn.href = waUrl;

  summaryEl.textContent = summary;
  customForm.classList.add('hidden');
  confirmationBox.classList.remove('hidden');
  confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Open WhatsApp with the inquiry pre-filled. If the browser blocks the new tab,
  // the "Send via WhatsApp" button in the confirmation panel does the same thing.
  window.open(waUrl, '_blank', 'noopener');
});

function copyInquirySummary() {
  const text = summaryEl.textContent;
  const tempTextArea = document.createElement('textarea');
  tempTextArea.value = text;
  document.body.appendChild(tempTextArea);
  tempTextArea.select();
  document.execCommand('copy');
  document.body.removeChild(tempTextArea);

  const toast = document.getElementById('copy-toast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function resetCustomForm() {
  confirmationBox.classList.add('hidden');
  customForm.classList.remove('hidden');
}

// Initial Render
renderPackages('All');
