/* ==========================================================================
   UNDANGAN PERNIKAHAN ILHAM FADILLAH & VIONA PUTRI NAJLA LAILA
   Smartphone-Sized Layout • 3D Envelope Words-Out Animation •
   Living 2D Animated Hijabi Couple • "Di Akhir Perang" (Nadin Amizah)
   ========================================================================== */

const WEDDING_CONFIG = {
  groom: {
    fullName: 'Ilham Fadillah',
    father: 'Bapak Apri Wahyudi',
    mother: 'Ibu Yati Susilawati',
  },
  bride: {
    fullName: 'Viona Putri Najla Laila',
    father: 'Bapak Supriyatna Atmaja',
    mother: 'Ibu Neneng Siti Aisah',
  },
  event: {
    isoStart: '2026-12-06T11:00:00+07:00',
    isoEnd: '2026-12-06T17:00:00+07:00',
    akadTime: '11.00 WIB – Selesai',
    resepsiTime: '13.00 WIB – Selesai',
    venue: 'Kp. Pagadungan RT 002/RW 005, Ds. Purwasari, Kec. Purwasari',
    mapsUrl: 'https://maps.app.goo.gl/wZQMtR62xb3K3vqK9?g_st=aw',
  },
  gifts: [
    {
      bank: 'SeaBank',
      number: '9018 0789 7492',
      holder: 'a.n. Ilham Fadillah',
    },
  ],
  music: {
    title: 'Di Akhir Perang',
    artist: 'Nadin Amizah',
    // Original Studio Version — Nadin Amizah "Di Akhir Perang" (Official Lyric Video, BUKAN versi Orchestral)
    youtubeVideoId: 'G7jQQxtOMEk',
    fallbackYoutubeVideoId: 'F55a1k_L3oU',
    // Mulai tepat di lirik: "Dan kubisikkan asal kau tahu bagaimana..." (0:59)
    startSeconds: 59,
    // Opsional: jika ingin pakai file MP3 lokal (100% offline), taruh di assets/di-akhir-perang.mp3 lalu isi path-nya di bawah
    customMp3Url: '',
  },
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyWeddingConfig();
  initGuestNameFromUrl();
  renderAnimatedCoupleIllustrations();

  const particles = new PhoneParticleSystem('particle-canvas');
  const musicPlayer = new WeddingMusicPlayer(WEDDING_CONFIG.music);

  initEnvelopeOpening(particles, musicPlayer);
  initCoupleTapInteractions(particles);
  initCountdown();
  initScrollRevealAndNav();
  initCalendarDownload();
  initCopyAccounts();
  initRsvpAndWishes();
  initMusicToggle(musicPlayer);
});

/* ==========================================================================
   1. APPLY CONFIG & PERSONALIZED GUEST NAME (?to=Nama+Tamu)
   ========================================================================== */
function applyWeddingConfig() {
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('groom-name', WEDDING_CONFIG.groom.fullName);
  setHtml(
    'groom-parents',
    `Putra dari<br /><strong>${escapeHtml(WEDDING_CONFIG.groom.father)}</strong><br />&amp; <strong>${escapeHtml(WEDDING_CONFIG.groom.mother)}</strong>`
  );

  setText('bride-name', WEDDING_CONFIG.bride.fullName);
  setHtml(
    'bride-parents',
    `Putri dari<br /><strong>${escapeHtml(WEDDING_CONFIG.bride.father)}</strong><br />&amp; <strong>${escapeHtml(WEDDING_CONFIG.bride.mother)}</strong>`
  );

  setText('akad-time', WEDDING_CONFIG.event.akadTime);
  setText('akad-venue', WEDDING_CONFIG.event.venue);
  setText('resepsi-time', WEDDING_CONFIG.event.resepsiTime);
  setText('resepsi-venue', WEDDING_CONFIG.event.venue);

  const mapsBtn = document.getElementById('maps-link-btn');
  if (mapsBtn) mapsBtn.href = WEDDING_CONFIG.event.mapsUrl;

  if (WEDDING_CONFIG.gifts[0]) {
    setText('bank1-name', WEDDING_CONFIG.gifts[0].bank);
    setText('bank1-number', WEDDING_CONFIG.gifts[0].number);
    setText('bank1-holder', WEDDING_CONFIG.gifts[0].holder);
  }
}

function initGuestNameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('to') || params.get('kepada') || params.get('tamu');
  if (!rawName) return;

  const cleanName = rawName.trim().slice(0, 64);
  if (!cleanName) return;

  const display = document.getElementById('guest-name-display');
  if (display) display.textContent = cleanName;

  const rsvpInput = document.getElementById('rsvp-name');
  if (rsvpInput && !rsvpInput.value) rsvpInput.value = cleanName;
}

/* ==========================================================================
   2. LIVING 2D ANIMATED CARTOON COUPLE (HAPPY GROOM & HIJABI BRIDE)
   ========================================================================== */
function createAnimatedCoupleSvg(uid) {
  return `
  <svg class="animated-couple-svg" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animasi Pengantin Pria dan Pengantin Wanita Berkerudung Sedang Berbahagia">
    <defs>
      <radialGradient id="bgMedallion-${uid}" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stop-color="#145c47" />
        <stop offset="68%" stop-color="#072e23" />
        <stop offset="100%" stop-color="#031a13" />
      </radialGradient>
      <linearGradient id="goldTrim-${uid}" x1="0" y1="0" x2="280" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff0bc" />
        <stop offset="50%" stop-color="#d8a84a" />
        <stop offset="100%" stop-color="#9e7122" />
      </linearGradient>
      <linearGradient id="emeraldOutfit-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#14634e" />
        <stop offset="100%" stop-color="#073125" />
      </linearGradient>
      <linearGradient id="hijabGrad-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1a775e" />
        <stop offset="60%" stop-color="#0d4a3a" />
        <stop offset="100%" stop-color="#072c22" />
      </linearGradient>
      <linearGradient id="skinTone-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde3cc" />
        <stop offset="100%" stop-color="#f2c4a0" />
      </linearGradient>
      <clipPath id="circleClip-${uid}">
        <circle cx="140" cy="140" r="118" />
      </clipPath>
    </defs>

    <!-- Ornate Circular Medallion Base -->
    <circle cx="140" cy="140" r="123" stroke="url(#goldTrim-${uid})" stroke-width="2.4" fill="url(#bgMedallion-${uid})" />
    <circle cx="140" cy="140" r="116" stroke="url(#goldTrim-${uid})" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.7" />

    <!-- Subtle Soft Glow Halo Behind Couple -->
    <g clip-path="url(#circleClip-${uid})">
      <circle cx="140" cy="130" r="76" fill="#f4dc95" opacity="0.14" />
      <!-- Decorative Arched Floral Backdrop -->
      <path d="M52 246 V126 C52 74, 92 42, 140 42 C188 42, 228 74, 228 126 V246" stroke="url(#goldTrim-${uid})" stroke-width="1.2" opacity="0.35" fill="none" />

      <!-- Twinkling Golden Sparkles -->
      <g class="svg-sparkle sp1">
        <path d="M58 88 L61 95 L68 98 L61 101 L58 108 L55 101 L48 98 L55 95 Z" fill="#f9e6ae" />
      </g>
      <g class="svg-sparkle sp2">
        <path d="M222 82 L224.5 88 L230.5 90.5 L224.5 93 L222 99 L219.5 93 L213.5 90.5 L219.5 88 Z" fill="#f9e6ae" />
      </g>
      <g class="svg-sparkle sp3">
        <path d="M140 54 L142 59 L147 61 L142 63 L140 68 L138 63 L133 61 L138 59 Z" fill="#fff2c8" />
      </g>

      <!-- =====================================================
           GROOM (LEFT) — HAPPY ANIMATED MUSLIM GROOM IN BESKAP
           ===================================================== -->
      <g class="svg-groom">
        <!-- Groom Shoulders & Emerald Beskap Suit -->
        <path d="M62 248 C62 192, 74 166, 102 166 C130 166, 142 192, 142 248 Z" fill="url(#emeraldOutfit-${uid})" stroke="url(#goldTrim-${uid})" stroke-width="1.8" />
        <!-- Diagonal Gold Beskap Trim & Buttons -->
        <path d="M95 168 L112 204 L112 248" stroke="url(#goldTrim-${uid})" stroke-width="2" fill="none" />
        <path d="M84 188 Q102 196 120 188" stroke="url(#goldTrim-${uid})" stroke-width="1.2" opacity="0.7" fill="none" />
        <circle cx="107" cy="186" r="2.2" fill="#f9e6ae" />
        <circle cx="111" cy="198" r="2.2" fill="#f9e6ae" />
        <circle cx="111" cy="212" r="2.2" fill="#f9e6ae" />
        <!-- Groom White Jasmine Garland (Kalung Melati) -->
        <path d="M86 171 C92 198, 112 198, 118 171" stroke="#fff9ee" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="1 6" fill="none" />
        <!-- Neck -->
        <rect x="94" y="150" width="16" height="20" rx="7" fill="#eec09b" />

        <!-- Groom Animated Head -->
        <g class="svg-groom-head">
          <!-- Ears -->
          <circle cx="77" cy="126" r="6" fill="#f2c4a0" />
          <circle cx="127" cy="126" r="6" fill="#f2c4a0" />
          <!-- Face -->
          <ellipse cx="102" cy="124" rx="25" ry="28" fill="url(#skinTone-${uid})" />
          <!-- Hair sideburns -->
          <path d="M77 116 C78 103, 90 96, 102 96 C114 96, 126 103, 127 116 C122 108, 113 105, 102 105 C91 105, 82 108, 77 116 Z" fill="#231c18" />
          <!-- Traditional Emerald & Gold Blangkon / Peci Royal -->
          <path d="M75 113 C75 94, 88 85, 102 85 C116 85, 129 94, 129 113 C119 107, 85 107, 75 113 Z" fill="#08382b" stroke="url(#goldTrim-${uid})" stroke-width="1.8" />
          <path d="M82 107 Q102 99 122 107" stroke="url(#goldTrim-${uid})" stroke-width="1.5" fill="none" />
          <circle cx="102" cy="96" r="3.6" fill="#f9e6ae" stroke="#9e7122" stroke-width="1" />

          <!-- Eyebrows -->
          <path d="M87 118 Q92 115 96 118" stroke="#362820" stroke-width="1.8" stroke-linecap="round" fill="none" />
          <path d="M108 118 Q112 115 117 118" stroke="#362820" stroke-width="1.8" stroke-linecap="round" fill="none" />
          <!-- Blinking Happy Eyes -->
          <g class="svg-eyes">
            <circle cx="92" cy="125" r="3.2" fill="#261c17" />
            <circle cx="93.2" cy="123.8" r="1.1" fill="#ffffff" />
            <circle cx="112" cy="125" r="3.2" fill="#261c17" />
            <circle cx="113.2" cy="123.8" r="1.1" fill="#ffffff" />
          </g>
          <!-- Warm Rosy Cheeks -->
          <ellipse cx="85" cy="133" rx="4.5" ry="2.6" fill="#f08f8f" opacity="0.42" />
          <ellipse cx="119" cy="133" rx="4.5" ry="2.6" fill="#f08f8f" opacity="0.42" />
          <!-- Joyful Smile -->
          <path d="M94 136 Q102 144 110 136" stroke="#8a4437" stroke-width="2.1" stroke-linecap="round" fill="none" />
        </g>
      </g>

      <!-- =====================================================
           BRIDE (RIGHT) — HAPPY ANIMATED HIJABI BRIDE (BERKERUDUNG)
           ===================================================== -->
      <g class="svg-bride">
        <!-- Bride Kebaya Dress & Emerald Velvet Gown -->
        <path d="M138 248 C138 194, 151 168, 178 168 C205 168, 218 194, 218 248 Z" fill="url(#emeraldOutfit-${uid})" stroke="url(#goldTrim-${uid})" stroke-width="1.8" />
        <!-- Gold Embroidery on Kebaya -->
        <path d="M164 176 L178 214 L192 176" stroke="url(#goldTrim-${uid})" stroke-width="1.5" fill="none" opacity="0.9" />
        <path d="M178 194 V248" stroke="url(#goldTrim-${uid})" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.85" />
        <!-- Gold Bridal Brooch (Bros Kebaya) -->
        <circle cx="178" cy="189" r="4.5" fill="#f9e6ae" stroke="#9e7122" stroke-width="1.1" />

        <!-- Bride Animated Head + Graceful Emerald Hijab (Kerudung) -->
        <g class="svg-bride-head">
          <!-- Outer Hijab Silhouette & Drape over Shoulders -->
          <path d="M144 132 C143 102, 158 88, 178 88 C198 88, 213 102, 212 132 C212 154, 218 174, 216 188 C202 196, 154 196, 140 188 C138 174, 144 154, 144 132 Z" fill="url(#hijabGrad-${uid})" stroke="url(#goldTrim-${uid})" stroke-width="1.8" />
          <!-- Soft Hijab Inner Folds -->
          <path d="M150 166 Q178 184 206 166" stroke="url(#goldTrim-${uid})" stroke-width="1.2" opacity="0.6" fill="none" />
          <path d="M153 176 Q178 192 203 176" stroke="#f9e6ae" stroke-width="0.9" opacity="0.45" fill="none" />

          <!-- Inner Hijab Ciput & Sweet Face -->
          <ellipse cx="178" cy="127" rx="22.5" ry="25" fill="url(#skinTone-${uid})" />
          <!-- Hijab Frame Around Forehead & Cheeks -->
          <path d="M155 124 C157 107, 166 101, 178 101 C190 101, 199 107, 201 124 C196 112, 188 108, 178 108 C168 108, 160 112, 155 124 Z" fill="#0a3c2f" />
          <path d="M154 126 C155 144, 166 154, 178 154 C190 154, 201 144, 202 126" stroke="#156752" stroke-width="2.5" fill="none" />

          <!-- Dainty Gold Bridal Crown / Tiara Above Hijab -->
          <path d="M161 97 L167 87 L173 94 L178 82 L183 94 L189 87 L195 97 Z" fill="url(#goldTrim-${uid})" stroke="#fff3c9" stroke-width="0.9" />
          <circle cx="178" cy="82" r="2.2" fill="#fff7da" />
          <circle cx="167" cy="87" r="1.7" fill="#fff7da" />
          <circle cx="189" cy="87" r="1.7" fill="#fff7da" />

          <!-- Swaying White Jasmine (Melati) Garland on Hijab -->
          <g class="svg-melati-sway">
            <path d="M201 122 C207 142, 208 164, 204 186" stroke="#fffaf0" stroke-width="5.2" stroke-linecap="round" stroke-dasharray="1 7" fill="none" />
            <circle cx="201" cy="124" r="4.2" fill="#ffffff" />
            <circle cx="205" cy="133" r="3.6" fill="#fff8e8" />
          </g>

          <!-- Delicate Eyebrows & Eyelashes -->
          <path d="M164 121 Q169 118 173 121" stroke="#3b2b22" stroke-width="1.5" stroke-linecap="round" fill="none" />
          <path d="M183 121 Q187 118 192 121" stroke="#3b2b22" stroke-width="1.5" stroke-linecap="round" fill="none" />
          <!-- Blinking Sparkling Eyes -->
          <g class="svg-eyes">
            <circle cx="169" cy="128" r="3.1" fill="#261c17" />
            <circle cx="170.2" cy="126.8" r="1.1" fill="#ffffff" />
            <circle cx="187" cy="128" r="3.1" fill="#261c17" />
            <circle cx="188.2" cy="126.8" r="1.1" fill="#ffffff" />
          </g>
          <!-- Rosy Blush Cheeks -->
          <ellipse cx="162" cy="135" rx="4.5" ry="2.6" fill="#f28b98" opacity="0.52" />
          <ellipse cx="194" cy="135" rx="4.5" ry="2.6" fill="#f28b98" opacity="0.52" />
          <!-- Radiant Happy Smile -->
          <path d="M171 138 Q178 145 185 138" stroke="#b05259" stroke-width="2" stroke-linecap="round" fill="none" />
        </g>
      </g>

      <!-- Holding Hands Together in Center -->
      <g>
        <ellipse cx="136" cy="214" rx="8" ry="6.5" fill="#f5c9a6" stroke="#d59d78" stroke-width="1" />
        <ellipse cx="144" cy="214" rx="8" ry="6.5" fill="#f8d2b4" stroke="#d59d78" stroke-width="1" />
      </g>

      <!-- Pulsing Golden Heart Between Them -->
      <g class="svg-center-heart">
        <path d="M140 163 C136 156, 127 157, 127 164 C127 170, 140 177, 140 177 C140 177, 153 170, 153 164 C153 157, 144 156, 140 163 Z" fill="#f4b6c2" stroke="#fff0c8" stroke-width="1.3" />
      </g>

      <!-- White Jasmine Flowers Frame at Bottom Edge -->
      <g opacity="0.95">
        <circle cx="88" cy="242" r="7" fill="#fdf8ee" />
        <circle cx="88" cy="242" r="2.2" fill="#e5c16c" />
        <circle cx="104" cy="249" r="5.5" fill="#fdf8ee" />
        <circle cx="104" cy="249" r="1.8" fill="#e5c16c" />
        <circle cx="192" cy="242" r="7" fill="#fdf8ee" />
        <circle cx="192" cy="242" r="2.2" fill="#e5c16c" />
        <circle cx="176" cy="249" r="5.5" fill="#fdf8ee" />
        <circle cx="176" cy="249" r="1.8" fill="#e5c16c" />
      </g>
    </g>
  </svg>`;
}

function renderAnimatedCoupleIllustrations() {
  document.querySelectorAll('[data-couple-svg]').forEach((mount) => {
    const uid = mount.getAttribute('data-couple-svg') || 'main';
    mount.innerHTML = createAnimatedCoupleSvg(uid);
  });
}

function initCoupleTapInteractions(particles) {
  ['hero-couple-trigger', 'profile-couple-trigger'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const cx = e.clientX || rect.left + rect.width / 2;
      const cy = e.clientY || rect.top + rect.height / 2;
      particles.burst(cx, cy, 24, true);
    });
  });
}

/* ==========================================================================
   3. 3D ENVELOPE OPENING CHOREOGRAPHY (KATA-KATA KELUAR DARI AMPLOP)
   ========================================================================== */
function initEnvelopeOpening(particles, musicPlayer) {
  const cover = document.getElementById('cover-envelope');
  const openBtn = document.getElementById('open-invitation-btn');
  const sealBtn = document.getElementById('wax-seal-btn');
  const mainContent = document.getElementById('main-content');
  const musicBtn = document.getElementById('music-toggle');

  if (!cover || !openBtn || !mainContent) return;

  let hasOpened = false;

  const triggerOpen = () => {
    if (hasOpened) return;
    hasOpened = true;

    // 1. Burst golden sparkles & hearts from the golden wax seal
    const sealRect = (sealBtn || openBtn).getBoundingClientRect();
    particles.burst(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 42, true);

    // 2. Flip envelope flap open & slide invitation letter + words OUT of the envelope
    cover.classList.add('is-opening');

    // 3. Immediately start "Di Akhir Perang — Nadin Amizah" on user click gesture
    musicPlayer.play().then((started) => {
      if (started && musicBtn) {
        musicBtn.classList.add('is-playing');
      }
    });

    // 4. Reveal main invitation smoothly after guest watches the words emerge from envelope
    setTimeout(() => {
      mainContent.classList.add('is-visible');
      mainContent.setAttribute('aria-hidden', 'false');
      document.body.classList.remove('locked');
      cover.classList.add('is-dismissed');

      // Trigger Hero animations immediately
      document.querySelectorAll('#home .reveal-up, #home .reveal-arch, #home .reveal-scale, #home .reveal-draw').forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        setTimeout(() => el.classList.add('in-view'), delay);
      });
    }, 2050);
  };

  openBtn.addEventListener('click', triggerOpen);
  if (sealBtn) sealBtn.addEventListener('click', triggerOpen);
}

/* ==========================================================================
   4. PHONE-SCOPED GOLD DUST, MELATI PETALS & HEART BURST CANVAS
   ========================================================================== */
class PhoneParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.burstParticles = [];
    this.width = 0;
    this.height = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seedAmbient();
    this.animate();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width || Math.min(window.innerWidth, 430);
    this.height = rect.height || window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  seedAmbient() {
    this.particles = [];
    for (let i = 0; i < 28; i++) {
      this.particles.push(this.createAmbientParticle(true));
    }
  }

  createAmbientParticle(randomY = false) {
    const isPetal = Math.random() < 0.3;
    return {
      isPetal,
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -18,
      size: isPetal ? 3.5 + Math.random() * 4.5 : 1 + Math.random() * 2.2,
      vy: isPetal ? 0.42 + Math.random() * 0.55 : -0.18 - Math.random() * 0.38,
      vx: (Math.random() - 0.5) * 0.3,
      swayAmp: isPetal ? 0.45 + Math.random() * 0.7 : 0.2,
      swayFreq: 0.01 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      alpha: isPetal ? 0.32 + Math.random() * 0.32 : 0.28 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
    };
  }

  burst(clientX, clientY, count = 34, includeHearts = false) {
    const rect = this.canvas.getBoundingClientRect();
    const originX = clientX - rect.left;
    const originY = clientY - rect.top;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.8 + Math.random() * 4.6;
      const kind = includeHearts && Math.random() < 0.36 ? 'heart' : Math.random() < 0.35 ? 'petal' : 'gold';
      this.burstParticles.push({
        kind,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.3,
        gravity: kind === 'heart' ? 0.025 : 0.05,
        size: kind === 'heart' ? 6 + Math.random() * 4 : kind === 'petal' ? 4.5 + Math.random() * 4 : 1.6 + Math.random() * 2.6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.1,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
      });
    }
  }

  drawHeart(x, y, size, alpha) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#f6b6c2';
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.5, -size * 1.1, 0, -size * 0.4);
    ctx.bezierCurveTo(size * 0.5, -size * 1.1, size, -size * 0.4, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  drawPetal(x, y, size, rot, alpha) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fdf7ea';
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawGoldDust(x, y, size, alpha) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 2.3);
    grad.addColorStop(0, '#fff7dc');
    grad.addColorStop(0.45, '#e5c16c');
    grad.addColorStop(1, 'rgba(229, 193, 108, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, size * 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.phase += p.swayFreq;
      p.twinkle += 0.03;
      p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.isPetal) {
        if (p.y > this.height + 20) {
          this.particles[i] = this.createAmbientParticle(false);
          continue;
        }
        this.drawPetal(p.x, p.y, p.size, p.rot, p.alpha);
      } else {
        if (p.y < -16) {
          p.y = this.height + 12;
          p.x = Math.random() * this.width;
        }
        this.drawGoldDust(p.x, p.y, p.size, p.alpha * (0.55 + 0.45 * Math.sin(p.twinkle)));
      }
    }

    for (let i = this.burstParticles.length - 1; i >= 0; i--) {
      const b = this.burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.vx *= 0.985;
      b.rot += b.vrot;
      b.life -= b.decay;

      if (b.life <= 0) {
        this.burstParticles.splice(i, 1);
        continue;
      }

      if (b.kind === 'heart') this.drawHeart(b.x, b.y, b.size, b.life);
      else if (b.kind === 'petal') this.drawPetal(b.x, b.y, b.size, b.rot, b.life * 0.9);
      else this.drawGoldDust(b.x, b.y, b.size, b.life);
    }

    requestAnimationFrame(() => this.animate());
  }
}

/* ==========================================================================
   5. MUSIC PLAYER: "DI AKHIR PERANG" — NADIN AMIZAH
      Uses Official YouTube IFrame API (+ optional local MP3 + offline fallback)
   ========================================================================== */
class WeddingMusicPlayer {
  constructor(config) {
    this.config = config;
    this.isPlaying = false;
    this.mode = 'none'; // 'mp3' | 'youtube' | 'fallback'
    this.audioEl = null;
    this.ytPlayer = null;
    this.ytReady = false;
    this.pendingPlay = false;
    this.hasSeekedStart = false;

    // Offline acoustic fallback state
    this.ctx = null;
    this.masterGain = null;
    this.fallbackTimer = null;
    this.noteStep = 0;

    if (!this.config.customMp3Url && this.config.youtubeVideoId) {
      this.loadYouTubeApi();
    }
  }

  loadYouTubeApi() {
    if (window.YT && window.YT.Player) {
      this.initYouTubePlayer(this.config.youtubeVideoId);
      return;
    }

    window.onYouTubeIframeAPIReady = () => {
      this.initYouTubePlayer(this.config.youtubeVideoId);
    };

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    tag.onerror = () => {
      this.ytReady = false;
    };
    document.head.appendChild(tag);
  }

  initYouTubePlayer(videoId) {
    const host = document.getElementById('yt-music-player');
    if (!host || !window.YT || !window.YT.Player) return;

    const startAt = Number(this.config.startSeconds || 0);
    this.ytPlayer = new window.YT.Player('yt-music-player', {
      height: '1',
      width: '1',
      videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        start: startAt,
        loop: 1,
        playlist: videoId,
        playsinline: 1,
      },
      events: {
        onReady: () => {
          this.ytReady = true;
          this.ytPlayer.setVolume(75);
          window.__getPlayingTrackTitle = () => {
            try {
              return this.ytPlayer.getVideoData()?.title || '';
            } catch {
              return '';
            }
          };
          if (this.pendingPlay) {
            this.pendingPlay = false;
            this.stopFallback();
            if (startAt > 0 && !this.hasSeekedStart) {
              this.ytPlayer.seekTo(startAt, true);
              this.hasSeekedStart = true;
            }
            this.ytPlayer.playVideo();
            this.mode = 'youtube';
            this.isPlaying = true;
          }
        },
        onStateChange: (event) => {
          // Saat lagu selesai, ulangi langsung dari lirik "Dan kubisikkan..." (0:59)
          if (window.YT && event.data === window.YT.PlayerState.ENDED && this.isPlaying) {
            this.ytPlayer.seekTo(startAt, true);
            this.ytPlayer.playVideo();
          }
        },
        onError: () => {
          if (videoId !== this.config.fallbackYoutubeVideoId && this.config.fallbackYoutubeVideoId) {
            this.ytPlayer.loadVideoById({ videoId: this.config.fallbackYoutubeVideoId, startSeconds: startAt });
          } else if (this.isPlaying) {
            this.startFallback();
          }
        },
      },
    });
  }

  async play() {
    if (this.isPlaying) return true;

    const startAt = Number(this.config.startSeconds || 0);

    // 1. Local MP3 if user provided one
    if (this.config.customMp3Url) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.config.customMp3Url);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.65;
          if (startAt > 0) this.audioEl.currentTime = startAt;
        }
        await this.audioEl.play();
        this.mode = 'mp3';
        this.isPlaying = true;
        return true;
      } catch {
        // continue to YouTube/fallback
      }
    }

    // 2. Official YouTube player ("Di Akhir Perang" - Nadin Amizah, start at 0:59)
    if (this.ytReady && this.ytPlayer && typeof this.ytPlayer.playVideo === 'function') {
      try {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(75);
        if (startAt > 0 && !this.hasSeekedStart) {
          this.ytPlayer.seekTo(startAt, true);
          this.hasSeekedStart = true;
        }
        this.ytPlayer.playVideo();
        this.mode = 'youtube';
        this.isPlaying = true;
        return true;
      } catch {
        // fallback below
      }
    }

    // If YT API is still initializing while online, queue play & run gentle fallback until ready
    if (navigator.onLine && this.config.youtubeVideoId) {
      this.pendingPlay = true;
      this.isPlaying = true;
      this.mode = 'youtube';
      return true;
    }

    // 3. Offline gentle acoustic piano fallback
    return this.startFallback();
  }

  pause() {
    this.isPlaying = false;
    this.pendingPlay = false;

    if (this.audioEl) this.audioEl.pause();
    if (this.ytPlayer && typeof this.ytPlayer.pauseVideo === 'function') {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    this.stopFallback();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return Promise.resolve(false);
    }
    return this.play();
  }

  async startFallback() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.masterGain.gain.linearRampToValueAtTime(0.14, this.ctx.currentTime + 1.0);
      this.mode = 'fallback';
      this.isPlaying = true;
      this.schedulePianoArpeggio();
      return true;
    } catch {
      return false;
    }
  }

  stopFallback() {
    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
    }
  }

  schedulePianoArpeggio() {
    if (!this.isPlaying || this.mode !== 'fallback' || !this.ctx) return;
    // Gentle warm F-major / D-minor acoustic indie-folk chord notes
    const notes = [261.63, 329.63, 392.0, 440.0, 349.23, 440.0, 523.25, 392.0];
    const freq = notes[this.noteStep % notes.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 2.5);

    this.noteStep++;
    this.fallbackTimer = setTimeout(() => this.schedulePianoArpeggio(), 1100);
  }
}

function initMusicToggle(musicPlayer) {
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  if (!btn) return;

  const handleToggle = async () => {
    const playing = await musicPlayer.toggle();
    btn.classList.toggle('is-playing', playing);
    showToast(playing ? '♪ Memutar: Di Akhir Perang — Nadin Amizah' : 'Musik dijeda');
  };

  btn.addEventListener('click', handleToggle);
  if (label) label.addEventListener('click', handleToggle);
}

/* ==========================================================================
   6. LIVE COUNTDOWN TIMER
   ========================================================================== */
function initCountdown() {
  const targetMs = new Date(WEDDING_CONFIG.event.isoStart).getTime();
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
    status: document.getElementById('countdown-status'),
  };
  if (!els.days) return;

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  let lastSec = null;

  const update = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      els.days.textContent = '00';
      els.hours.textContent = '00';
      els.minutes.textContent = '00';
      els.seconds.textContent = '00';
      if (els.status) els.status.textContent = 'Alhamdulillah, Hari Bahagia Ilham & Viona Telah Tiba ✨';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    els.days.textContent = pad(days);
    els.hours.textContent = pad(hours);
    els.minutes.textContent = pad(minutes);
    els.seconds.textContent = pad(seconds);

    if (seconds !== lastSec) {
      lastSec = seconds;
      els.seconds.classList.add('tick');
      setTimeout(() => els.seconds.classList.remove('tick'), 200);
    }
  };

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   7. SCROLL REVEAL & ACTIVE BOTTOM NAV
   ========================================================================== */
function initScrollRevealAndNav() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-scale, .reveal-left, .reveal-right, .reveal-arch, .reveal-draw'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const navLinks = document.querySelectorAll('.floating-nav .nav-pill');
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === entry.target.id);
        });
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}

/* ==========================================================================
   8. SAVE TO CALENDAR (.ICS) — AKAD 11.00 & RESEPSI 13.00 WIB
   ========================================================================== */
function initCalendarDownload() {
  const triggers = [
    document.getElementById('save-calendar-btn'),
    ...document.querySelectorAll('.add-cal-trigger'),
  ].filter(Boolean);

  const toIcsUtc = (isoString) =>
    new Date(isoString).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const downloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Undangan Digital Ilham & Viona//ID',
      'BEGIN:VEVENT',
      `DTSTART:${toIcsUtc(WEDDING_CONFIG.event.isoStart)}`,
      `DTEND:${toIcsUtc(WEDDING_CONFIG.event.isoEnd)}`,
      `SUMMARY:Pernikahan ${WEDDING_CONFIG.groom.fullName} & ${WEDDING_CONFIG.bride.fullName}`,
      `DESCRIPTION:Akad Nikah: ${WEDDING_CONFIG.event.akadTime} | Resepsi: ${WEDDING_CONFIG.event.resepsiTime} | Maps: ${WEDDING_CONFIG.event.mapsUrl}`,
      `LOCATION:${WEDDING_CONFIG.event.venue}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Pernikahan-Ilham-dan-Viona.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast('Pengingat acara berhasil diunduh (.ics)');
  };

  triggers.forEach((btn) => btn.addEventListener('click', downloadIcs));
}

/* ==========================================================================
   9. COPY ACCOUNT NUMBER
   ========================================================================== */
function initCopyAccounts() {
  document.querySelectorAll('.btn-copy-account').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetEl = document.getElementById(btn.dataset.copyTarget);
      if (!targetEl) return;

      const cleanNumber = targetEl.textContent.replace(/\s+/g, '');
      try {
        await navigator.clipboard.writeText(cleanNumber);
        showToast('Nomor rekening berhasil disalin');
      } catch {
        const temp = document.createElement('input');
        temp.value = cleanNumber;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast('Nomor rekening berhasil disalin');
      }
    });
  });
}

/* ==========================================================================
   10. RSVP & WISHES
   ========================================================================== */
function initRsvpAndWishes() {
  const STORAGE_KEY = 'wedding_wishes_ilham_viona_2026';
  const form = document.getElementById('rsvp-form');
  const listEl = document.getElementById('wishes-list');
  const countEl = document.getElementById('wishes-count');
  if (!form || !listEl) return;

  const defaultWishes = [
    {
      name: 'Keluarga Besar Sahabat',
      status: 'Hadir',
      guests: '2',
      message: 'Barakallahu lakuma wa baraka ‘alaikuma wa jama’a bainakuma fi khair. Semoga Ilham & Viona menjadi keluarga sakinah, mawaddah, wa rahmah.',
      time: 'Baru saja',
    },
    {
      name: 'Raka Pratama',
      status: 'Hadir',
      guests: '1',
      message: 'Selamat menempuh hidup baru untuk Ilham dan Viona! Semoga lancar sampai hari H dan selalu dilimpahi keberkahan.',
      time: '1 jam lalu',
    },
    {
      name: 'Nadia Kusuma',
      status: 'Hadir',
      guests: '2',
      message: 'MasyaAllah, indahnya hari yang dinanti. Semoga cinta kalian abadi hingga Jannah. Aamiin.',
      time: '3 jam lalu',
    },
  ];

  let wishes = defaultWishes;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length > 0) wishes = saved;
  } catch {
    // ignore storage errors
  }

  const renderWishes = () => {
    listEl.innerHTML = '';
    wishes.forEach((w) => {
      const statusClass =
        w.status === 'Masih Ragu' ? 'status-ragu' : w.status === 'Tidak Hadir' ? 'status-tidak' : '';

      const item = document.createElement('div');
      item.className = 'wish-item';
      item.innerHTML = `
        <div class="wish-meta">
          <span class="wish-author">${escapeHtml(w.name)}</span>
          <span class="wish-pill ${statusClass}">${escapeHtml(w.status)}${w.status === 'Hadir' ? ` • ${escapeHtml(w.guests)} Org` : ''}</span>
        </div>
        <p class="wish-text">${escapeHtml(w.message)}</p>
        <span class="wish-time">${escapeHtml(w.time)}</span>
      `;
      listEl.appendChild(item);
    });
    if (countEl) countEl.textContent = `${wishes.length} Ucapan`;
  };

  renderWishes();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rsvp-name').value.trim();
    const status = document.getElementById('rsvp-status').value;
    const guests = document.getElementById('rsvp-guests').value;
    const message = document.getElementById('rsvp-message').value.trim();
    if (!name || !message) return;

    const nowLabel = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    wishes.unshift({ name, status, guests, message, time: nowLabel });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 50)));
    } catch {
      // ignore
    }

    renderWishes();
    form.reset();
    showToast('Terima kasih atas doa & konfirmasinya ✨');
  });
}

/* ==========================================================================
   UTILITIES
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
