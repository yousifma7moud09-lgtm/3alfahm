/* ===================== عالفحم — site js ===================== */
(function () {
  'use strict';

  /* ---------------- menu data (from the restaurant's official menu) ---------------- */
  var MENU = [
    { id: 'beef', name: 'برجر لحمة', note: 'الأسعار للـ ١٨٠ جم – ٢٥٠ جم.', items: [
      { n: 'Original Cheese Burger', p: '147 – 187' },
      { n: 'Sweet Pulled Burger', p: '176 – 210', isNew: true },
      { n: 'Cowboy Burger', p: '167 – 202' },
      { n: 'House Burger', p: '174 – 206' },
      { n: 'Nachos Burger', p: '170 – 202' },
      { n: 'Super Star Burger', p: '169 – 202' },
      { n: 'Fire Fingers Burger', p: '170 – 205' },
      { n: 'Cordon Burger', p: '190 – 211' },
      { n: 'El Balady Box', p: '203 – 230' },
      { n: 'Arab 92', p: '183 – 211' }
    ]},
    { id: 'smash', name: 'سماش برجر', note: 'سماش مضغوط على الفحم.', items: [
      { n: 'Classic Smash Dubale', p: '190', isNew: true },
      { n: 'Mushromello Burger', p: '210' },
      { n: 'B & R Burger', p: '200' },
      { n: 'Nacho Cacho Burger', p: '210', isNew: true }
    ]},
    { id: 'chicken', name: 'برجر فراخ', note: 'الأسعار فولكانو – دراجون.', items: [
      { n: 'Smoked Chicken', p: '173 – 220' },
      { n: 'Sweet Pulled Chicken', p: '200 – 233', isNew: true },
      { n: 'Fire Chicken', p: '198 – 230', hot: true },
      { n: 'Cowboy Chicken', p: '194 – 230' },
      { n: 'Ranch Chicken', p: '192 – 227' },
      { n: 'Zinger Chicken', p: '182' },
      { n: 'Ratito Chicken', p: '254' },
      { n: 'Creamy Lava Chicken', p: '194 – 228' },
      { n: 'Chicken Hickory Burger', p: '154' }
    ]},
    { id: 'big', name: 'ساندوتشات كبيرة', note: 'ساندوتشات تملّي.', items: [
      { n: 'Chicken Crunchy', p: '150' },
      { n: 'Mega Smoked Ranch', p: '217', hot: true },
      { n: 'Mega Fire Crunchy', p: '226' },
      { n: 'Big Chili Nachos', p: '205' }
    ]},
    { id: 'mix', name: 'وجبات ميكس', note: 'ميكس لحمة وفراخ مع بعض.', items: [
      { n: 'Italiano Chicken', p: '241' },
      { n: 'Hickory Chicken', p: '243' },
      { n: 'New Mushroom Chicken', p: '265', isNew: true },
      { n: 'Fire Chicken Strips', p: '243' },
      { n: 'Smoked Chicken', p: '258' },
      { n: 'Sweet Chili Chicken', p: '311' },
      { n: 'Mix Chicken', p: '263' },
      { n: 'Special Mix Grill', p: '263' },
      { n: 'Special House Ranch', p: '311' },
      { n: 'Super Mix Kicks', p: '348', hot: true },
      { n: 'Mix Queen', p: '305' },
      { n: 'House Steak', p: '363', isNew: true },
      { n: 'Mix Beef 180', p: '358' },
      { n: 'Mix Beef 250', p: '378' }
    ]},
    { id: 'burgermeal', name: 'وجبات برجر', note: 'مع بطاطس ومشروب.', items: [
      { n: 'Mac & Cheese Burger', p: '251' },
      { n: 'Nachos Burger', p: '243' },
      { n: 'Sweet Chinese Burger', p: '253' },
      { n: 'Fatta Burger', p: '283' },
      { n: 'Super Star Burger', p: '243' },
      { n: 'Fahita Burger', p: '283' }
    ]},
    { id: 'appetizers', name: 'مقبلات', note: 'الحجم M – L.', items: [
      { n: 'Regular Fries', p: '58 – 66' },
      { n: 'Family Fries', p: '183 – 249' },
      { n: 'Cheese Fries', p: '75' },
      { n: 'Onion Rings', p: '55' },
      { n: 'Texas Fries', p: '111' },
      { n: 'Special Fries', p: '108' },
      { n: 'Coleslaw', p: '39' },
      { n: 'Chilli Crunchy Fries', p: '161', isNew: true }
    ]},
    { id: 'hotdog', name: 'هوت دوج', note: '', items: [
      { n: 'Classic Hot Dog', p: '96' },
      { n: 'Chili Hot Dog', p: '102' }
    ]},
    { id: 'diet', name: 'وجبات دايت', note: 'مشوي مع سلطة أو خضار وريز أو مكرونة.', items: [
      { n: 'Mix Grill', p: '248' },
      { n: 'Chicken Meal (250g)', p: '227' }
    ]},
    { id: 'rizo', name: 'ريزو', note: '', items: [
      { n: 'Rizo Crispy', p: '135', isNew: true },
      { n: 'Rizzo Strips', p: '128' },
      { n: 'Rizo Breast', p: '128' }
    ]},
    { id: 'pasta', name: 'مكرونة', note: '', items: [
      { n: 'Special Negresco', p: '158' },
      { n: 'Negresco Burger', p: '178' },
      { n: 'Mac & Cheese Burger', p: '214' },
      { n: 'Mac & Cheese Chicken', p: '206' }
    ]},
    { id: 'kids', name: 'وجبات أطفال', note: 'فرايز وبيبسي ولعبة.', items: [
      { n: 'Baby Chicken Burger', p: '124' },
      { n: 'Baby Beef Burger', p: '124' }
    ]},
    { id: 'drinks', name: 'مشروبات', note: '', items: [
      { n: 'Mineral Water', p: '15' },
      { n: 'V Cola', p: '30' },
      { n: 'Cola Mushine', p: '38' },
      { n: 'Diva', p: '20' },
      { n: 'Fresh Mango Juice', p: '25' }
    ]}
  ];

  var AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function arNum(s) {
    return String(s).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  /* ---------------- menu rendering ---------------- */
  var tabsEl = document.getElementById('tabs');
  var gridEl = document.getElementById('menuGrid');

  function renderTabs(active) {
    tabsEl.innerHTML = '';
    MENU.forEach(function (cat, i) {
      var b = document.createElement('button');
      b.className = 'tab' + (i === active ? ' is-on' : '');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === active ? 'true' : 'false');
      b.textContent = cat.name;
      b.addEventListener('click', function () {
        renderTabs(i);
        renderItems(i);
      });
      tabsEl.appendChild(b);
    });
  }

  function renderItems(i) {
    var cat = MENU[i];
    gridEl.innerHTML = '';
    var head = document.createElement('p');
    head.style.cssText = 'grid-column:1/-1;color:#a89d93;font-size:14px;margin:0 0 6px';
    head.textContent = cat.note || '';
    if (!cat.note) head.style.display = 'none';
    gridEl.appendChild(head);

    cat.items.forEach(function (it, idx) {
      var row = document.createElement('div');
      row.className = 'mitem';
      row.style.animationDelay = Math.min(idx * 28, 320) + 'ms';

      var body = document.createElement('div');
      body.className = 'mitem__body';
      var nm = document.createElement('div');
      nm.className = 'mitem__name';
      nm.textContent = it.n;
      body.appendChild(nm);
      if (it.isNew) {
        var nw = document.createElement('span');
        nw.textContent = 'جديد';
        nw.style.cssText = 'display:inline-block;margin-top:6px;font-size:10.5px;font-weight:700;color:#7fe08a;border:1px solid rgba(127,224,138,.35);background:rgba(127,224,138,.08);border-radius:999px;padding:2px 9px';
        body.appendChild(nw);
      }
      if (it.hot) {
        var tag = document.createElement('span');
        tag.textContent = 'الأكثر طلبًا';
        tag.style.cssText = 'display:inline-block;margin-top:6px;font-size:10.5px;font-weight:700;color:#ff9a3c;border:1px solid rgba(255,154,60,.35);background:rgba(255,154,60,.08);border-radius:999px;padding:2px 9px';
        body.appendChild(tag);
      }

      var price = document.createElement('div');
      price.className = 'mitem__price';
      price.innerHTML = arNum(it.p) + ' <small>ج.م</small>';

      row.appendChild(body);
      row.appendChild(price);
      gridEl.appendChild(row);
    });
  }

  if (tabsEl && gridEl) {
    renderTabs(0);
    renderItems(0);
  }

  /* ---------------- intro ---------------- */
  var intro = document.getElementById('intro');
  var embers = document.getElementById('embers');

  if (embers) {
    for (var e = 0; e < 26; e++) {
      var s = document.createElement('span');
      s.className = 'ember';
      var size = 2 + Math.random() * 5;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (Math.random() * 100) + '%';
      s.style.animationDuration = (1.6 + Math.random() * 1.8) + 's';
      s.style.animationDelay = (Math.random() * 1.2) + 's';
      embers.appendChild(s);
    }
  }

  var ended = false;
  function endIntro() {
    if (ended) return;
    ended = true;
    if (intro) intro.classList.add('is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    setTimeout(function () {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
    }, 950);
  }

  if (intro) {
    // 3D intro: the burger builds in 3D for ~15s, then the site opens
    setTimeout(endIntro, 15000);
    intro.addEventListener('click', endIntro);
    window.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') endIntro();
    });
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(endIntro, 350);
    }
  } else {
    document.body.classList.remove('is-loading');
  }

  /* ---------------- scroll reveal ---------------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- header on scroll ---------------- */
  var head = document.getElementById('head');
  var lastY = 0;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (head) head.classList.toggle('is-stuck', y > 40);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- hero parallax ---------------- */
  var frame = document.querySelector('.hero__frame');
  var ring = document.querySelector('.hero__ring');
  if (frame && window.matchMedia('(min-width: 981px)').matches &&
      !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        frame.style.transform = 'translateY(' + (y * 0.055) + 'px)';
        if (ring) ring.style.marginTop = (y * -0.04) + 'px';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------------- gallery lightbox ---------------- */
  var gal = document.querySelectorAll('.gal__item img');
  if (gal.length) {
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:150;display:none;place-items:center;background:rgba(5,4,3,.92);backdrop-filter:blur(6px);padding:24px;cursor:zoom-out';
    var big = document.createElement('img');
    big.style.cssText = 'max-width:100%;max-height:90vh;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.8)';
    box.appendChild(big);
    document.body.appendChild(box);
    box.addEventListener('click', function () { box.style.display = 'none'; });
    window.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') box.style.display = 'none'; });
    gal.forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () {
        big.src = img.currentSrc || img.src;
        box.style.display = 'grid';
      });
    });
  }

  /* ---------------- year ---------------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
