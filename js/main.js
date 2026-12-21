/* Original Bhaktapur Homestay image map, loader sequence, navigation, hero motion, gallery and lightbox interactions. */
/* ===== CONTACT DETAILS: fill these in and the booking section updates itself =====
   whatsapp: international number, digits only (e.g. "9779800000000")
   Leave a field empty ("") to hide it. With no WhatsApp number, "Plan your stay"
   opens the Google Maps listing, where guests can call or message. */
const CONTACT = {
    whatsapp: "",
    phone: "",
    email: ""
};
const IMG = {
    "family-with-guest": "assets/images/family-with-guest.webp",
    "guests-day-trip": "assets/images/guests-day-trip.webp",
    "guests-family-wall": "assets/images/guests-family-wall.webp",
    "guests-nyatapola": "assets/images/guests-nyatapola.webp",
    "single-room-door": "assets/images/single-room-door.webp",
    "single-room-portrait": "assets/images/single-room-portrait.webp",
    "single-room-square": "assets/images/single-room-square.webp",
    "single-room-wall": "assets/images/single-room-wall.webp",
    "twin-room-brick": "assets/images/twin-room-brick.webp",
    "hero-family": "assets/images/hero-family.webp",
    "newari-food": "assets/images/newari-food.webp",
    "family-cultural": "assets/images/family-cultural.webp",
    "family-ceremony": "assets/images/family-ceremony.webp",
    "school-volunteers": "assets/images/school-community.webp",
    "school-children": "assets/images/school-children.webp",
    "school-learning": "assets/images/school-learning.webp",
    "school-certificates": "assets/images/school-certificates.webp",
    "school-cultural-exchange": "assets/images/school-cultural-exchange.webp",
    "school-group": "assets/images/school-group.webp",
    "bhaktapur-street": "assets/images/bhaktapur-street.webp",
    "temple-view": "assets/images/temple-view.webp",
    "bhaktapur-square": "assets/images/bhaktapur-pigeons.webp",
    "community": "assets/images/community-gathering.webp"
};
;
(() => {
    document.body.classList.add('js-ready');
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches, mob = () => innerWidth <= 760;
    /* ===== FULL GALLERY — to add photos, add a line here (key = name of the image, cat = rooms | family | city) ===== */
    const GALLERY = [
        { key: 'guests-nyatapola', cat: 'city', cap: 'Guests exploring Bhaktapur' },
        { key: 'hero-family', cat: 'family', cap: 'The Malla family at home' },
        { key: 'family-cultural', cat: 'family', cap: 'A family and cultural moment' },
        { key: 'newari-food', cat: 'culture', cap: 'A taste of Newari home cooking' },
        { key: 'school-volunteers', cat: 'culture', cap: 'Volunteering with the local school' },
        { key: 'school-children', cat: 'culture', cap: 'The local school community' },
        { key: 'school-learning', cat: 'culture', cap: 'Learning together at the school' },
        { key: 'school-certificates', cat: 'culture', cap: 'A moment of achievement' },
        { key: 'school-cultural-exchange', cat: 'culture', cap: 'A cultural exchange with students' },
        { key: 'school-group', cat: 'culture', cap: 'A school community gathering' },
        { key: 'family-ceremony', cat: 'family', cap: 'A family celebration' },
        { key: 'bhaktapur-street', cat: 'city', cap: 'A street in old Bhaktapur' },
        { key: 'bhaktapur-square', cat: 'city', cap: 'Bhaktapur Durbar Square' },
        { key: 'community', cat: 'culture', cap: 'A community gathering' },
        { key: 'guests-day-trip', cat: 'city', cap: 'Guests on a local day trip' },
        { key: 'family-with-guest', cat: 'family', cap: 'Homestay family and guest' },
        { key: 'guests-family-wall', cat: 'family', cap: 'Guests with their hosts' },
        { key: 'single-room-wall', cat: 'rooms', cap: 'Single bed room' },
        { key: 'single-room-portrait', cat: 'rooms', cap: 'Single bed room interior' },
        { key: 'single-room-square', cat: 'rooms', cap: 'Single bed room detail' },
        { key: 'single-room-door', cat: 'rooms', cap: 'Traditional room doorway' },
        { key: 'twin-room-brick', cat: 'rooms', cap: 'Double bed room' }
    ];
    const CATS = { all: 'All', rooms: 'Rooms', family: 'Family &amp; guests', culture: 'Food &amp; community', city: 'The city' };
    let gvOn = false;
    $('#gvg').innerHTML = GALLERY.map((g, i) => `<figure class="tile" data-cat="${g.cat}" style="--i:${i}"><div class="tb" data-lb data-g="all" data-cap="${g.cap}"><img data-img="${g.key}" alt="${g.cap}"></div><small>${g.cap}</small></figure>`).join('');
    $('#gvc').innerHTML = Object.entries(CATS).map(([k, v], i) => `<button type="button" data-f="${k}" class="${i ? '' : 'act'}">${v}</button>`).join('');
    $('#gvn').textContent = GALLERY.length + ' photographs from the homestay and the old city.';
    // Track successful image loads so reveal effects never expose an empty image box.
    $$('img').forEach(image => {
        const markLoaded = () => {
            image.classList.add('image-loaded');
            image.closest('figure, .pane, .tb')?.classList.remove('image-unavailable');
        };
        const markUnavailable = () => {
            image.closest('figure, .pane, .tb')?.classList.add('image-unavailable');
        };
        if (image.complete && image.naturalWidth > 0) markLoaded();
        else image.addEventListener('load', markLoaded, { once: true });
        image.addEventListener('error', markUnavailable, { once: true });
    });
    $$('#gvc button').forEach(b => b.addEventListener('click', () => { $$('#gvc button').forEach(x => x.classList.toggle('act', x === b)); $$('.tile').forEach(t => t.classList.toggle('off', b.dataset.f !== 'all' && t.dataset.cat !== b.dataset.f)); }));
    $$('img[data-img]').forEach((image) => {
        const source = IMG[image.dataset.img];

        if (!source) {
            console.warn(`No image is mapped for: ${image.dataset.img}`);
            image.closest('figure, .pane, .tb')?.classList.add('image-unavailable');
            return;
        }

        image.loading = image.dataset.img === 'hero-family' ? 'eager' : 'lazy';
        image.decoding = 'async';
        image.addEventListener('load', () => {
            image.classList.add('image-loaded');
            image.closest('figure, .pane, .tb')?.classList.remove('image-unavailable');
        }, { once: true });
        image.addEventListener('error', () => {
            image.closest('figure, .pane, .tb')?.classList.add('image-unavailable');
            console.error(`Unable to load local image: ${source}`);
        }, { once: true });
        image.src = source;
        if (image.complete && image.naturalWidth > 0) image.classList.add('image-loaded');
    });
    /* word splitting */
    function split(el, cls, step, base = 0) { let n = 0; (function w(node) { [...node.childNodes].forEach(c => { if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => { if (!t)
            return; if (!t.trim()) {
            f.append(t);
            return;
        } const o = document.createElement('span'); o.className = cls; const i = document.createElement('span'); i.textContent = t; i.style.transitionDelay = (base + n++ * step) + 'ms'; o.append(i); f.append(o); });
        c.replaceWith(f);
    }
    else if (c.nodeType === 1 && c.tagName !== 'BR')
        w(c); }); })(el); }
    $$('[data-split]').forEach(e => split(e, 'w', 55, +e.dataset.base || 0));
    split($('#mani'), 'mw', 0);
    /* ===== ENTRANCE: loading screen -> segmented cinematic reveal =====
       One coordinated sequence, no timers used to sync the two screens:
       1 Loading   - loader fully visible until fonts, page load and images are ready
       2 Prepare   - loader content is copied into the 5 segments (identical pixels, same frame swap)
       3 Removal   - segments lift away one after another, each carrying its slice of the logo screen
       4 Reveal    - loader is removed and the page unlocked only in the timeline's onComplete */
    const pre = $('#pre'), pc = $('#pc'), rg = $('#pring'), inner = $('.pre-in', pre), strips = $$('.pre-strips i', pre), shell = $$('body>:not(#pre):not(script):not(noscript)'), prog = { v: 0 };
    let started = false;
    function startObs() {
        const targets = $$('[data-r],[data-split],.arch');
        if (!('IntersectionObserver' in window)) {
            targets.forEach(element => element.classList.add('vis'));
            return;
        }
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('vis');
            observer.unobserve(entry.target);
        }), { threshold: .08, rootMargin: '180px 0px 180px 0px' });
        targets.forEach(element => observer.observe(element));
    }
    const paint = () => { pc.textContent = Math.round(prog.v); rg.style.strokeDashoffset = 169.65 * (1 - prog.v / 100); };
    const tween = (t, v) => new Promise(r => gsap.to(t, { ...v, onComplete: r }));
    const settle = (promise, limit) => Promise.race([
        promise.catch(() => undefined),
        new Promise(resolve => setTimeout(resolve, limit))
    ]);

    // Wait only for the assets needed to present the opening scene.
    // Below-the-fold photographs load as visitors approach each section.
    const criticalImages = [$('.hero-par img'), $('.pre-in .logo')].filter(Boolean);
    const criticalAssets = Promise.all([
        document.fonts?.ready || Promise.resolve(),
        ...criticalImages.map((image) => {
            if (image.complete && image.naturalWidth > 0) return Promise.resolve();
            return new Promise(resolve => {
                image.addEventListener('load', resolve, { once: true });
                image.addEventListener('error', resolve, { once: true });
            });
        })
    ]);
    const resources = settle(criticalAssets, 1100);
    shell.forEach(e => e.inert = true); /* page cannot be reached (mouse, touch, keyboard, screen reader) until the reveal ends */
    if ('scrollRestoration' in history)
        history.scrollRestoration = 'manual';
    if (!location.hash)
        scrollTo({ top: 0, behavior: 'instant' });
    function prepare() {
        const pr = pre.getBoundingClientRect(), m = getComputedStyle($('.petals', inner)).transform, mx = new DOMMatrixReadOnly(m === 'none' ? undefined : m);
        strips.forEach(s => {
            const sr = s.getBoundingClientRect(), c = inner.cloneNode(true);
            c.classList.add('pre-seg');
            c.setAttribute('aria-hidden', 'true');
            $$('#pc,#pring', c).forEach(e => e.removeAttribute('id'));
            Object.assign(c.style, { left: pr.left - sr.left + 'px', top: '0', width: pr.width + 'px', height: pr.height + 'px' });
            s.append(c);
        });
        const cp = $$('.pre-seg .petals', pre);
        gsap.set(cp, { rotation: Math.atan2(mx.b, mx.a) * 180 / Math.PI, svgOrigin: '0 0' });
        return cp;
    }
    function reveal(cp) {
        return new Promise(res => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: res });
            tl.add(() => { inner.style.visibility = 'hidden'; document.body.classList.add('entered'); }, 0) /* same-frame swap: original content -> identical segment copies */
                .to(strips, { yPercent: -101, duration: 1.05, stagger: 0.075 }, 0)
                .to(cp, { rotation: '+=' + (360 * 1.25 / 32), duration: 1.35, ease: 'none' }, 0) /* mandala keeps turning at its original speed */
                .add(startObs, .9);
        });
    }
    function done() { pre.remove(); document.body.classList.remove('loading'); shell.forEach(e => e.inert = false); }
    async function enter() {
        if (started)
            return;
        started = true;
        try {
            await Promise.all([
                resources,
                tween(prog, { v: 92, duration: RM ? 0.25 : 0.75, ease: 'power2.out', onUpdate: paint })
            ]);
            await tween(prog, { v: 100, duration: 0.18, ease: 'power1.out', onUpdate: paint });
            if (RM) {
                document.body.classList.add('entered');
                startObs();
                await tween(pre, { opacity: 0, duration: .5, ease: 'none' });
            }
            else
                await reveal(prepare());
        }
        catch (e) {
            console.error(e);
        }
        done();
    }
    enter();
    /* booking contact: only details that have been filled in are shown */
    (() => {
        const list = $('#bookContact'), cta = $('#bookCta');
        if (!list || !cta) return;
        const add = (href, text) => {
            const li = document.createElement('li'), a = document.createElement('a');
            a.href = href; a.textContent = text;
            if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
            li.append(a); list.prepend(li);
        };
        const wa = String(CONTACT.whatsapp || '').replace(/\D/g, '');
        if (CONTACT.email) add('mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Bhaktapur Homestay enquiry'), CONTACT.email);
        if (CONTACT.phone) add('tel:' + String(CONTACT.phone).replace(/[^\d+]/g, ''), CONTACT.phone);
        if (wa) {
            add('https://wa.me/' + wa, 'WhatsApp +' + wa);
            cta.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hello! I would like to stay at Bhaktapur Homestay.');
        }
    })();
    /* menu */
    const nav = $('#nav'), mb = $('#menu');
    if (mb && nav) mb.onclick = () => {
        const open = nav.classList.toggle('open');
        mb.classList.toggle('open', open);
        mb.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav && nav.classList.contains('open') && mb) { mb.click(); mb.focus(); } });
    $$('#nav a').forEach(link => link.addEventListener('click', () => {
        if (nav && nav.classList.contains('open') && mb) mb.click();
    }));
    /* cursor, magnetic, tilt */
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    const cur = $('.cur'), cd = $('.cur-d'), cr = $('.cur-r'), clab = $('span', cr);
    if (fine) {
        addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('on'); });
        document.addEventListener('pointerover', e => { const t = e.target.closest('[data-lb],a,button'); const lb = !!(t && t.matches('[data-lb]')); cur.classList.toggle('big', lb); cur.classList.toggle('link', !!t && !lb); clab.textContent = lb ? 'View' : ''; });
        $$('[data-mag]').forEach(el => { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .28}px,${(e.clientY - r.top - r.height / 2) * .45}px)`; }); el.addEventListener('pointerleave', () => el.style.transform = ''); });
        $$('.tilt').forEach(el => { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(1000px) rotateY(${px * 4}deg) rotateX(${py * -3}deg) translateY(-4px)`; }); el.addEventListener('pointerleave', () => el.style.transform = ''); });
    }
    /* experience swapper */
    const xi = $$('#experience .xi'), xl = $$('#experience .xl'); /* scoped: the Food section also uses .xi */
    let xa = 0, z = 1, auto;
    function setX(i) { if (i === xa)
        return; xa = i; xi[i].style.zIndex = ++z; xi[i].classList.add('on'); xl.forEach((b, k) => b.classList.toggle('act', k === i)); setTimeout(() => xi.forEach((m, k) => { if (k !== xa)
        m.classList.remove('on'); }), 1200); }
    xl.forEach((b, i) => { ['mouseenter', 'focus', 'click'].forEach(ev => b.addEventListener(ev, () => { clearInterval(auto); setX(i); })); });
    if (!RM && xi.length)
        auto = setInterval(() => setX((xa + 1) % xi.length), 4500);
    /* full gallery view + back to top */
    const gv = $('#gv'), ttb = $('#totop');
    function openGv() { if (gvOn)
        return; gvOn = true; gv.scrollTop = 0; gv.classList.add('on'); gv.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; }
    function closeGv() { if (!gvOn)
        return; gvOn = false; gv.classList.remove('on'); gv.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; }
    const route = () => location.hash === '#photos' ? openGv() : closeGv();
    addEventListener('hashchange', route);
    $('#gvx').onclick = () => { location.hash = 'gallery'; };
    route();
    addEventListener('keydown', e => { if (e.key === 'Escape' && gvOn && !$('#lb').classList.contains('on'))
        $('#gvx').click(); });
    const toTop = e => { e && e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); };
    ttb.onclick = toTop;
    $$('a[href="#top"]').forEach(a => a.addEventListener('click', toTop));
    /* room slideshows */
    $$('.room-img').forEach(el => { const ims = $$('.px', el); if (ims.length < 2)
        return; const d = document.createElement('div'); d.className = 'room-dots'; ims.forEach(() => d.append(document.createElement('i'))); $('.pane', el).append(d); const dots = $$('i', d); let k = 0; const show = n => { k = n; ims.forEach((m, j) => m.classList.toggle('on', j === n)); dots.forEach((m, j) => m.classList.toggle('on', j === n)); }; show(0); if (!RM)
        setInterval(() => show((k + 1) % ims.length), 3800); });
    /* lightbox (FLIP from the carved frame) */
    const lb = $('#lb'), lf = $('#lbf'), li = $('#lbi'), lc = $('#lbc'), items = $$('[data-lb]'), slides = [];
    let ci = 0, last = null;
    items.forEach((el, i) => { (el.dataset.photos || $('img', el).dataset.img).split(',').forEach(k => slides.push({ el, key: k, g: el.dataset.g || 'gal', cap: el.dataset.cap || '' })); el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'View photographs: ' + (el.dataset.cap || i + 1)); el.addEventListener('click', () => openLb(el)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLb(el);
    } }); });
    $$('.room-view').forEach((b, i) => b.addEventListener('click', () => openLb($$('.room-img')[i])));
    const grp = () => slides.map((s, i) => i).filter(i => slides[i].g === slides[ci].g);
    function setLb(i) { ci = i; const s = slides[i], o = $(`img[data-img="${s.key}"]`), r = (o?.naturalWidth || 4) / (o?.naturalHeight || 3), w = Math.min(innerWidth * .88, 980, innerHeight * .72 * r); li.src = IMG[s.key]; li.alt = o?.alt || s.cap; lc.textContent = s.cap; lf.style.width = w + 'px'; lf.style.height = w / r + 'px'; $('#lbp').style.display = $('#lbn').style.display = grp().length > 1 ? '' : 'none'; }
    function geo(el) { const sr = ($('.pane', el) || el).getBoundingClientRect(), f = lf.getBoundingClientRect(), s = Math.max(sr.width / f.width, sr.height / f.height), vw = sr.width / s, vh = sr.height / s; return { vis: sr.bottom > 0 && sr.top < innerHeight && sr.right > 0 && sr.left < innerWidth, from: { transform: `translate(${sr.left + sr.width / 2 - f.left - f.width / 2}px,${sr.top + sr.height / 2 - f.top - f.height / 2}px) scale(${s})`, clipPath: `inset(${(f.height - vh) / 2}px ${(f.width - vw) / 2}px round ${vw / 2}px ${vw / 2}px 0px 0px)` }, to: { transform: 'none', clipPath: 'inset(0px 0px round 0px 0px 0px 0px)' } }; }
    function openLb(el) { last = document.activeElement; const on = $('.px.on', el), k = on ? on.dataset.img : null; lb.classList.add('on'); document.documentElement.style.overflow = 'hidden'; setLb(Math.max(0, slides.findIndex(s => s.el === el && (!k || s.key === k)))); requestAnimationFrame(() => { lb.classList.add('vis'); const g = geo(slides[ci].el); lf.animate([g.from, g.to], { duration: 950, easing: 'cubic-bezier(.16,1,.3,1)' }); }); $('#lbx').focus(); }
    function closeLb() { const g = geo(slides[ci].el), done = () => { lb.classList.remove('on', 'vis'); document.documentElement.style.overflow = gvOn ? 'hidden' : ''; last && last.focus && last.focus({ preventScroll: true }); }; lb.classList.remove('vis'); if (g.vis)
        lf.animate([g.to, g.from], { duration: 700, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' }).finished.then(done);
    else
        lf.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).finished.then(done); }
    function step(d) { const g = grp(); setLb(g[(g.indexOf(ci) + d + g.length) % g.length]); li.animate([{ opacity: 0, transform: `translateX(${d * 50}px)` }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }); }
    $('#lbx').onclick = closeLb;
    $('#lbp').onclick = () => step(-1);
    $('#lbn').onclick = () => step(1);
    $('.lb-bg').onclick = closeLb;
    addEventListener('keydown', e => { if (!lb.classList.contains('on'))
        return; if (e.key === 'Escape')
        closeLb(); if (e.key === 'ArrowRight')
        step(1); if (e.key === 'ArrowLeft')
        step(-1); });
    /* pinned horizontal gallery */
    const gal = $('#gallery'), gt = $('#gt'), cards = $$('.g-card'), gb = $('#gb'), gc = $('#gc');
    let dist = 0;
    function size() {
        if (mob() || RM) {
            gal.style.height = '';
            gt.style.transform = '';
            dist = 0;
        }
        else if (gal && gt && gt.lastElementChild) {
            const lastCard = gt.lastElementChild;
            dist = Math.max(0, lastCard.offsetLeft + lastCard.offsetWidth + innerWidth * .08 - innerWidth);
            gal.style.height = `${innerHeight + dist}px`;
        }
        mqs.forEach(m => m.u = m.t.scrollWidth / 4);
    }
    const mqs = $$('.mq-t').map(t => { const u = t.innerHTML; t.innerHTML = u + u + u + u; return { t, x: 0, dir: +t.dataset.dir || -1, u: 0 }; });
    /* phones: the gallery is a swipeable row, so the counter follows the swipe */
    if (gt) gt.addEventListener('scroll', () => {
        if (dist) return;
        const max = gt.scrollWidth - gt.clientWidth, p = max > 0 ? cl(gt.scrollLeft / max) : 0;
        gb.style.transform = `scaleX(${p})`;
        gc.textContent = `0${Math.round(p * (cards.length - 1)) + 1} / 0${cards.length}`;
    }, { passive: true });
    addEventListener('resize', size);
    addEventListener('load', size);
    size();
    /* main loop */
    const hdr = $('#hdr'), bar = $('#bar'), hero = $('.hero'), hpar = $('.hero-par'), hc = $('.hero-content'), bsvg = $('.badge svg'), mani = $('#mani'), mw = $$('.mw'), speeds = $$('[data-speed]'), pxs = $$('.px'), pxh = $$('.pxh');
    let sy = scrollY, vel = 0, rx = 0, ry = 0, acc = 0;
    function loop(t) {
        const y = scrollY, vh = innerHeight, dy = y - sy;
        vel += (dy - vel) * .12;
        hdr.classList.toggle('scrolled', y > 40);
        if (dy) {
            if (dy * acc < 0)
                acc = 0;
            acc += dy;
            if (y < 120 || acc < -6 || nav.classList.contains('open')) {
                hdr.classList.remove('hide');
                acc = 0;
            }
            else if (acc > 14 && y > 300) {
                hdr.classList.add('hide');
                acc = 0;
            }
        }
        const pr = cl(y / (document.documentElement.scrollHeight - vh || 1));
        bar.style.transform = `scaleX(${pr})`;
        ttb.classList.toggle('show', y > 200 && !gvOn && started);
        ttb.style.setProperty('--p', pr * 100 + '%');
        if (y < vh * 1.2) {
            const p = cl(y / vh);
            hero.style.setProperty('--hp', p * .85);
            hc.style.transform = `translate3d(0,${y * .22}px,0)`;
            hc.style.opacity = 1 - p * 1.2;
            rx += ((mx / innerWidth - .5) * -26 - rx) * .06;
            ry += ((my / vh - .5) * -18 - ry) * .06;
            hpar.style.transform = `translate3d(${rx}px,${ry + y * .12}px,0) scale(1.06)`;
        }
        if (bsvg) bsvg.style.transform = `rotate(${t * .012 + y * .2}deg)`;
        if (mani) {
            const mr = mani.getBoundingClientRect();
            const lit = cl((vh * .8 - mr.top) / (vh * .5 + mr.height * .4)) * mw.length;
            mw.forEach((word, index) => word.classList.toggle('lit', index < lit));
        }
        speeds.forEach(e => { const r = e.parentElement.getBoundingClientRect(); e.style.transform = `translate3d(0,${-(r.top + r.height / 2 - vh / 2) * +e.dataset.speed}px,0)`; });
        if (!RM)
            pxs.forEach(i => { const r = i.parentElement.getBoundingClientRect(); if (r.bottom > -100 && r.top < vh + 100)
                i.style.transform = `translate3d(0,${-(r.top + r.height / 2 - vh / 2) * .07}px,0)`; });
        if (dist) {
            const r = gal.getBoundingClientRect(), p = cl(-r.top / (r.height - vh));
            gt.style.transform = `translate3d(${-p * dist}px,0,0)`;
            gb.style.transform = `scaleX(${p})`;
            gc.textContent = `0${Math.round(p * (cards.length - 1)) + 1} / 0${cards.length}`;
            cards.forEach((card, index) => {
                const image = pxh[index];
                if (!image) return;
                const bounds = card.getBoundingClientRect();
                const offset = (bounds.left + bounds.width / 2 - innerWidth / 2) / innerWidth;
                image.style.transform = `translate3d(${offset * -70}px,0,0)`;
            });
        }
        mqs.forEach(m => { if (!m.u)
            return; m.x += (.6 + Math.abs(vel) * .08) * m.dir; if (m.dir < 0 && m.x <= -m.u)
            m.x += m.u; if (m.dir > 0 && m.x >= 0)
            m.x -= m.u; m.t.style.transform = `translate3d(${m.x}px,0,0)`; });
        if (fine) {
            cx += (mx - cx) * .2;
            cy += (my - cy) * .2;
            cd.style.transform = `translate(${mx}px,${my}px)`;
            cr.style.transform = `translate(${cx}px,${cy}px)`;
        }
        sy = y;
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
})();
