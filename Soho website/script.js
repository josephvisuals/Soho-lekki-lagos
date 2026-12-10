(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // 0916 856 6725 in international format. Confirm this number is on WhatsApp.
  const WHATSAPP = '2349168566725';

  const DATA = [
    ["Starters", "Bang Bang Shrimp:19500:Crispy fried shrimps served in our home-made bang bang sauce.|Crispy Calamari:23000:Deep fried calamari served with tartar sauce and sweet chilli.|Beef Tacos:16000:Marinated beef tacos with chimichurri sauce.|Seafood Tacos:18500:Crispy shrimp marinated in our signature home made sauce served with refreshing cabbage slaw.|Chicken Tacos:17600:Seasoned diced chicken with avocado, tomatoes, onions, red cabbage served on corn bread.|Jerk Wings:16000:Chicken wings marinated in our home-made sauce.|Crispy Lollipops:12500:Crispy chicken lollipops served in barbecue sauce."],
    ["Pasta and noodles", "Scallion Noodles:22700:Scallion noodles with chicken.|Spicy Tomato Seafood Linguini:35000:Linguine pasta in a spicy tomato sauce mixed with a variety of seafood.|Stroganoff:24500:Spaghetti with creamy sauce, chicken or beef.|Rose Chicken Pasta:26250:Vodka infused chicken penne pasta."],
    ["Burgers and sandwiches", "Club Sandwich:17900:Bread, lettuce, tomatoes, and chicken.|Crispy Chicken Burger:20500:Crispy chicken breaded with honey mustard sauce, layered on tomatoes, onions, with cheddar cheese.|Soho Burger:24675:Burger with caramelized onions, cheddar cheese, tomatoes, lettuce, fresh onions, and bacon."],
    ["Breakfast", "Full English Breakfast:17000:Baked beans, chicken sausages, grilled mushroom, toasted sliced bread, grilled tomatoes, and your choice of egg.|Classic Egg Benedict:15500:A twist on the beloved Benedict featuring a brioche bun, topped with your choice of egg style, mixed greens, succulent turkey, and a drizzle of creamy hollandaise sauce.|Nutella Oreos French Toast:18000:Thick-cut French toast stuffed with creamy Nutella, topped with crushed Oreos and a drizzle of chocolate."],
    ["Seafood and rice", "Grilled Salmon:43500:Fresh salmon fillet, grilled to perfection and served with a touch of lemon.|Glazed Salmon:46750:|Grilled Prawns:42000:King-sized prawns basted and grilled with salted garlic butter, served with steamed veggies.|Grilled Sea Bass with Lemon and Herb Infused Oil:53500:Tender grilled sea bass drizzled with lemon and herb infused oil, served with a fresh citrus finish.|Island Rice:34500:Savoury rice with seafood essence served in a grilled pineapple bed.|Seafood Paella:34750:One pot cooked long grain rice with veggies and sea essence like calamari, shrimp, and prawn."],
    ["Grills and mains", "Teriyaki Turkey Wings:27500:Turkey wings served with a choice of side dish.|Hot & Spicy Roasted Chicken:37500:A special seasoned half chicken roasted on a bed of carrot puree and steamed vegetables with crispy smashed potatoes.|Steak and Kidney Pie:20500:Hearty steak and kidney pie filled with slow-cooked beef, kidneys, and savory gravy, wrapped in buttery pastry.|Grilled Steak Skewers with Kenyan Salsa:37900:Yaaji-spiced grilled steak served with Kenyan salsa of avocado, tomatoes, onions, and coriander.|Rib-Eye Steak:62500:Nicely prepared rib-eye in any choice of doneness, served with steamed vegetables.|Grilled Lamb Rack:63750:Open fire grilled lamb rack, crumbed with bread and garlic paste.|T-Bone Steak:72500:Tender grilled spiced T-Bone Steak prepared to any desired doneness, served with steamed vegetables."]
  ];

  const MENU = DATA.flatMap(([cat, list]) =>
    list.split('|').map((entry) => {
      const [name, price, desc = ''] = entry.split(':');
      return { cat, name, price: Number(price), desc };
    })
  );

  /* ---------- 3D tilt (mouse devices only) ---------- */
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
               !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bindTilt(el) {
    if (!fine) return;
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(800px) rotateX(' + (-y * 12) + 'deg) rotateY(' + (x * 14) + 'deg) scale(1.03)';
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  }

  $$('.tilt').forEach(bindTilt);

  /* ---------- Hero scene follows the mouse ---------- */
  const hero = $('.hero');
  const stage = $('.stage');
  if (fine) {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      stage.style.setProperty('--ry', ((0.5 - x) * 28) + 'deg');
      stage.style.setProperty('--rx', ((y - 0.5) * -14) + 'deg');
    });
    hero.addEventListener('mouseleave', () => {
      stage.style.removeProperty('--ry');
      stage.style.removeProperty('--rx');
    });
  }

  /* ---------- Intro screen ---------- */
  const intro = $('#intro');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('lock');
  function endIntro() {
    intro.classList.add('out');
    document.body.classList.remove('lock');
    setTimeout(() => intro.remove(), 1100);
  }
  const introTimer = setTimeout(endIntro, reduced ? 600 : 3200);
  $('#skip').addEventListener('click', () => { clearTimeout(introTimer); endIntro(); });

  /* ---------- Scroll reveal ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function rv(el, i) {
    if (!io) return;
    el.classList.add('rv');
    el.style.setProperty('--d', Math.min(i || 0, 5) * 0.08 + 's');
    io.observe(el);
  }

  ['.sec h2', '.sec .sub', '.ar', '.about > div:last-child', '.tiles li', '.quote', '.know > div', '.light .row', '.vis > *']
    .forEach((sel) => $$(sel).forEach((el, i) => rv(el, i % 4)));

  /* ---------- Hero light follows the mouse ---------- */
  if (fine) {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });
  }

  /* ---------- Menu ---------- */
  // Photos matched to menu items by what they show. Edit this list if a photo belongs to a different dish.
  const PHOTO = {
    'Jerk Wings': 'dish-jerk-wings.jpg',
    'Crispy Lollipops': 'dish-chicken-lollipops.jpg',
    'Rose Chicken Pasta': 'dish-rose-chicken-pasta.jpg',
    'Crispy Chicken Burger': 'dish-chicken-burger.jpg',
    'Nutella Oreos French Toast': 'dish-oreo-french-toast.jpg',
    'Grilled Sea Bass with Lemon and Herb Infused Oil': 'dish-grilled-sea-bass.jpg'
  };
  const tabs = $('#tabs');
  const grid = $('#grid');
  let activeCat = 'All';

  function draw() {
    grid.innerHTML = '';
    MENU.filter((m) => activeCat === 'All' || m.cat === activeCat).forEach((m, i) => {
      const card = document.createElement('article');
      card.className = 'item tilt';
      if (PHOTO[m.name]) {
        const img = document.createElement('img');
        img.className = 'thumb';
        img.src = 'images/' + PHOTO[m.name];
        img.alt = m.name;
        img.width = 640;
        img.height = 360;
        img.loading = 'lazy';
        card.append(img);
      }
      const h = document.createElement('h3');
      h.textContent = m.name;
      const s = document.createElement('small');
      s.textContent = m.cat;
      card.append(h, s);
      if (m.desc) {
        const p = document.createElement('p');
        p.textContent = m.desc;
        card.append(p);
      }
      const b = document.createElement('b');
      b.textContent = '₦' + m.price.toLocaleString('en-US');
      card.append(b);
      grid.append(card);
      bindTilt(card);
      rv(card, i % 3);
    });
  }

  ['All'].concat(DATA.map((d) => d[0])).forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab' + (cat === 'All' ? ' on' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeCat = cat;
      $$('.tab', tabs).forEach((t) => t.classList.toggle('on', t === btn));
      draw();
    });
    tabs.append(btn);
  });
  draw();

  /* ---------- WhatsApp link ---------- */
  $('#wa').href = 'https://wa.me/' + WHATSAPP + '?text=' +
    encodeURIComponent('Hello SOHŌ Lagos, I would like to reserve a table.\nName:\nDate:\nTime:\nGuests:');

  /* ---------- Sign in and sign up ----------
     Demo only: accounts are saved in this browser (localStorage).
     Real customer accounts need a backend such as Firebase or Supabase. */
  const dlg = $('#auth');
  const msg = $('#msg');
  const fIn = $('#fIn');
  const fUp = $('#fUp');

  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key)); } catch (err) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage blocked */ }
  };

  async function hash(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381;
    for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
    return String(h);
  }

  function say(text) { msg.textContent = text; }

  function paint() {
    const email = read('soho_session');
    const user = (read('soho_users') || {})[email];
    $('#inBtn').hidden = !!user;
    $('#hi').hidden = !user;
    $('#outBtn').hidden = !user;
    if (user) $('#hi').textContent = 'Hi, ' + user.name.split(' ')[0];
  }

  function mode(t) {
    fIn.hidden = t !== 'in';
    fUp.hidden = t !== 'up';
    $$('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    say('');
  }

  function openAuth(t) {
    mode(t);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }

  function closeAuth() {
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  }

  $('#inBtn').addEventListener('click', () => openAuth('in'));
  $('#authClose').addEventListener('click', closeAuth);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) closeAuth(); });
  $$('[data-t]').forEach((b) => b.addEventListener('click', () => mode(b.dataset.t)));

  $('#outBtn').addEventListener('click', () => {
    try { localStorage.removeItem('soho_session'); } catch (err) { /* ignore */ }
    paint();
  });

  fUp.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#upName').value.trim();
    const email = $('#upEmail').value.trim().toLowerCase();
    const pw = $('#upPw').value;
    if (pw.length < 6) return say('Password must be at least 6 characters.');

    const users = read('soho_users') || {};
    if (users[email]) return say('That email already has an account. Please sign in.');

    const salt = Math.random().toString(36).slice(2);
    users[email] = { name: name, salt: salt, h: await hash(salt + pw) };
    write('soho_users', users);
    write('soho_session', email);
    paint();
    fUp.reset();
    say('Welcome, ' + name.split(' ')[0] + '! Your account is ready.');
    setTimeout(closeAuth, 1200);
  });

  fIn.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#inEmail').value.trim().toLowerCase();
    const pw = $('#inPw').value;
    const user = (read('soho_users') || {})[email];

    if (!user || (await hash(user.salt + pw)) !== user.h) return say('Wrong email or password.');

    write('soho_session', email);
    paint();
    fIn.reset();
    say('Welcome back, ' + user.name.split(' ')[0] + '!');
    setTimeout(closeAuth, 1000);
  });

  /* ---------- Mobile menu ---------- */
  const bar = $('.bar');
  const burger = $('#burger');
  function setNav(open) {
    bar.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', () => setNav(!bar.classList.contains('open')));
  $$('.links a').forEach((a) => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });

  /* ---------- Photo viewer ---------- */
  const lb = $('#lb');
  $$('.tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      $('#lbImg').src = tile.dataset.src;
      $('#lbImg').alt = $('img', tile).alt;
      $('#lbCap').textContent = tile.dataset.cap;
      if (typeof lb.showModal === 'function') lb.showModal();
      else lb.setAttribute('open', '');
    });
  });
  const closeLb = () => (typeof lb.close === 'function' ? lb.close() : lb.removeAttribute('open'));
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  paint();
})();