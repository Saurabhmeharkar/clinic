/* =====================================================================
   1. CLINIC CONFIGURATION: edit this block to update the website.

   - The website is in English. Only the rate card is shown in three
     languages, so service names and charges have en, hi and mr text.
   - Everything below is a PLACEHOLDER until you replace it.
   - When all details are real, set showPlaceholderNotice to false.
     That hides the preview bar at the top.
   ===================================================================== */
const CONFIG = {
  showPlaceholderNotice: true,

  clinicName: 'Shree Arogya Clinic',                // PLACEHOLDER
  tagline: 'Care, with time to listen',
  logo: 'assets/icons/logo.svg',

  doctor: {
    name: 'Dr. Aarav Deshpande',                   // PLACEHOLDER
    photo: 'assets/images/doctor.webp',            // PLACEHOLDER (stock photo)
    qualifications: 'MBBS, MD (General Medicine)',            // PLACEHOLDER
    specialization: 'General Physician',  // PLACEHOLDER
    registration: 'MMC-0000-00000',      // PLACEHOLDER
    experienceYears: 12,                           // PLACEHOLDER. Use null to hide the number.
    intro: 'Dr. Deshpande looks after adults and families, with a focus on everyday illness, diabetes and blood pressure. Consultations are unhurried and explained in English, Hindi or Marathi.', // PLACEHOLDER
    expertise: [                                   // PLACEHOLDER
      'General medicine',
      'Preventive care',
      'Diabetes care',
      'Blood pressure',
      'Family health'
    ]
  },

  phone: '+91 00000 00000',                        // PLACEHOLDER
  whatsapp: '910000000000',                        // PLACEHOLDER: country code + number, digits only
  email: 'hello@example.com',                      // PLACEHOLDER
  address: 'Shop / Building, Street, Area, City, State 000000', // PLACEHOLDER

  // Link opened by "Get Directions". Leave '' to search Google Maps for the address.
  googleMapsUrl: '',
  // Google Maps > Share > Embed a map: paste only the src="..." address. Leave '' for the illustrated panel.
  googleMapsEmbedUrl: '',

  // PLACEHOLDER timings, 24-hour clock. Use null for a session that does not run.
  // A day with both sessions null is the weekly holiday.
  timings: {
    timeZone: 'Asia/Kolkata',
    days: {
      1: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] }, // Monday
      2: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] },
      3: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] },
      4: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] },
      5: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] },
      6: { morning: ['10:00', '13:00'], evening: ['17:00', '20:30'] }, // Saturday
      0: { morning: null, evening: null }                              // Sunday
    }
  },

  /* SERVICES: copy a block, change it, and it appears in the grid
     and footer. The hi and mr names are used in the rate card.
     `icon` is any symbol id from index.html without "i-".
     `featured: true` makes a double-width card. `image` may be ''. */
  services: [
    {
      id: 'consultation', icon: 'stethoscope', image: 'assets/images/service-consultation.webp', featured: true,
      name: { en: 'General Consultation', hi: 'सामान्य परामर्श', mr: 'सामान्य तपासणी व सल्ला' },
      desc: 'A thorough, unhurried check for fever, infections, aches and any new symptom that worries you.',
      includes: ['Discussion of symptoms and history', 'Physical examination', 'Treatment plan explained in your language']
    },
    {
      id: 'checkup', icon: 'clipboard', image: 'assets/images/service-checkup.webp',
      name: { en: 'Preventive Health Check-up', hi: 'निवारक स्वास्थ्य जाँच', mr: 'प्रतिबंधात्मक आरोग्य तपासणी' },
      desc: 'Regular check-ups that help you notice changes early.',
      includes: ['Weight, blood pressure and general examination', 'Advice on which tests suit your age', 'Review of your reports']
    },
    {
      id: 'chronic', icon: 'drop', image: 'assets/images/service-chronic.webp',
      name: { en: 'Diabetes & BP Care', hi: 'मधुमेह और बीपी की देखभाल', mr: 'मधुमेह व रक्तदाब उपचार' },
      desc: 'Steady follow-up for conditions you live with every day.',
      includes: ['Sugar and blood pressure review', 'Medicine review', 'Food and lifestyle guidance']
    },
    {
      id: 'ecg', icon: 'pulse', image: 'assets/images/service-ecg.webp',
      name: { en: 'ECG & Heart Screening', hi: 'ईसीजी और हृदय जाँच', mr: 'ईसीजी व हृदय तपासणी' },
      desc: 'A quick, painless recording of your heart’s rhythm.',
      includes: ['Resting ECG', 'Explanation of the result', 'Referral to a specialist when needed']
    },
    {
      id: 'lab', icon: 'flask', image: 'assets/images/service-lab.webp',
      name: { en: 'Lab Sample Collection', hi: 'लैब सैंपल संग्रह', mr: 'रक्त व लघवी नमुना संकलन' },
      desc: 'Blood and urine samples taken here, reports reviewed with you.',
      includes: ['Sample collection at the clinic', 'Guidance on fasting before a test', 'Report review with the doctor']
    },
    {
      id: 'vaccination', icon: 'syringe', image: 'assets/images/service-vaccination.webp',
      name: { en: 'Vaccination', hi: 'टीकाकरण', mr: 'लसीकरण' },
      desc: 'Routine and seasonal vaccines for adults and children.',
      includes: ['Review of your vaccination record', 'Vaccination and short observation', 'Reminder of the next due date']
    },
    {
      id: 'dressing', icon: 'bandage', image: 'assets/images/service-dressing.webp',
      name: { en: 'Dressing & Minor Procedures', hi: 'ड्रेसिंग और छोटी प्रक्रियाएँ', mr: 'ड्रेसिंग व किरकोळ उपचार' },
      desc: 'Clean, careful treatment of cuts, wounds and stitches.',
      includes: ['Wound cleaning and dressing', 'Stitch removal', 'Advice on care at home']
    },
    {
      id: 'tele', icon: 'video', image: 'assets/images/service-tele.webp',
      name: { en: 'Teleconsultation', hi: 'ऑनलाइन परामर्श', mr: 'ऑनलाइन सल्ला' },
      desc: 'Speak to the doctor from home for follow-ups and advice.',
      includes: ['Phone or video call at a fixed time', 'Review of reports you share', 'Advice on whether a visit is needed']
    }
  ],

  /* CHARGES: PLACEHOLDER amounts in rupees. Replace with the real rates.
     If amount is null the site shows "₹ XXX". Use from: true for "₹ 500+".
     A row uses the name of its `service`, or its own `name`. */
  charges: [
    { service: 'consultation', amount: 500, note: { en: 'First visit', hi: 'पहली विज़िट', mr: 'पहिली भेट' } },
    { name: { en: 'Follow-up Visit', hi: 'फ़ॉलो-अप विज़िट', mr: 'फॉलो-अप भेट' }, amount: 300, note: { en: 'For the same concern', hi: 'उसी समस्या के लिए', mr: 'त्याच त्रासासाठी' } },
    { service: 'checkup', amount: 800, note: { en: 'Lab tests charged separately', hi: 'लैब टेस्ट का शुल्क अलग', mr: 'लॅब चाचण्यांचे शुल्क वेगळे' } },
    { service: 'chronic', amount: 600, note: { en: 'Per review visit', hi: 'प्रति विज़िट', mr: 'प्रत्येक भेटीसाठी' } },
    { service: 'ecg', amount: 400, note: { en: 'Includes explanation of the report', hi: 'रिपोर्ट की जानकारी सहित', mr: 'रिपोर्टच्या स्पष्टीकरणासह' } },
    { service: 'lab', amount: 200, from: true, note: { en: 'Depends on the test advised', hi: 'सुझाए गए टेस्ट के अनुसार', mr: 'सुचवलेल्या चाचणीनुसार' } },
    { service: 'vaccination', amount: 250, from: true, note: { en: 'Vaccine cost is extra', hi: 'टीके की कीमत अलग', mr: 'लसीची किंमत वेगळी' } },
    { service: 'dressing', amount: 350, from: true, note: { en: 'Depends on size and materials', hi: 'घाव के आकार और सामग्री के अनुसार', mr: 'जखमेचा आकार व साहित्यानुसार' } },
    { service: 'tele', amount: 400, note: { en: 'Payable before the call', hi: 'कॉल से पहले भुगतान', mr: 'कॉलपूर्वी शुल्क भरावे' } }
  ],

  // `size`: 'wide', 'tall' or ''. Replace the stock photos with your own.
  gallery: [
    { image: 'assets/images/gallery-reception.webp', size: 'wide', caption: 'Reception' },
    { image: 'assets/images/gallery-consultation.webp', size: '', caption: 'Consultation room' },
    { image: 'assets/images/gallery-waiting.webp', size: '', caption: 'Waiting area' },
    { image: 'assets/images/gallery-equipment.webp', size: '', caption: 'Medical equipment' },
    { image: 'assets/images/gallery-room.webp', size: '', caption: 'Observation room' },
    { image: 'assets/images/gallery-interior.webp', size: 'wide', caption: 'Clinic interior' }
  ],

  // PLACEHOLDER links. Set to '' to hide an icon.
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/'
  }
};

/* =====================================================================
   2. APPLICATION: no need to edit below this line.
   Page wording lives in index.html; clinic details live in CONFIG above.
   ===================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Helpers ---------- */
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${esc(name)}"></use></svg>`;
  const configAt = (path) => path.split('.').reduce((obj, key) => obj?.[key], CONFIG);
  const service = (id) => CONFIG.services.find((s) => s.id === id);
  const priceText = (c) => `₹ ${c.amount == null ? 'XXX' : Number(c.amount).toLocaleString('en-IN')}${c.from ? '+' : ''}`;

  /* ---------- Dates and times ---------- */
  const WEEK = [1, 2, 3, 4, 5, 6, 0];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const toMinutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
  const formatTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  };
  const formatRange = (range) => `${formatTime(toMinutes(range[0]))} – ${formatTime(toMinutes(range[1]))}`;

  // Current day and time at the clinic, wherever the visitor is
  const clinicNow = () => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
      timeZone: CONFIG.timings.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    return {
      year: parts.year,
      day: new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00Z`).getUTCDay(),
      minutes: Number(parts.hour) * 60 + Number(parts.minute)
    };
  };
  const sessionsOf = (day) => {
    const d = CONFIG.timings.days[day] || {};
    return [d.morning, d.evening].filter(Boolean).map(([start, end]) => ({ start: toMinutes(start), end: toMinutes(end) }));
  };
  const openStatus = () => {
    const now = clinicNow();
    const current = sessionsOf(now.day).find((s) => now.minutes >= s.start && now.minutes < s.end);
    if (current) return { open: true, text: `Open now, until ${formatTime(current.end)}` };
    const later = sessionsOf(now.day).find((s) => s.start > now.minutes);
    if (later) return { open: false, text: `Closed now. Opens today at ${formatTime(later.start)}` };
    for (let i = 1; i <= 7; i++) {
      const day = (now.day + i) % 7;
      const [first] = sessionsOf(day);
      if (first) return { open: false, text: `Closed now. Opens ${DAYS[day]} at ${formatTime(first.start)}` };
    }
    return { open: false, text: 'Closed' };
  };

  /* ---------- Rendering ---------- */
  function renderDetails() {
    const title = `${CONFIG.clinicName} | Private medical care`;
    document.title = title;
    $('meta[property="og:title"]').content = title;
    $$('[data-config]').forEach((el) => { el.textContent = configAt(el.dataset.config); });
    $$('[data-logo]').forEach((el) => { if (el.getAttribute('src') !== CONFIG.logo) el.src = CONFIG.logo; });

    const tel = `tel:${CONFIG.phone.replace(/[^\d+]/g, '')}`;
    const number = CONFIG.whatsapp.replace(/\D/g, '');
    // With the placeholder number, WhatsApp lets the visitor choose a contact instead of failing
    const whatsapp = `https://wa.me/${/0{8,}/.test(number) ? '' : number}?text=${encodeURIComponent('Hello, I have a question for the clinic.')}`;
    const directions = CONFIG.googleMapsUrl
      || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONFIG.clinicName}, ${CONFIG.address}`)}`;
    $$('[data-link]').forEach((el) => {
      switch (el.dataset.link) {
        case 'phone': el.href = tel; el.textContent = CONFIG.phone; break;
        case 'phone-icon': el.href = tel; break;
        case 'email': el.href = `mailto:${CONFIG.email}`; el.textContent = CONFIG.email; break;
        case 'whatsapp': el.href = whatsapp; break;
        case 'directions': el.href = directions; break;
      }
    });
  }

  function renderServices() {
    $('#serviceGrid').innerHTML = CONFIG.services.map((s) => `
      <article class="service-card${s.featured ? ' featured' : ''} reveal">
        ${s.image ? `<div class="service-img"><img src="${esc(s.image)}" alt="" width="800" height="520" loading="lazy"></div>` : ''}
        <div class="service-body">
          <span class="service-icon">${icon(s.icon)}</span>
          <h3>${esc(s.name.en)}</h3>
          <p>${esc(s.desc)}</p>
          <button class="link-btn" type="button" data-service="${esc(s.id)}" aria-haspopup="dialog" aria-label="Learn more: ${esc(s.name.en)}">Learn More${icon('arrow')}</button>
        </div>
      </article>`).join('');

    $('#footerServices').innerHTML = CONFIG.services.map((s) =>
      `<li><a href="#services" data-service="${esc(s.id)}">${esc(s.name.en)}</a></li>`).join('');
  }

  // Every row shows English, Hindi and Marathi together
  function renderRates() {
    $('#rateBody').innerHTML = CONFIG.charges.map((c) => {
      const name = c.name || service(c.service)?.name || {};
      const cell = (tag, lang) => `<${tag} lang="${lang}"><span>${esc(name[lang])}</span><small>${esc(c.note?.[lang])}</small></${tag.split(' ')[0]}>`;
      return `<tr>${cell('th scope="row"', 'en')}${cell('td', 'hi')}${cell('td', 'mr')}<td class="price">${esc(priceText(c))}</td></tr>`;
    }).join('');
  }

  function renderDoctor() {
    const years = CONFIG.doctor.experienceYears;
    $('#doctorExp').textContent = years ? `${years} years` : 'Years in practice';
    $('#expertise').innerHTML = CONFIG.doctor.expertise.map((e) => `<li>${esc(e)}</li>`).join('');
    const photo = $('#doctorPhoto');
    if (photo.getAttribute('src') !== CONFIG.doctor.photo) photo.src = CONFIG.doctor.photo;
  }

  // Only facts that follow from CONFIG are counted, never invented totals
  function renderStats(animate) {
    const facts = [
      [CONFIG.doctor.experienceYears, 'years of experience'],
      [CONFIG.services.length, 'services at the clinic'],
      [WEEK.filter((d) => sessionsOf(d).length).length, 'days open every week']
    ].filter(([n]) => n);
    $('#stats').innerHTML = facts.map(([n, label]) =>
      `<div><dd data-count="${n}">${animate ? 0 : n}</dd><dt>${label}</dt></div>`).join('');
  }

  function renderGallery() {
    $('#galleryGrid').innerHTML = CONFIG.gallery.map((g, i) => `
      <button type="button" class="gallery-item ${esc(g.size)} reveal" data-photo="${i}" aria-haspopup="dialog">
        <img src="${esc(g.image)}" alt="" width="1400" height="933" loading="lazy">
        <span class="gallery-cap">${esc(g.caption)}${icon('expand')}</span>
      </button>`).join('');
  }

  function renderTimings() {
    const today = clinicNow().day;
    const days = CONFIG.timings.days;
    $('#weekBody').innerHTML = WEEK.map((d) => {
      const s = days[d] || {};
      const name = `<th scope="row">${DAYS[d]}${d === today ? '<span class="today">Today</span>' : ''}</th>`;
      const cells = s.morning || s.evening
        ? [s.morning, s.evening].map((r) => `<td>${r ? formatRange(r) : 'Closed'}</td>`).join('')
        : '<td colspan="2" class="holiday">Weekly holiday</td>';
      return `<tr${d === today ? ' class="is-today"' : ''}>${name}${cells}</tr>`;
    }).join('');

    // Headline hours: taken from the first working day
    const first = days[WEEK.find((d) => sessionsOf(d).length)] || {};
    $('#sessions').innerHTML = [['morning', 'Morning', 'sun'], ['evening', 'Evening', 'moon']].filter(([k]) => first[k]).map(([k, label, i]) =>
      `<li>${icon(i)}<span>${label}</span><strong>${formatRange(first[k])}</strong></li>`).join('');

    // Footer: group consecutive days that share the same hours
    const groups = [];
    WEEK.forEach((d) => {
      const key = JSON.stringify([days[d]?.morning ?? null, days[d]?.evening ?? null]);
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.to = d; else groups.push({ key, from: d, to: d });
    });
    $('#footerHours').innerHTML = groups.map((g) => {
      const ranges = JSON.parse(g.key).filter(Boolean).map(formatRange);
      return `<li><b>${DAYS[g.from]}${g.from === g.to ? '' : ` – ${DAYS[g.to]}`}</b>${(ranges.length ? ranges : ['Weekly holiday']).map((r) => `<span>${r}</span>`).join('')}</li>`;
    }).join('');
    renderStatus();
  }

  function renderStatus() {
    const status = openStatus();
    [$('#openStatus'), $('#heroStatus')].forEach((el) => {
      el.textContent = status.text;
      el.classList.toggle('is-open', status.open);
    });
  }

  function renderSocial() {
    $('#social').innerHTML = Object.entries(CONFIG.social).filter(([, url]) => url).map(([name, url]) =>
      `<li><a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(name[0].toUpperCase() + name.slice(1))}">${icon(name)}</a></li>`).join('');
  }

  function renderMap() {
    if (!CONFIG.googleMapsEmbedUrl) return;
    const map = $('#map');
    const frame = document.createElement('iframe');
    frame.loading = 'lazy';
    frame.title = 'Map showing the clinic';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.src = CONFIG.googleMapsEmbedUrl;
    map.prepend(frame);
    map.classList.add('has-embed');
  }

  /* ---------- Reveal on scroll and counters ---------- */
  function startReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = `${Math.min(order++ * 80, 320)}ms`;
        entry.target.classList.add('in');
        entry.target.addEventListener('transitionend', () => { entry.target.style.transitionDelay = ''; }, { once: true });
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach((el) => observer.observe(el));
  }

  function runCounters() {
    $$('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (reduceMotion.matches) { el.textContent = target; return; }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Header, menu, back to top ---------- */
  const header = $('#siteHeader');
  const menuBtn = $('#menuBtn');
  const nav = $('#mainNav');
  const menuMode = matchMedia('(max-width: 999px)');

  function toggleMenu(open, returnFocus = false) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    nav.inert = menuMode.matches && !open;
    $('#main').inert = open;
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => toggleMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
  $('.brand', header).addEventListener('click', () => toggleMenu(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggleMenu(false, true);
  });
  menuMode.addEventListener('change', () => toggleMenu(false));

  // "Home" goes to the very top, above the sticky header
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[href="#home"]')) return;
    e.preventDefault();
    history.replaceState(null, '', '#home');
    scrollTo({ top: 0 });
  });

  let ticking = false;
  function onScroll() {
    ticking = false;
    header.classList.toggle('scrolled', scrollY > 12);
    $('#toTop').classList.toggle('show', scrollY > 700);
    $('#mobileBar').classList.toggle('show', scrollY > 420);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- Dialogs ---------- */
  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    });
  });

  const serviceDialog = $('#serviceDialog');
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-service]');
    const s = trigger && service(trigger.dataset.service);
    if (!s) return;
    e.preventDefault();
    const img = $('#sdImage');
    img.hidden = !s.image;
    if (s.image) img.src = s.image;
    $('#sdTitle').textContent = s.name.en;
    $('#sdText').textContent = s.desc;
    $('#sdList').innerHTML = (s.includes || []).map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('');
    const charge = CONFIG.charges.find((c) => c.service === s.id);
    $('#sdPrice').textContent = charge ? priceText(charge) : '';
    $('.sd-foot').hidden = !charge;
    serviceDialog.showModal();
    serviceDialog.scrollTop = 0;
  });

  const lightbox = $('#lightbox');
  let photo = 0;
  function showPhoto(index) {
    const n = CONFIG.gallery.length;
    photo = (index + n) % n;
    const g = CONFIG.gallery[photo];
    const img = $('#lbImage');
    img.src = g.image;
    img.alt = g.caption;
    if (!reduceMotion.matches) img.animate([{ opacity: 0, transform: 'scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    $('#lbCaption').textContent = g.caption;
    $('#lbCount').textContent = `${photo + 1} / ${n}`;
  }
  $('#galleryGrid').addEventListener('click', (e) => {
    const item = e.target.closest('[data-photo]');
    if (!item) return;
    showPhoto(Number(item.dataset.photo));
    lightbox.showModal();
  });
  $('#lbPrev').addEventListener('click', () => showPhoto(photo - 1));
  $('#lbNext').addEventListener('click', () => showPhoto(photo + 1));
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showPhoto(photo - 1);
    if (e.key === 'ArrowRight') showPhoto(photo + 1);
  });
  let touchX = null;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(photo + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Start ---------- */
  $('#previewBar').hidden = !CONFIG.showPlaceholderNotice;
  $('#year').textContent = clinicNow().year;
  toggleMenu(false);
  renderDetails();
  renderServices();
  renderRates();
  renderDoctor();
  renderStats('IntersectionObserver' in window);
  renderGallery();
  renderTimings();
  renderSocial();
  renderMap();
  startReveals();
  onScroll();
  setInterval(renderStatus, 60000);
  requestAnimationFrame(() => document.documentElement.classList.add('ready'));

  if ('IntersectionObserver' in window) {
    // Counters start when the figures come into view
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { statsObserver.disconnect(); runCounters(); }
    }, { threshold: 0.4 });
    statsObserver.observe($('#stats'));

    // Highlight the section being read
    const links = new Map($$('.main-nav ul a').map((a) => [a.hash.slice(1), a]));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        links.get(entry.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((s) => sectionObserver.observe(s));
  }
})();
