/* ==========================================================================
   Bilingual EN / ID toggle — Doni Purnama portfolio
   Default: English. Persists choice in localStorage and supports ?lang=id
   ========================================================================== */

const I18N = {
  en: {
    "skip": "Skip to work",
    "deck.coverTag": "PORTFOLIO · 2026",
    "hero.headline": "Content that earns attention",
    "deck.coverHeadline": "Content that earns attention.",
    "deck.coverSub": "Social media and content for brands in Pontianak — research, scripts, shoots, edits and feeds.",
    "deck.approachTitle": "How I work",
    "deck.approach1": "Read the account and its audience before chasing a trend.",
    "deck.approach2": "Plan the month in one sitting, then publish on schedule.",
    "deck.approach3": "Keep one voice across every post.",
    "deck.thanks": "Thank you for your time.",
    "marquee": "IDEAS ✳ RESEARCH ✳ SCRIPT ✳ SHOOT ✳ EDIT ✳ DESIGN ✳ FEEDS ✳ CLIENTS ✳ REPEAT ✳ ",
    "rail.role": "Content maker / strategist",
    "status.available": "Available for work",
    "role.headline": "THE WHOLE PROCESS.",
    "role.clarify": "VERDE Creative manages the accounts. I make the pieces.",
    "work.headline": "SELECTED WORK",
    "contact.headline": "LET'S MAKE SOMETHING VISIBLE.",
    "nav.about": "About", "nav.services": "My role", "nav.work": "Work",
    "nav.numbers": "Impact", "nav.hire": "Let's talk",

    "hero.note2": "Co-founder, VERDE Creative · Content ideas, scripts, shooting, editing & feeds",
    "hero.badgeNum": "MADE", "hero.badgeLabel": "by me",
    "role.label": "02 — My role",
    "role.title": "I make the posts, reels and carousels people see.",
    "role.intro": "VERDE Creative manages the accounts. Inside the agency, I own the content process end to end — from the first trend idea to the final feed layout. The four pieces shown for each brand below are work I made myself.",
    "role1.title": "Trend & idea research", "role1.body": "Finding the angle worth making — what the audience cares about right now.",
    "role2.title": "Scripting", "role2.body": "Writing the hook, the flow and the words that sound like the brand.",
    "role3.title": "Shooting", "role3.body": "Directing and capturing the footage, on location when the story needs it.",
    "role4.title": "Video editing", "role4.body": "Cutting, pacing, captions and sound for short-form that holds attention.",
    "role5.title": "Feed editing", "role5.body": "Designing carousels and grids so the whole feed reads as one brand.",
    "role6.title": "Publishing & scheduling", "role6.body": "Getting each piece out at the right moment, on every platform.",
    "work.title2": "Four pieces per brand. Made by me.",
    "work.intro2": "Four pieces from each brand. Open any one to see it live.",
    "work.note": "Individual pieces I created as part of VERDE Creative's work. The accounts are managed by the agency.",
    "viewPost": "View post ↗",
    "status.ongoing": "Ongoing", "status.completed": "Completed client",

    "hero.eyebrow": "Social Media & Content Strategist · Pontianak, Indonesia",
    "hero.title": "I make the posts, reels and feeds for seven brands.",
    "hero.lede": "I research the trend, write the script, shoot the footage, edit the video and shape the feed — the whole content process, piece by piece.",
    "hero.ctaWork": "See the work", "hero.ctaMail": "Get in touch",
    "hero.note": "Co-founder, VERDE Creative · Open to roles & collaborations",
    "hero.badge": "brands managed",
    "hero.caption": "IDEAS · SCRIPT · SHOOT · EDIT",

    "stat.brands": "Brands managed", "stat.posts": "Posts published / month",
    "stat.renewed": "Clients who renewed", "stat.community": "Combined community",
    "stat.posts2": "Posts published every month",
    "stat.renewed2": "Clients who came back for more",
    "stat.community2": "People across managed accounts",

    "about.label": "01 — About",
    "about.title": "I research, write, shoot and edit it myself.",
    "about.p1": "I'm Doni Purnama. I started VERDE Creative in Pontianak with two partners in 2023, and the three of us still work on the accounts together. I handle trend research, scripts, short-form editing, graphic design and client relations for seven brands.",
    "about.p2": "On wedding days I work as an Event Runner at Sapphire Wedding Organization. Before that I served customers at Miss Evelyn Cake & Pastry. Both jobs taught me to stay calm when plans change and to do what I said I would.",
    "about.p3": "I have a Digital Business degree from Sabda Setia Institute of Technology and Business (GPA 3.90/4.00, full scholarship). I speak Bahasa Indonesia and Teochew, and work in English (PTE B2).",
    "about.cap": "Pontianak, West Kalimantan · Indonesia",
    "about.metaBased": "Based", "about.metaBasedVal": "Pontianak, ID",
    "about.metaLang": "Languages", "about.metaLangVal": "ID · EN · Teochew",
    "about.metaFocus": "Focus", "about.metaFocusVal": "Content · Video · Feed",

    "services.label": "02 — What I do",
    "services.title": "The craft behind the feed.",
    "services.intro": "I plan, make and publish content for seven brands through VERDE Creative.",
    "svc1.title": "Social media management", "svc1.body": "Strategy, account operations and day-to-day publishing across Instagram and TikTok.",
    "svc2.title": "Content creation", "svc2.body": "Captions, carousels, copy and creative direction that sound like your brand, not a bot.",
    "svc3.title": "Short-form video", "svc3.body": "Reels and TikToks cut for the first three seconds, with captions and sound that carry the story.",
    "svc4.title": "Editorial calendars", "svc4.body": "Monthly planning systems that keep seven accounts consistent, on-brand and on time.",
    "svc5.title": "Client & community care", "svc5.body": "Clear communication, honest feedback loops and relationships built to last.",
    "svc6.title": "Event & campaign content", "svc6.body": "On-the-ground content for events, launches and the moments a brand wants remembered.",

    "work.label": "03 — Selected work",
    "work.title": "Seven brands, four pieces each, all made by me.",
    "work.intro": "A selection of accounts I plan, produce and grow through VERDE Creative. Tap through to see the live work.",
    "years": "yrs", "year": "year", "months": "months", "followers": "followers",
    "viewAccount": "View account ↗",
    "brand1.sector": "Optical retail", "brand1.platform": "Instagram & TikTok",
    "brand1.desc": "Eyewear brand in Pontianak with licensed optometrists. Product education, testimonials and promotions with a clean, trustworthy visual system.",
    "brand2.sector": "Dental clinic", "brand2.platform": "Instagram & TikTok",
    "brand2.desc": "Patient education and trust-building content for a Pontianak dental practice — before/afters, dentist profiles and practical oral-care advice.",
    "brand3.sector": "Private villas", "brand3.platform": "Instagram",
    "brand3.desc": "A Bali-inspired private villa ecosystem in Kalimantan. Slow-living storytelling, room tours and community building for an exclusive property.",
    "brand4.sector": "Eye specialist", "brand4.platform": "Instagram",
    "brand4.desc": "Cataract and retina specialist. Approachable, educational eye-health content that makes clinical topics feel human and clear.",
    "brand5.sector": "Eye specialist", "brand5.platform": "Instagram",
    "brand5.desc": "Cataract, paediatric eye care and neuro-ophthalmology. Clear explainers and reassuring patient stories for a specialist practice.",
    "brand6.sector": "Optical retail", "brand6.platform": "Instagram & TikTok",
    "brand6.desc": "A trusted optical store serving Pontianak since 1992. Modernising a legacy brand with testimonials, product highlights and a warmer feed.",
    "brand7.sector": "Private school", "brand7.platform": "Instagram & TikTok", "brand7.tenure": "Ongoing",
    "brand7.desc": "A Christian school in Kubu Raya. Admissions, classroom activities and community storytelling that gives parents a real feel for the school.",

    "numbers.label": "04 — Impact",
    "numbers.title": "The work, in numbers.",
    "numbers.note": "Figures are based on accounts managed through VERDE Creative and are verifiable on the live profiles linked above.",

    "contact.label": "04 — Contact",
    "contact.title": "Let's talk about your brand's content.",
    "contact.lede": "Open to full-time roles, retainers and collaborations in Indonesia and abroad. Send the brief, the brand, or just the problem.",
    "contact.emailLabel": "Email", "contact.linkedinLabel": "LinkedIn",
    "contact.igLabel": "Agency",

    "foot.tag": "Content ideas · Script · Shoot · Edit", "foot.top": "Back to top ↑"
  },

  id: {
    "skip": "Lewati ke karya",
    "deck.coverTag": "PORTOFOLIO · 2026",
    "hero.headline": "Konten yang layak diperhatikan",
    "deck.coverHeadline": "Konten yang layak diperhatikan.",
    "deck.coverSub": "Media sosial dan konten untuk brand di Pontianak — riset, naskah, syuting, edit, dan feed.",
    "deck.approachTitle": "Cara saya bekerja",
    "deck.approach1": "Baca akun dan audiensnya dulu, baru lihat tren.",
    "deck.approach2": "Rencanakan sebulan sekali, lalu terbitkan sesuai jadwal.",
    "deck.approach3": "Jaga satu suara di setiap postingan.",
    "deck.thanks": "Terima kasih atas waktunya.",
    "marquee": "IDE ✳ RISET ✳ NASKAH ✳ SYUTING ✳ EDIT ✳ DESAIN ✳ FEED ✳ KLIEN ✳ ULANG ✳ ",
    "rail.role": "Pembuat konten / strategist",
    "status.available": "Tersedia untuk kerja",
    "role.headline": "SELURUH PROSES.",
    "role.clarify": "VERDE Creative yang mengelola akun. Aku yang membuat karyanya.",
    "work.headline": "KARYA PILIHAN",
    "contact.headline": "MARI BUAT SESUATU YANG TERLIHAT.",
    "nav.about": "Tentang", "nav.services": "Peran saya", "nav.work": "Karya",
    "nav.numbers": "Dampak", "nav.hire": "Mari bicara",

    "hero.note2": "Co-founder, VERDE Creative · Ide konten, naskah, syuting, editing video & feed",
    "hero.badgeNum": "DIBUAT", "hero.badgeLabel": "oleh saya",
    "role.label": "02 — Peran saya",
    "role.title": "Aku yang membuat postingan, reel, dan carousel yang dilihat orang.",
    "role.intro": "VERDE Creative yang mengelola akun. Di dalam agensi, aku memegang proses konten dari awal hingga akhir — dari ide tren pertama sampai tata letak feed terakhir. Empat karya per brand di bawah ini semuanya dibuat olehku sendiri.",
    "role1.title": "Riset tren & ide", "role1.body": "Mencari sudut yang layak dibuat — apa yang sedang diperhatikan audiens.",
    "role2.title": "Penulisan naskah", "role2.body": "Menulis hook, alur, dan kata-kata yang terdengar seperti brandnya.",
    "role3.title": "Syuting", "role3.body": "Mengarahkan dan merekam footage, termasuk ke lokasi saat ceritanya membutuhkan.",
    "role4.title": "Editing video", "role4.body": "Memotong, mengatur ritme, subtitle, dan suara untuk short-form yang terus ditonton.",
    "role5.title": "Editing feed", "role5.body": "Mendesain carousel dan grid agar seluruh feed terbaca sebagai satu brand.",
    "role6.title": "Publikasi & penjadwalan", "role6.body": "Memastikan setiap karya tayang di waktu yang tepat di semua platform.",
    "work.title2": "Empat karya per brand. Dibuat olehku.",
    "work.intro2": "Empat karya dari setiap brand. Klik salah satu untuk melihatnya langsung.",
    "work.note": "Karya individual yang kubuat sebagai bagian dari VERDE Creative. Akun dikelola oleh agensi.",
    "viewPost": "Lihat karya ↗",
    "status.ongoing": "Berjalan", "status.completed": "Klien selesai",

    "hero.eyebrow": "Strategi Media Sosial & Konten · Pontianak, Indonesia",
    "hero.title": "Aku yang membuat postingan, reel, dan feed untuk tujuh brand.",
    "hero.lede": "Aku mencari tren, menulis naskah, merekam footage, mengedit video, dan membentuk feed — seluruh proses konten, satu per satu.",
    "hero.ctaWork": "Lihat karya", "hero.ctaMail": "Hubungi saya",
    "hero.note": "Co-founder, VERDE Creative · Terbuka untuk peran & kolaborasi",
    "hero.badge": "brand ditangani",
    "hero.caption": "IDE · NASKAH · SYUTING · EDIT",

    "stat.brands": "Brand yang ditangani", "stat.posts": "Konten / bulan",
    "stat.renewed": "Klien yang kembali", "stat.community": "Komunitas gabungan",
    "stat.posts2": "Konten diterbitkan setiap bulan",
    "stat.renewed2": "Klien yang kembali bekerja sama",
    "stat.community2": "Orang di seluruh akun yang ditangani",

    "about.label": "01 — Tentang",
    "about.title": "Aku yang riset, menulis, syuting, dan mengeditnya sendiri.",
    "about.p1": "Saya Doni Purnama. Saya mendirikan VERDE Creative di Pontianak bersama dua partner pada 2023, dan kami bertiga masih menangani akun yang sama. Saya mengerjakan riset tren, naskah, edit video pendek, desain grafis, dan hubungan klien untuk tujuh brand.",
    "about.p2": "Saat ada acara pernikahan, saya bekerja sebagai Event Runner di Sapphire Wedding Organization. Sebelumnya saya melayani pelanggan di Miss Evelyn Cake & Pastry. Dua pekerjaan itu mengajarkan saya tetap tenang saat rencana berubah dan melakukan apa yang sudah saya janjikan.",
    "about.p3": "Saya lulus Bisnis Digital dari Institut Teknologi dan Bisnis Sabda Setia (IPK 3,90/4,00, beasiswa penuh). Saya berbicara dalam Bahasa Indonesia dan Teochew, dan bekerja dalam bahasa Inggris (PTE B2).",
    "about.cap": "Pontianak, Kalimantan Barat · Indonesia",
    "about.metaBased": "Berdomicili", "about.metaBasedVal": "Pontianak, ID",
    "about.metaLang": "Bahasa", "about.metaLangVal": "ID · EN · Teochew",
    "about.metaFocus": "Fokus", "about.metaFocusVal": "Konten · Video · Feed",

    "services.label": "02 — Yang saya lakukan",
    "services.title": "Kerajinan di balik feed.",
    "services.intro": "Saya merencanakan, membuat, dan mempublikasikan konten untuk tujuh brand lewat VERDE Creative.",
    "svc1.title": "Manajemen media sosial", "svc1.body": "Strategi, operasional akun, dan publikasi harian di Instagram dan TikTok.",
    "svc2.title": "Pembuatan konten", "svc2.body": "Caption, carousel, copy, dan arah kreatif yang terdengar seperti brandmu, bukan robot.",
    "svc3.title": "Video pendek", "svc3.body": "Reels dan TikTok yang dipotong untuk tiga detik pertama, dengan subtitle dan suara yang membawa cerita.",
    "svc4.title": "Kalender editorial", "svc4.body": "Sistem perencanaan bulanan yang menjaga tujuh akun tetap konsisten, sesuai brand, dan tepat waktu.",
    "svc5.title": "Perawatan klien & komunitas", "svc5.body": "Komunikasi yang jelas, feedback yang jujur, dan relasi yang dibangun untuk jangka panjang.",
    "svc6.title": "Konten acara & kampanye", "svc6.body": "Konten langsung di lokasi untuk acara, peluncuran, dan momen yang ingin dikenang brand.",

    "work.label": "03 — Karya pilihan",
    "work.title": "Tujuh brand, empat karya per brand, semuanya dibuat olehku.",
    "work.intro": "Sebagian akun yang saya rencanakan, produksi, dan kembangkan lewat VERDE Creative. Klik untuk melihat karyanya langsung.",
    "years": "thn", "year": "tahun", "months": "bulan", "followers": "pengikut",
    "viewAccount": "Lihat akun ↗",
    "brand1.sector": "Toko optik", "brand1.platform": "Instagram & TikTok",
    "brand1.desc": "Brand kacamata di Pontianak dengan optometris berizin. Edukasi produk, testimoni, dan promosi dengan sistem visual yang bersih dan dipercaya.",
    "brand2.sector": "Klinik gigi", "brand2.platform": "Instagram & TikTok",
    "brand2.desc": "Edukasi pasien dan konten pembangun kepercayaan untuk praktik gigi di Pontianak — before/after, profil dokter, dan saran perawatan gigi yang praktis.",
    "brand3.sector": "Villa privat", "brand3.platform": "Instagram",
    "brand3.desc": "Ekosistem villa privat bergaya Bali di Kalimantan. Storytelling slow living, room tour, dan pembangunan komunitas untuk properti eksklusif.",
    "brand4.sector": "Dokter mata", "brand4.platform": "Instagram",
    "brand4.desc": "Spesialis katarak dan retina. Konten kesehatan mata yang ramah dan edukatif sehingga topik medis terasa manusiawi dan jelas.",
    "brand5.sector": "Dokter mata", "brand5.platform": "Instagram",
    "brand5.desc": "Katarak, perawatan mata anak, dan neuro-oftalmologi. Penjelasan yang jelas serta kisah pasien yang menenangkan untuk praktik spesialis.",
    "brand6.sector": "Toko optik", "brand6.platform": "Instagram & TikTok",
    "brand6.desc": "Toko optik terpercaya yang melayani Pontianak sejak 1992. Memperbarui brand legendaris lewat testimoni, sorotan produk, dan feed yang lebih hangat.",
    "brand7.sector": "Sekolah swasta", "brand7.platform": "Instagram & TikTok", "brand7.tenure": "Berjalan",
    "brand7.desc": "Sekolah Kristen di Kubu Raya. Penerimaan siswa, aktivitas kelas, dan storytelling komunitas yang memberi orang tua gambaran nyata tentang sekolah.",

    "numbers.label": "04 — Dampak",
    "numbers.title": "Karyanya, dalam angka.",
    "numbers.note": "Angka didasarkan pada akun yang ditangani melalui VERDE Creative dan dapat diverifikasi pada profil langsung di atas.",

    "contact.label": "04 — Kontak",
    "contact.title": "Mari bicara soal konten brandmu.",
    "contact.lede": "Terbuka untuk peran full-time, retainer, dan kolaborasi di Indonesia maupun luar negeri. Kirim brief, brand, atau masalahnya.",
    "contact.emailLabel": "Email", "contact.linkedinLabel": "LinkedIn",
    "contact.igLabel": "Agensi",

    "foot.tag": "Ide konten · Naskah · Syuting · Edit", "foot.top": "Kembali ke atas ↑"
  }
};

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('langToggle');
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang');
  if (!['en', 'id'].includes(lang)) {
    lang = localStorage.getItem('dp-lang') || 'en';
  }

  function apply(next) {
    lang = next;
    root.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.title = lang === 'id'
      ? 'Doni Purnama — Pembuat Konten & Strategist'
      : 'Doni Purnama — Content maker & strategist';
    try { localStorage.setItem('dp-lang', lang); } catch (e) {}
  }

  apply(lang);
  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(lang === 'en' ? 'id' : 'en');
    });
  }
})();

/* ==========================================================================
   Autoplay video previews.
   Videos are NOT downloaded until they are close to the viewport (data-src).
   This keeps the initial page light and lets every reel start reliably.
   All files are H.264 / yuv420p with fast-start for broad browser support.
   ========================================================================== */
(function () {
  var videos = Array.prototype.slice.call(document.querySelectorAll('video.post-video'));
  if (!videos.length) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function load(v) {
    if (v.dataset.loaded) return;
    var src = v.getAttribute('data-src');
    if (!src) return;
    v.dataset.loaded = '1';
    v.src = src;
    v.load();
  }

  function play(v) {
    if (reduceMotion || document.hidden) return;
    v.muted = true;
    var p = v.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  function inView(v) {
    var r = v.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }

  videos.forEach(function (v) {
    v.muted = true;
    v.setAttribute('playsinline', '');
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          load(e.target);
          play(e.target);
        } else {
          e.target.pause();
        }
      });
    }, { rootMargin: '300px 0px', threshold: 0.01 });
    videos.forEach(function (v) { io.observe(v); });
  } else {
    videos.forEach(function (v) { load(v); });
  }

  document.addEventListener('visibilitychange', function () {
    videos.forEach(function (v) {
      if (document.hidden) v.pause();
      else if (inView(v)) play(v);
    });
  });
})();

/* ==========================================================================
   Motion: section-by-section reveals, headline/card wipes, scroll-linked
   drift, an active nav marker and the progress bar. One rAF pass handles
   everything that tracks scroll, so lower sections still animate when you
   actually reach them. Reduced-motion users get the static layout.
   ========================================================================== */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Headlines get a print-style wipe instead of the default fade.
  Array.prototype.forEach.call(document.querySelectorAll('.hero h1, .section h2'), function (el) {
    el.classList.add('wipe');
  });

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal, .wipe'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var bar = document.querySelector('.progress');
  var portrait = document.querySelector('.portrait-frame');
  var numbers = Array.prototype.map.call(document.querySelectorAll('.sec-num'), function (el) {
    return { el: el, speed: 0.035 };
  });
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-nav a'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var ticking = false;

  function clamp(value, limit) {
    return Math.max(-limit, Math.min(limit, value)).toFixed(1) + 'px';
  }

  function update() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) {
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0) + ')';
    }

    var active = -1;
    var shortest = Infinity;
    sections.forEach(function (section, i) {
      if (!section) return;
      var distance = Math.abs(section.getBoundingClientRect().top - window.innerHeight * 0.28);
      if (distance < shortest) { shortest = distance; active = i; }
    });
    if (window.scrollY < window.innerHeight * 0.5) active = -1;
    navLinks.forEach(function (link, i) { link.classList.toggle('active', i === active); });

    if (!reduceMotion) {
      if (portrait) {
        var r = portrait.getBoundingClientRect();
        portrait.style.setProperty('--parallax', clamp((r.top + r.height / 2 - window.innerHeight / 2) * -0.055, 56));
      }
      numbers.forEach(function (item) {
        var box = item.el.getBoundingClientRect();
        item.el.style.setProperty('--parallax', clamp((box.top + box.height / 2 - window.innerHeight / 2) * -item.speed, 40));
      });
    }
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
})();
