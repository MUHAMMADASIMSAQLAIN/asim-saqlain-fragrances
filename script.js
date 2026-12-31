(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const WHATSAPP = '923165101890';

  // ---------- Fragrance Catalog ----------
  const PRODUCTS = [
    {
      id: 'midnight-oud',
      name: 'Midnight Oud',
      kicker: 'Signature Extrait',
      tag: 'Bestseller',
      concentration: 'Extrait de Parfum · 50 ml · 30%',
      price: 4500,
      compareAt: 5500,
      rim: '#C49B59',
      img: 'assets/products/product-midnight-oud.png',
      short: 'Velvet dark rose, smoked agarwood, and warm amber crafted to linger well past midnight.',
      notesLine: 'Oud · Dark Rose · Amber',
      top: 'Bergamot, Saffron, Black Pepper',
      heart: 'Dark Rose, Jasmine, Amber',
      base: 'Pure Oud, Leather, Smoked Cedar, White Musk',
      moods: ['dark'],
      occs: ['evening', 'gift', 'signature']
    },
    {
      id: 'ruby-oud',
      name: 'Ruby Oud',
      kicker: 'Velvet Amber',
      tag: 'Evening Edit',
      concentration: 'Extrait de Parfum · 50 ml · 30%',
      price: 4500,
      compareAt: 5500,
      rim: '#B3434E',
      img: 'assets/products/product-dawn-veil.png',
      short: 'Crimson saffron and spiced rose melting into soft white musk and glowing resinous warmth.',
      notesLine: 'Saffron · Ruby Rose · Musk',
      top: 'Blood Orange, Bergamot, Saffron',
      heart: 'White Rose, Jasmine, Spiced Amber',
      base: 'Clean White Musk, Oud Resin, Sandalwood',
      moods: ['romantic'],
      occs: ['evening', 'gift', 'signature']
    },
    {
      id: 'emerald-intense',
      name: 'Emerald Intense',
      kicker: 'Woody Aromatic',
      tag: 'Collector Pick',
      concentration: 'Extrait de Parfum · 50 ml · 30%',
      price: 4500,
      compareAt: 5500,
      rim: '#2B8C72',
      img: 'assets/products/product-emerald-intense.png',
      short: 'Crisp cardamom and smoked cedar wrapped around refined leather and deep green woods.',
      notesLine: 'Cedar · Cardamom · Leather',
      top: 'Cardamom, Crisp Bergamot, Vetiver Leaf',
      heart: 'Clary Sage, Smoked Cedar, Iris',
      base: 'Leather, Patchouli, Dark Oud, Ambergris',
      moods: ['green'],
      occs: ['signature', 'evening', 'gift']
    },
    {
      id: 'oceanic-edge',
      name: 'Oceanic Edge',
      kicker: 'Coastal Fresh',
      tag: 'All-Day Wear',
      concentration: 'Extrait de Parfum · 50 ml · 30%',
      price: 4500,
      compareAt: 5500,
      rim: '#5B84B1',
      img: 'assets/products/product-amber-dusk.png',
      short: 'Bright marine citrus balanced by warm tonka bean, amber mist, and effortless clean musk.',
      notesLine: 'Citrus · Amber · Tonka',
      top: 'Sicilian Lemon, Sea Salt, Mint',
      heart: 'Lavender, Warm Amber, Driftwood',
      base: 'Tonka Bean, Vanilla, White Musk',
      moods: ['fresh'],
      occs: ['signature', 'gift', 'evening']
    }
  ];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const fmtPKR = n => 'Rs ' + Number(n || 0).toLocaleString('en-PK');

  // Toast
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- Render Collection ----------
  $('#collection-grid').innerHTML = PRODUCTS.map(p => `
    <article class="card reveal" style="--rim:${p.rim}">
      <div class="card-img" onclick="openProduct('${p.id}')" role="button" tabindex="0" aria-label="View ${p.name} details">
        <span class="card-tag">${p.tag}</span>
        <img src="${p.img}" alt="${p.name} Extrait de Parfum bottle and box" width="1200" height="1500" loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <p class="card-kicker">${p.kicker}</p>
        <h3>${p.name}</h3>
        <p class="card-notes">${p.notesLine}</p>
        <p class="card-desc">${p.short}</p>
        <div class="card-price"><strong>${fmtPKR(p.price)}</strong><del>${fmtPKR(p.compareAt)}</del></div>
        <div class="card-actions">
          <button type="button" class="pill pill-solid" onclick="addToBag('${p.id}')">Add to Bag</button>
          <button type="button" class="pill" onclick="openProduct('${p.id}')">Details</button>
        </div>
      </div>
    </article>
  `).join('');

  // ---------- Quick-View Modal ----------
  const pm = $('#product-modal');
  window.openProduct = id => {
    const p = byId(id);
    if (!p) return;
    const waText = encodeURIComponent(`Assalam-o-Alaikum, I would like to order ${p.name} (${p.concentration}) — ${fmtPKR(p.price)}.`);
    $('#pm-content').innerHTML = `
      <img src="${p.img}" alt="${p.name} Extrait de Parfum">
      <div>
        <p class="eyebrow" style="margin-bottom:6px;">${p.kicker}</p>
        <h2 id="pm-title" style="font-size:2.4rem;margin-bottom:6px;">${p.name}</h2>
        <p style="font-size:0.78rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold);margin-bottom:14px;">${p.concentration}</p>
        <p style="margin-bottom:10px;">${p.short}</p>
        <div class="pm-notes">
          <div><strong>Top</strong> ${p.top}</div>
          <div><strong>Heart</strong> ${p.heart}</div>
          <div><strong>Base</strong> ${p.base}</div>
        </div>
        <div class="card-price" style="border:0;padding:0;margin-bottom:16px;"><strong>${fmtPKR(p.price)}</strong><del>${fmtPKR(p.compareAt)}</del></div>
        <div class="pm-actions">
          <button type="button" class="pill pill-solid" onclick="addToBag('${p.id}'); closeProduct();">Add to Bag</button>
          <a class="pill" href="https://wa.me/${WHATSAPP}?text=${waText}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        </div>
      </div>
    `;
    pm.showModal ? pm.showModal() : pm.setAttribute('open', '');
  };
  const closeProduct = () => (pm.close ? pm.close() : pm.removeAttribute('open'));
  window.closeProduct = closeProduct;
  $('#pm-close').onclick = closeProduct;
  pm.addEventListener('click', e => { if (e.target === pm) closeProduct(); });

  // ---------- Interactive Scent Finder ----------
  let chosenMood = 'dark';
  let chosenOcc = 'evening';
  function renderFinder() {
    const match = PRODUCTS.find(p => p.moods.includes(chosenMood) && p.occs.includes(chosenOcc)) || PRODUCTS[0];
    $('#finder-result').innerHTML = `
      <img src="${match.img}" alt="${match.name}">
      <div>
        <p class="eyebrow" style="margin-bottom:4px;">Your Match &bull; ${match.kicker}</p>
        <h3>${match.name}</h3>
        <p>${match.short}</p>
        <div class="finder-cta">
          <button type="button" class="pill pill-solid" onclick="addToBag('${match.id}')">Add &mdash; ${fmtPKR(match.price)}</button>
          <button type="button" class="pill" onclick="openProduct('${match.id}')">Inspect Notes</button>
        </div>
      </div>
    `;
  }
  document.querySelectorAll('#mood-chips .chip').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('#mood-chips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chosenMood = btn.dataset.mood;
      renderFinder();
    };
  });
  document.querySelectorAll('#occasion-chips .chip').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('#occasion-chips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chosenOcc = btn.dataset.occ;
      renderFinder();
    };
  });
  renderFinder();

  // ---------- Shopping Bag (localStorage + WhatsApp Checkout) ----------
  const BAG_KEY = 'asim_saqlain_bag_v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); } catch { bag = []; }
  const saveBag = () => { try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch {} };

  const bagDrawer = $('#bag-drawer'), bagBackdrop = $('#bag-backdrop');
  function setBagOpen(open) {
    bagDrawer.classList.toggle('open', open);
    bagBackdrop.classList.toggle('open', open);
    bagDrawer.setAttribute('aria-hidden', String(!open));
    bagBackdrop.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  $('#bag-open').onclick = () => { renderBag(); setBagOpen(true); };
  $('#bag-close').onclick = () => setBagOpen(false);
  bagBackdrop.onclick = () => setBagOpen(false);

  window.addToBag = id => {
    const p = byId(id);
    if (!p) return;
    const found = bag.find(x => x.id === id);
    if (found) found.qty += 1;
    else bag.push({ id, qty: 1 });
    saveBag();
    renderBag();
    toast(`${p.name} added to bag`);
  };
  window.changeQty = (id, delta) => {
    const idx = bag.findIndex(x => x.id === id);
    if (idx === -1) return;
    bag[idx].qty += delta;
    if (bag[idx].qty <= 0) bag.splice(idx, 1);
    saveBag();
    renderBag();
  };
  window.removeFromBag = id => {
    bag = bag.filter(x => x.id !== id);
    saveBag();
    renderBag();
  };
  function renderBag() {
    const count = bag.reduce((s, x) => s + x.qty, 0);
    $('#bag-count').textContent = count;
    const container = $('#bag-items');
    if (!bag.length) {
      container.innerHTML = '<div class="bag-empty">Your bag is currently empty.<br>Explore the collection to add a fragrance.</div>';
      $('#bag-total').textContent = fmtPKR(0);
      $('#bag-checkout').disabled = true;
      return;
    }
    let total = 0;
    container.innerHTML = bag.map(item => {
      const p = byId(item.id);
      if (!p) return '';
      const sub = p.price * item.qty;
      total += sub;
      return `
        <div class="bag-row">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <strong>${p.name}</strong>
            <small>${fmtPKR(p.price)} each</small><br>
            <div class="qty-row">
              <button type="button" aria-label="Decrease quantity" onclick="changeQty('${p.id}', -1)">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" aria-label="Increase quantity" onclick="changeQty('${p.id}', 1)">+</button>
            </div>
          </div>
          <button type="button" class="bag-remove" aria-label="Remove ${p.name}" onclick="removeFromBag('${p.id}')">&times;</button>
        </div>
      `;
    }).join('');
    $('#bag-total').textContent = fmtPKR(total);
    $('#bag-checkout').disabled = false;
  }
  $('#bag-checkout').onclick = () => {
    if (!bag.length) return;
    const lines = bag.map(i => {
      const p = byId(i.id);
      return p ? `• ${p.name} x${i.qty} (${fmtPKR(p.price * i.qty)})` : '';
    }).filter(Boolean);
    const total = bag.reduce((s, i) => s + ((byId(i.id)?.price || 0) * i.qty), 0);
    const msg = `Assalam-o-Alaikum, I would like to place an order from ASIM SAQLAIN:\n\n${lines.join('\n')}\n\nSubtotal: ${fmtPKR(total)}\nPlease confirm delivery details.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };
  renderBag();

  // ---------- Scroll-Controlled Hero Video ----------
  const hero = $('#hero'), sticky = $('#sticky'), video = $('#ritual');
  const header = $('#header'), exitEl = $('#exit'), cue = $('#cue'), progressEl = $('#hero-progress');
  const mqScrub = matchMedia('(min-width:1025px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const scenes = [...document.querySelectorAll('.scene')].map(el => ({ el, s: +el.dataset.start, e: +el.dataset.end }));
  const dots = [...document.querySelectorAll('#chapter-dots button')];

  let mode = '', cur = 0, visible = true, looping = false, lastP = -1;

  const tryPlay = () => { const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); };
  function setMode() {
    const next = mqScrub.matches ? 'scrub' : 'auto';
    if (next === mode) return;
    mode = next;
    hero.classList.toggle('is-scrub', mode === 'scrub');
    video.loop = mode === 'auto';
    cur = 0; lastP = -1;
    if (mode === 'auto') tryPlay();
    else video.pause();
    startLoop();
  }
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const p = parseFloat(dot.dataset.jump || '0');
      const range = Math.max(1, hero.offsetHeight - sticky.offsetHeight);
      window.scrollTo({ top: hero.offsetTop + range * p, behavior: 'smooth' });
    });
  });

  function updateScenes(p) {
    let activeIdx = 0;
    scenes.forEach((sc, i) => {
      const t = (p - sc.s) / (sc.e - sc.s);
      const fade = 0.22;
      const o = t > 0 && t < 1 ? Math.min(clamp(t / fade), clamp((1 - t) / fade)) : 0;
      const y = (1 - o) * (t < 0.5 ? 20 : -14);
      sc.el.style.opacity = o.toFixed(3);
      sc.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      if (o > 0.45) activeIdx = i;
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
  }

  function frame() {
    looping = false;
    if (!visible && mode === 'auto') return;
    let p = 0;
    if (mode === 'scrub') {
      const range = hero.offsetHeight - sticky.offsetHeight;
      p = range > 0 ? clamp(-hero.getBoundingClientRect().top / range) : 0;
      if (video.duration && Number.isFinite(video.duration)) {
        const target = p * video.duration;
        cur += (target - cur) * 0.12;
        if (Math.abs(target - cur) < 0.004) cur = target;
        const d = Math.abs(video.currentTime - cur);
        if (d > 0.01 && (!video.seeking || d > 0.2)) video.currentTime = cur;
      }
      exitEl.style.opacity = clamp((p - 0.94) / 0.06).toFixed(3);
      cue.style.opacity = p > 0.04 ? '0' : '1';
      progressEl.style.width = (p * 100).toFixed(2) + '%';
    } else if (video.duration && Number.isFinite(video.duration)) {
      p = video.currentTime / video.duration;
      exitEl.style.opacity = '0';
    }
    if (Math.abs(p - lastP) > 0.0005) { lastP = p; updateScenes(p); }
    startLoop(true);
  }
  function startLoop(force) {
    if (looping || (!force && !visible && mode === 'auto')) return;
    looping = true;
    requestAnimationFrame(frame);
  }
  updateScenes(0);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (mode !== 'auto') return;
    if (visible) { tryPlay(); startLoop(); } else video.pause();
  }, { threshold: 0.05 }).observe(hero);

  mqScrub.addEventListener ? mqScrub.addEventListener('change', setMode) : mqScrub.addListener(setMode);
  setMode();

  // Header scroll state
  const hdr = () => header.classList.toggle('scrolled', scrollY > 18);
  addEventListener('scroll', hdr, { passive: true });
  hdr();

  // Mobile drawer
  const burger = $('#burger'), drawer = $('#drawer');
  const setDrawer = open => {
    drawer.classList.toggle('open', open);
    drawer.toggleAttribute('inert', !open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.onclick = () => setDrawer(!drawer.classList.contains('open'));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (drawer.classList.contains('open')) setDrawer(false);
      if (bagDrawer.classList.contains('open')) setBagOpen(false);
      if (pm.open) closeProduct();
    }
  });

  // Scroll reveal
  const rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    rev.forEach(el => io.observe(el));
  } else rev.forEach(el => el.classList.add('in'));

  // Privacy dialog
  const dlg = $('#privacy');
  $('#privacy-open').onclick = () => dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
  $('#privacy-close').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();
