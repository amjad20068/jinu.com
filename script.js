/**
 * ============================================================================
 * EDITORIAL PURE WHITE ROSE WEDDING INVITATION — DEMO TEMPLATE CONFIG
 * Groom: GROOM NAME
 * Bride: BRIDE NAME
 * Venue: WEDDING VENUE, LOCATION
 * ============================================================================
 */

/* EDITABLE DEMO PLACEHOLDERS — Update couple names, date, time, events, and map query here */
const WEDDING_CONFIG = {
  groomName: 'GROOM NAME',
  brideName: 'BRIDE NAME',
  coupleShortNames: 'GROOM & BRIDE',
  monogramLeft: 'G',
  monogramRight: 'B',
  venueName: 'WEDDING VENUE, LOCATION',
  venueSubtext: 'Tap below to preview the interactive location map and directions to the wedding venue.',
  mapsQuery: 'Kochi, Kerala',
  showArabicDate: true,

  // Editable Wedding Date & Time (ISO 8601 format with timezone offset)
  dateTimeISO: '2027-10-10T11:30:00+05:30',
  display: {
    dayName: 'SUNDAY',
    monthName: 'OCTOBER',
    dayNumber: '10',
    yearNumber: '2027',
    timeDisplay: '11:30 AM',
    heroDateSummary: 'SUNDAY \u00A0|\u00A0 10 OCTOBER 2027 \u00A0|\u00A0 11:30 AM ONWARDS',
    envelopeDate: '10 OCTOBER 2027 \u2022 ١٠ جمادى الأولى ١٤٤٩ هـ',
    arabicGregorian: 'الأحد، ١٠ أكتوبر ٢٠٢٧م',
    arabicHijri: '١٠ جمادى الأولى ١٤٤٩ هـ',
  },

  // Editable Celebration Timeline Placeholders
  events: {
    event1Time: '11:30 AM — 12:30 PM',
    event1Title: 'The Wedding Ceremony',
    event1Desc:
      'Sacred vows, prayers, and blessings as Groom Name & Bride Name begin their lifelong journey together.',

    event2Time: '12:30 PM — 02:30 PM',
    event2Title: 'Royal Wedding Feast',
    event2Desc:
      'A curated celebration banquet shared in warmth with family, elders, and beloved friends.',

    event3Time: '05:30 PM Onwards',
    event3Title: 'Evening Reception & Portraits',
    event3Desc:
      'An intimate evening of heartfelt wishes, floral photo moments, and joyful togetherness.',
  },
};

/* ============================================================================
   BIND EDITABLE PLACEHOLDERS TO DOM
   ========================================================================== */
function hydrateEditablePlaceholders() {
  const coupleFull = `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`;
  const bindings = {
    ...WEDDING_CONFIG.display,
    ...WEDDING_CONFIG.events,
    groomName: WEDDING_CONFIG.groomName,
    brideName: WEDDING_CONFIG.brideName,
    coupleFull,
    coupleShortNames: WEDDING_CONFIG.coupleShortNames,
    monogramLeft: WEDDING_CONFIG.monogramLeft,
    monogramRight: WEDDING_CONFIG.monogramRight,
    monogramPair: `${WEDDING_CONFIG.monogramLeft}&${WEDDING_CONFIG.monogramRight}`,
    venueName: WEDDING_CONFIG.venueName,
    venueSubtext: WEDDING_CONFIG.venueSubtext,
  };

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (key && bindings[key]) {
      el.textContent = bindings[key];
    }
  });

  document.querySelectorAll('[data-arabic-date]').forEach((el) => {
    el.hidden = !WEDDING_CONFIG.showArabicDate;
  });

  const encodedVenue = encodeURIComponent(WEDDING_CONFIG.mapsQuery);
  const mapIframe = document.getElementById('venue-map-iframe');
  const mapLink = document.getElementById('google-maps-link');

  if (mapIframe) {
    mapIframe.src = `https://maps.google.com/maps?q=${encodedVenue}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
  }
  if (mapLink) {
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodedVenue}`;
  }
}

/* ============================================================================
   EDITORIAL MINI CALENDAR WITH ANIMATED CHAMPAGNE GOLD HEART
   ========================================================================== */
function renderWeddingCalendar() {
  const grid = document.getElementById('calendar-days-grid');
  const label = document.getElementById('calendar-month-label');
  if (!grid || !label) return;

  const target = new Date(WEDDING_CONFIG.dateTimeISO);
  if (Number.isNaN(target.getTime())) return;

  const year = target.getFullYear();
  const month = target.getMonth();
  const weddingDay = target.getDate();

  const monthNames = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
  ];
  label.textContent = `${monthNames[month]} ${year}`;

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  grid.innerHTML = '';

  for (let i = 0; i < firstWeekday; i += 1) {
    const emptyCell = document.createElement('span');
    emptyCell.className = 'calendar-day';
    emptyCell.setAttribute('aria-hidden', 'true');
    grid.appendChild(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cell = document.createElement('span');
    cell.className = 'calendar-day';

    if (day === weddingDay) {
      cell.classList.add('is-wedding-day');
      cell.setAttribute('aria-label', `Wedding day ${monthNames[month]} ${day}, ${year}`);
      cell.innerHTML = `
        <span>${day}</span>
        <svg class="calendar-heart-svg" viewBox="0 0 36 34" aria-hidden="true">
          <path
            class="calendar-heart-path"
            d="M18 30.5C18 30.5 4.5 21.8 4.5 11.8C4.5 7.4 7.9 4 12.1 4C14.7 4 17 5.4 18 7.5C19 5.4 21.3 4 23.9 4C28.1 4 31.5 7.4 31.5 11.8C31.5 21.8 18 30.5 18 30.5Z"
          />
        </svg>
      `;
    } else {
      cell.textContent = String(day);
    }

    grid.appendChild(cell);
  }
}

/* ============================================================================
   FLOATING WHITE ROSE PETALS & SUBTLE GOLDEN SPARKLES (CANVAS)
   ========================================================================== */
class AmbientEffects {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.petals = [];
    this.sparkles = [];
    this.rafId = null;
    this.width = 0;
    this.height = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  init() {
    if (!this.canvas || !this.ctx || this.reducedMotion) return;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.play();
      }
    });

    const isMobile = window.innerWidth < 640;
    const petalCount = isMobile ? 12 : 20;
    const sparkleCount = isMobile ? 16 : 26;

    this.petals = Array.from({ length: petalCount }, () => this.createPetal(true));
    this.sparkles = Array.from({ length: sparkleCount }, () => this.createSparkle());
    this.play();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  createPetal(randomY = false) {
    const palette = [
      'rgba(255, 253, 248, 0.9)',
      'rgba(250, 243, 228, 0.84)',
      'rgba(245, 232, 206, 0.72)',
    ];
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -20 - Math.random() * 60,
      size: 6 + Math.random() * 7,
      speedY: 0.34 + Math.random() * 0.52,
      speedX: (Math.random() - 0.5) * 0.32,
      swayOffset: Math.random() * Math.PI * 2,
      swayAmp: 0.3 + Math.random() * 0.48,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  createSparkle() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      radius: 0.9 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.024,
      driftY: -0.08 - Math.random() * 0.14,
    };
  }

  drawPetal(p) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);

    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.55, p.size * 0.85, p.size * 0.65, 0, p.size * 0.9);
    ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.65, -p.size * 0.95, -p.size * 0.55, 0, -p.size);
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.24)';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.restore();
  }

  drawSparkle(s) {
    const { ctx } = this;
    const alpha = 0.16 + 0.54 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.fillStyle = `rgba(212, 175, 98, ${alpha.toFixed(3)})`;

    const r = s.radius;
    ctx.beginPath();
    ctx.moveTo(0, -r * 2);
    ctx.quadraticCurveTo(0, 0, r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 2);
    ctx.quadraticCurveTo(0, 0, -r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 2);
    ctx.fill();
    ctx.restore();
  }

  tick() {
    const { ctx } = this;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.petals.length; i += 1) {
      const p = this.petals[i];
      p.swayOffset += 0.018;
      p.x += p.speedX + Math.sin(p.swayOffset) * p.swayAmp;
      p.y += p.speedY;
      p.angle += p.spin;

      if (p.y > this.height + 24 || p.x < -30 || p.x > this.width + 30) {
        this.petals[i] = this.createPetal(false);
      }
      this.drawPetal(this.petals[i]);
    }

    for (let i = 0; i < this.sparkles.length; i += 1) {
      const s = this.sparkles[i];
      s.phase += s.speed;
      s.y += s.driftY;
      if (s.y < -12) {
        s.y = this.height + 12;
        s.x = Math.random() * this.width;
      }
      this.drawSparkle(s);
    }

    this.rafId = requestAnimationFrame(() => this.tick());
  }

  play() {
    if (this.rafId || this.reducedMotion) return;
    this.rafId = requestAnimationFrame(() => this.tick());
  }

  pause() {
    if (!this.rafId) return;
    cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }
}

/* ============================================================================
   COUNTDOWN TIMER
   ========================================================================== */
function startCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const statusEl = document.getElementById('countdown-status');

  const targetTime = new Date(WEDDING_CONFIG.dateTimeISO).getTime();
  if (Number.isNaN(targetTime)) return;

  const pad = (val) => String(Math.max(0, val)).padStart(2, '0');

  const update = () => {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'The Wedding Celebration is Here!';
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  };

  update();
  setInterval(update, 1000);
}

/* ============================================================================
   OPENING SCREEN REVEAL, SCROLL OBSERVERS & SUBTLE PORTRAIT PARALLAX
   ========================================================================== */
function setupOpeningExperience() {
  const openingScreen = document.getElementById('opening-screen');
  const openBtn = document.getElementById('open-invitation-btn');
  const tapTextBtn = document.getElementById('tap-open-trigger');
  const replayBtn = document.getElementById('replay-opening-btn');
  const mainEl = document.getElementById('main-invitation');
  let unboxingTimer = null;

  const openInvitation = () => {
    if (!openingScreen || openingScreen.classList.contains('is-unboxing')) return;

    // Phase 1 & 2: Open flap in 3D & slide wedding letter out from inside envelope
    openingScreen.classList.add('is-unboxing');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealDelay = reducedMotion ? 120 : 1280;

    clearTimeout(unboxingTimer);
    unboxingTimer = setTimeout(() => {
      openingScreen.classList.add('is-hidden');
      document.body.classList.remove('is-splash-active');
      window.scrollTo({ top: 0, behavior: 'auto' });

      setTimeout(() => {
        if (mainEl) mainEl.focus({ preventScroll: true });
      }, 450);
    }, revealDelay);
  };

  const replayOpening = () => {
    if (!openingScreen) return;
    clearTimeout(unboxingTimer);
    openingScreen.classList.remove('is-unboxing', 'is-hidden');
    document.body.classList.add('is-splash-active');
  };

  if (openBtn) openBtn.addEventListener('click', openInvitation);
  if (tapTextBtn) tapTextBtn.addEventListener('click', openInvitation);
  if (replayBtn) replayBtn.addEventListener('click', replayOpening);
}

function setupScrollObservers() {
  const revealNodes = document.querySelectorAll('.reveal-on-scroll');
  const navLinks = document.querySelectorAll('.bottom-nav-item');
  const sections = document.querySelectorAll('main .section');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealNodes.forEach((node) => revealObserver.observe(node));

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      });
    },
    { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

function setupPortraitTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    const arch = card.querySelector('.portrait-arch');
    if (!arch) return;

    card.addEventListener('mousemove', (e) => {
      const rect = arch.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      arch.style.transform = `perspective(900px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      arch.style.transform = '';
    });
  });
}

/* ============================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateEditablePlaceholders();
  renderWeddingCalendar();
  setupOpeningExperience();
  setupScrollObservers();
  setupPortraitTilt();
  startCountdown();

  const ambient = new AmbientEffects(document.getElementById('ambient-canvas'));
  ambient.init();
});
