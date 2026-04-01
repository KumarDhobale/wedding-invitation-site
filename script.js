/* ════════════════════════════════════════════
   WEDDING INVITATION — script.js
   Rahul ❤️ Prachi · 11 April 2026
   ════════════════════════════════════════════ */


/* ══════════════════════════════════
   1. THEME SWITCHER
   Changes CSS class on <body> to
   switch between 4 colour themes.
══════════════════════════════════ */
function setTheme(name) {
  // Set body class
  document.body.className = name ? 'theme-' + name : '';

  // Update active button highlight
  document.querySelectorAll('.tbtn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}


/* ══════════════════════════════════
   2. LIVE COUNTDOWN TIMER
   Counts down to 11 April 2026.
   Updates every second.
══════════════════════════════════ */
(function startCountdown() {
  var weddingDate = new Date('2026-04-11T00:00:00');

  function updateTimer() {
    var now  = new Date();
    var diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent  = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent  = '00';
      return;
    }

    var days    = Math.floor(diff / 86400000);
    var hours   = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000)  / 60000);

    document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent  = String(minutes).padStart(2, '0');
  }

  updateTimer();                    // Run immediately
  setInterval(updateTimer, 1000);   // Then every second
})();


/* ══════════════════════════════════
   3. FLOATING FLOWER / PETAL ANIMATION
   Creates 28 petals dynamically and
   appends them to #petals container.
══════════════════════════════════ */
(function createPetals() {
  var container = document.getElementById('petals');
  var colors    = ['#e88fa0', '#f2c2cc', '#f9dde3', '#c9a84c', '#f5c8a0', '#d4a8c0'];

  for (var i = 0; i < 28; i++) {
    var petal = document.createElement('div');
    petal.className = 'petal';

    var size  = 8 + Math.random() * 14;
    var color = colors[Math.floor(Math.random() * colors.length)];

    petal.style.cssText = [
      'left: '               + (Math.random() * 100) + '%;',
      'width: '              + size + 'px;',
      'height: '             + (size * 0.7) + 'px;',
      'background: '         + color + ';',
      'animation-duration: ' + (6 + Math.random() * 10) + 's;',
      'animation-delay: -'   + (Math.random() * 14) + 's;',
      'opacity: '            + (0.4 + Math.random() * 0.5) + ';',
      'border-radius: 50% 0 50% 0;'
    ].join(' ');

    container.appendChild(petal);
  }
})();


/* ══════════════════════════════════
   4. PRE-WEDDING SLIDESHOW
   Auto-advances every 3 seconds.
   Also creates clickable dot nav.
══════════════════════════════════ */
(function initSlideshow() {
  var slides  = document.querySelectorAll('.slide');
  var dotsEl  = document.getElementById('dots');
  var current = 0;

  // Build dot indicators
  slides.forEach(function(_, index) {
    var dot = document.createElement('div');
    dot.className = 'dot' + (index === 0 ? ' active' : '');
    dot.addEventListener('click', function() { goToSlide(index); });
    dotsEl.appendChild(dot);
  });

  // Navigate to a specific slide
  function goToSlide(n) {
    slides[current].classList.remove('active');
    dotsEl.children[current].classList.remove('active');

    current = n;

    slides[current].classList.add('active');
    dotsEl.children[current].classList.add('active');
  }

  // Auto-advance every 3 seconds
  setInterval(function() {
    goToSlide((current + 1) % slides.length);
  }, 3000);
})();


/* ══════════════════════════════════
   5. WHATSAPP INVITE BUTTON
   Builds a pre-written invite message
   and sets the WhatsApp share link.
══════════════════════════════════ */
(function setWhatsAppLink() {
  var message =
    '🌸 *Wedding Invitation* 🌸\n\n' +
    '💍 *Rahul weds Prachi*\n\n' +
    '📅 *Wedding Date:* 11 April 2026\n' +
    '📍 *Venue:* Yashodip Garden Mangal Karyalay, Awasari Bk, Manchar\n\n' +
    '🌼 Haldi     – 10 April\n' +
    '💍 Wedding   – 11 April\n' +
    '🎉 Reception – 12 April\n\n' +
    'Your presence will make our special day even more memorable.\n' +
    'With love & blessings! 🙏';

  document.getElementById('wa-link').href =
    'https://wa.me/?text=' + encodeURIComponent(message);
})();


/* ══════════════════════════════════
   6. SCROLL REVEAL ANIMATIONS
   Observes .reveal elements and adds
   .visible class when they enter view.
══════════════════════════════════ */
(function initScrollReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });
})();