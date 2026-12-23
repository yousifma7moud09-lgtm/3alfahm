/* ===================== عالفحم — site js ===================== */
(function () {
  'use strict';

  /* ---------------- menu data (from the restaurant's official menu) ---------------- */
  var MENU = [
    { id: 'beef', name: 'برجر لحمة', note: 'لحمة مشوية على الفحم، عيش طازة وصوصات بيتنا.', items: [
      { n: 'Original Cheese Burger', p: '118 – 143' },
      { n: 'Sweet Pulled Burger', p: '143 – 169' },
      { n: 'Cowboy Burger', p: '136 – 163' },
      { n: 'House Burger', p: '145 – 170' },
      { n: 'Nachos Burger', p: '137 – 163' },
      { n: 'Super Star Burger', p: '138 – 164' },
      { n: 'Fire Fingers Burger', p: '137 – 165' },
      { n: 'Cordon Burger', p: '156 – 179' },
      { n: 'Burger & Steak', p: '192 – 202' },
      { n: 'El Baladi Youkal Burger', p: '171 – 193' },
      { n: 'Arab 92', p: '153 – 175' }
    ]},
    { id: 'smash', name: 'سماش برجر', note: 'دبل سماش مضغوط على الفحم.', items: [
      { n: 'Classic Smash Burger', p: '157' },
      { n: 'Mushromello Burger', p: '178' },
      { n: 'B and R Burger', p: '169' },
      { n: 'Nacho Cacho Burger', p: '171', hot: true }
    ]},
    { id: 'chicken', name: 'برجر فراخ', note: '', items: [
      { n: 'Smoked Chicken Burger', p: '140 – 178' },
      { n: 'Sweet Pulled Chicken Burger', p: '163 – 192' },
      { n: 'Fire Chicken Burger', p: '156 – 190' },
      { n: 'Fire Brid Burger', p: '166 – 185' },
      { n: 'Cowboy Chicken Burger', p: '156 – 190' },
      { n: 'Ranch Chicken Burger', p: '157 – 191' },
      { n: 'Zinger Chicken Burger', p: '138' },
      { n: 'Ratito Chicken Sandwich', p: '204' },
      { n: 'Creamy Lava Chicken Sandwich', p: '154 – 189' },
      { n: 'Chicken Hickory Burger', p: '120' }
    ]},
    { id: 'big', name: 'ساندوتشات كبيرة', note: 'ساندوتشات تملّي.', items: [
      { n: 'Chicken Crunchy Sandwich', p: '120' },
      { n: 'Mega Smoked Ranch Sandwich', p: '182', hot: true },
      { n: 'Mega Fire Crunchy Sandwich', p: '190' },
      { n: 'Big Chili Nachos Sandwich', p: '169' }
    ]},
    { id: 'mix', name: 'وجبات ميكس', note: 'ميكس لحمة وفراخ مع بعض.', items: [
      { n: 'Italiano Chicken Meal', p: '191' },
      { n: 'Hickory Chicken Meal', p: '193' },
      { n: 'Mushroom Chicken Meal', p: '220' },
      { n: 'Fire Chicken Strips Meal', p: '195' },
      { n: 'Smoked Chicken Meal', p: '215' },
      { n: 'Sweet Chili Chicken', p: '273' },
      { n: 'Mix Chicken Meal', p: '225' },
      { n: 'Special Mix Grill Meal', p: '225' },
      { n: 'Special House Ranch Meal', p: '269' },
      { n: 'Super Mix Kicks Meal', p: '295', hot: true },
      { n: 'Mix Queen Meal', p: '268' },
      { n: 'Mix Beef Meal', p: '298 – 311' }
    ]},
    { id: 'burgermeal', name: 'وجبات برجر', note: '', items: [
      { n: 'Mac & Cheese Burger Meal', p: '209' },
      { n: 'Nachos Burger Meal', p: '199' },
      { n: 'Sweet and Sour Burger Meal', p: '203' },
      { n: 'Fatta Burger Meal', p: '232' },
      { n: 'Super Star Burger Meal', p: '196' },
      { n: 'Fajita Burger Meal', p: '237' }
    ]},
    { id: 'appetizers', name: 'مقبلات', note: '', items: [
      { n: 'Regular Fries', p: '44 – 51' },
      { n: 'Family Fries', p: '154 – 199' },
      { n: 'Cheese Fries', p: '58' },
      { n: 'Onion Rings', p: '50' },
      { n: 'Texas Fries', p: '91' },
      { n: 'Special Fries', p: '87' },
      { n: 'Coleslaw', p: '30' },
      { n: 'Chili Crunchy Fries', p: '131' }
    ]},
    { id: 'hotdog', name: 'هوت دوج', note: '', items: [
      { n: 'Classic Hot Dog', p: '79' },
      { n: 'Chili Hot Dog', p: '93' }
    ]},
    { id: 'diet', name: 'وجبات دايت', note: 'مشوي مع سلطة أو خضار وريز أو مكرونة.', items: [
      { n: 'Mix Grill Meal', p: '207' },
      { n: 'Grilled Chicken Breasts Meal', p: '186' }
    ]},
    { id: 'rizo', name: 'ريزو', note: '', items: [
      { n: 'Rizzo Crispy', p: '109' },
      { n: 'Rizzo Strips', p: '104' },
      { n: 'Rizzo Breast', p: '104' }
    ]},
    { id: 'pasta', name: 'مكرونة', note: '', items: [
      { n: 'Special Negresco Pasta', p: '130' },
      { n: 'Negresco Burger Pasta', p: '154' },
      { n: 'Mac & Cheese Burger Pasta', p: '170' },
      { n: 'Mac & Cheese Chicken Pasta', p: '160' }
    ]},
    { id: 'kids', name: 'وجبات أطفال', note: 'فرايز وبيبسي ولعبة.', items: [
      { n: 'Baby Chicken Burger Kids Meal', p: '100' },
      { n: 'Baby Beef Burger Kids Meal', p: '100' }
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
    // the burger builds itself in ~2.2s, then the name shows and the site opens
    setTimeout(endIntro, 2650);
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
