// @ts-nocheck
"use client";
// Composant exporté de HorizonX, adapté à Menus Circulaire.
import { useLayoutEffect, useRef } from 'react';

const CSS = `

.risecurtain0264__host{width:100%;height:100%}
.risecurtain0264{position:relative;width:100%;height:100%;container-type:inline-size;background:var(--risecurtain0264-bg,#050506);color:#fff;
font-family:var(--serif);-webkit-font-smoothing:antialiased;
--risecurtain0264-view:100svh;--risecurtain0264-length:5;--risecurtain0264-card-w:351px;--risecurtain0264-card-h:449px;--risecurtain0264-word-size:96px}
.risecurtain0264[data-driver='self']{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;overscroll-behavior:contain}
.risecurtain0264[data-driver='self']::-webkit-scrollbar{display:none}
.risecurtain0264[data-preview]{overflow:hidden}
.risecurtain0264[data-driver='page']{height:auto}
.risecurtain0264:focus-visible{outline:2px solid #fff;outline-offset:-4px}
.risecurtain0264__stage{position:relative;isolation:isolate;height:calc(var(--risecurtain0264-length,5) * var(--risecurtain0264-view,100svh))}
@media (orientation:portrait){.risecurtain0264__stage{height:calc(var(--risecurtain0264-length,4) * var(--risecurtain0264-view,100svh))}}
.risecurtain0264__sticky{position:sticky;top:0;width:100%;height:var(--risecurtain0264-view);overflow:hidden;contain:layout paint}
.risecurtain0264__list{position:absolute;inset:0;pointer-events:none}
.risecurtain0264__card{position:absolute;top:50%;left:var(--risecurtain0264-x,50%);width:var(--risecurtain0264-card-w);height:var(--risecurtain0264-card-h);
border-radius:calc(var(--risecurtain0264-card-w) * var(--risecurtain0264-radius,6) / 100);overflow:hidden;isolation:isolate;
transform:translate3d(-50%,calc(-50% + 200vh),0);will-change:transform;backface-visibility:hidden;user-select:none}
.risecurtain0264__card-frame{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;opacity:0;-webkit-user-drag:none}
.risecurtain0264__card-frame--on{opacity:1}
.risecurtain0264__words{display:contents;margin:0;font-weight:400}
.risecurtain0264__word{position:absolute;top:50%;left:50%;font-size:var(--risecurtain0264-word-size);font-weight:400;line-height:1;letter-spacing:-0.03em;
white-space:nowrap;pointer-events:none;opacity:0;visibility:hidden;transform:translate(-50%,-50%) scale(1.1);will-change:transform,opacity,filter}
`;

export default function RisingFrames({ pictures, words, label }: { pictures: { src: string }[]; words: string[]; label: string }) {
  const __root = useRef(null);

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-rising-frames]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-rising-frames', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));
    // Original HorizonX code. HorizonX Tools License.
    /**
     * Rising Frames engine (risecurtain0264): original HorizonX code, no imports,
     * inlined verbatim into the export.
     *
     * While the stage is pinned, four picture cards rise through it one after
     * another, each flipping through the pictures as it climbs, past a stack of
     * words that blur in when the stage arrives. The pin releases while the last
     * card is still on screen: on a page with more after it, its trip ends as the
     * section leaves.
     *
     * The component is the stage alone (no intro or closing screen, Daniel
     * 2026-12-10): the pass starts when the stage's top is at the view's top, which
     * is scroll 0 in the editor box, so no card is under way at the first frame.
     *
     * Every class, custom property and data attribute is prefixed with
     * `risecurtain0264` (HorizonX naming rule for scroll animations).
     */

    // The four cards of the approved page (2026-12-07): horizontal centre (% of
    // the stage), stacking layer (words sit on the even layers between them),
    // start on the pass timeline, travel speed, and the picture each one opens on.
    // Card 4 keeps card 3's speed and starts 0.3 later, so the two never overlap
    // vertically (Daniel, 2026-12-07).
    const CARDS = [
      { x: 24, layer: 3, offset: 0, speed: 1, shift: 0 },
      { x: 74, layer: 5, offset: 0.150001, speed: 1.4, shift: 3 },
      { x: 40, layer: 7, offset: 0.300001, speed: 1.15001, shift: 1 },
      { x: 62, layer: 9, offset: 0.599999, speed: 1.14999, shift: 2 }
    ];
    const PASS = 0.699999; // share of the pass timeline one card's trip takes
    const TOTAL = Math.max(...CARDS.map((c) => c.offset)) + PASS; // 1.3
    const WORDS_MAX = 4;

    // Words entrance (as the prototype's GSAP tween): 1.3 s each, 0.18 s apart,
    // from 1.1x and 10 px of blur, on the ease M0,0 C0.32,0.72 0,1 1,1.
    const ENTRY_SECONDS = 1.30001;
    const ENTRY_STAGGER = 0.180001;
    const ENTRY_EASE = [0.319999, 0.720001, 0, 1];
    const ENTRY_LINE = 0.3; // plays once the stage's top reaches 30% of the view

    // Stage height in view heights at speed 1 (the prototype's 500svh / 400svh).
    const BASE_LENGTH = { landscape: 5, portrait: 4 };
    // Card box in fluid units (the prototype's rem): 50 x 64, 3 radius on wide
    // screens; 22 x 25, 1.5 radius on tall ones.
    const CARD_UNITS = { landscape: [50, 64], portrait: [22, 25] };

    const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

    /** CSS cubic-bezier(x1, y1, x2, y2) at progress x, solved for the curve's own t. */
    function cubicBezier([x1, y1, x2, y2], x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      const ax = 3 * x1 - 3 * x2 + 1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
      const ay = 3 * y1 - 3 * y2 + 1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 40; i++) {
        const v = ((ax * t + bx) * t + cx) * t;
        if (Math.abs(v - x) < 1e-7) break;
        if (v < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return ((ay * t + by) * t + cy) * t;
    }

    /**
     * The fluid unit in px for a stage `w` wide: the prototype's root size,
     * clamp(5px, 10 * (100vw + 33.6px) / 2100, 19px) on wide screens and
     * 10 * 100vw / 402 on tall ones, measured on the stage instead of the window.
     */
    function unitFor(w, portrait) {
      if (portrait) return (10 * w) / 402;
      return Math.min(19, Math.max(5, (10 * (w + 33.6001)) / 2100));
    }

    /**
     * Card size in px. `size` scales the prototype's box; the card never grows
     * taller than 70% of the stage, so small boxes (catalogue cards) still fit.
     */
    function cardBox(w, h, size = 1, portrait = false) {
      const u = unitFor(w, portrait);
      const [cw, ch] = CARD_UNITS[portrait ? 'portrait' : 'landscape'].map((v) => v * u * size);
      const k = Math.min(1, (0.700001 * h) / ch);
      return { w: cw * k, h: ch * k, unit: u };
    }

    /** Word size in px: clamp(32px, 13.5u + 1px, 180px) wide, 4.5u tall, times `scale`. */
    function wordSize(w, portrait, scale = 1) {
      const u = unitFor(w, portrait);
      return (portrait ? 4.5 * u : Math.min(180, Math.max(32, 13.5 * u + 1))) * scale;
    }

    /** Line step between two words in px (1.35em, plus 2 units on tall screens). */
    function wordStep(w, portrait, scale = 1) {
      return 1.34999 * wordSize(w, portrait, scale) + (portrait ? 2 * unitFor(w, portrait) : 0);
    }

    /** Vertical offset of word `k` of `n` from the stage's centre, in steps. */
    const wordSlot = (k, n) => k + 1 - (n + 1) / 2;

    /**
     * State of card `i` at pass time `time`: its trip share `u`, its vertical
     * offset from the centre (`reach` px below at the start, `reach` px above at
     * the end) and the picture it shows (`flips` passes through `count` pictures).
     */
    function cardAt(i, time, { viewH, cardH, count, flips = 3 }) {
      const card = CARDS[i];
      const u = clamp01((time - card.offset) / PASS);
      const reach = (0.599999 * viewH + cardH / 2) * card.speed;
      const steps = Math.max(1, count * flips);
      const frame = count > 0 ? (Math.min(Math.floor(u * steps), steps - 1) + card.shift) % count : 0;
      return { u, y: reach * (1 - 2 * u), reach, frame };
    }

    /**
     * Scroll window of the pass, in px of offset from the stage's top (offset =
     * how far the stage's top has scrolled past the view's top). It starts when
     * the stage's top reaches the view's top (scroll 0: with no intro screen the
     * stage is the first thing in the component). The pin releases after
     * `stageH - viewH` px (the stage's bottom at the view's bottom), where the
     * stage's own scroll runs out; the window is stretched so that, at that
     * moment, the last card is `release` into its trip (0.5 = centred). On a page
     * with more after the component, the rest of its trip plays while it leaves.
     */
    function scrollWindow(stageH, viewH, release = 0.5) {
      const last = CARDS[CARDS.length - 1].offset;
      const at = last + PASS * Math.min(1, Math.max(0.05, release));
      const pinned = Math.max(1, stageH - viewH);
      return { start: 0, end: (pinned * TOTAL) / at, release: pinned };
    }

    /** Stage height in view heights: the prototype's, divided by the speed. */
    function stageLength(speed, portrait) {
      const s = Number.isFinite(speed) && speed > 0 ? speed : 1;
      return Math.max(1.50001, BASE_LENGTH[portrait ? 'portrait' : 'landscape'] / s);
    }

    /** Entrance of word `k` after `clock` seconds: 0 hidden, 1 shown. */
    function wordAt(k, clock) {
      return cubicBezier(ENTRY_EASE, clamp01((clock - k * ENTRY_STAGGER) / ENTRY_SECONDS));
    }
    const entryLength = (n) => ENTRY_SECONDS + Math.max(0, n - 1) * ENTRY_STAGGER;

    /** Follow step: how far the shown time moves toward the scroll target in dt seconds. */
    function followStep(current, target, dt, follow) {
      if (!(follow > 0)) return target;
      const next = current + (target - current) * (1 - Math.exp(-dt / follow));
      return Math.abs(target - next) < 0.000500001 ? target : next;
    }

    /**
     * Mount on `.risecurtain0264`. The root holds only the `__stage` (with
     * `__sticky` > `__list` and `__words`); the engine fills the list with the
     * four cards and the words block with the words.
     *
     * config: { pictures: [{src}], words: [string], driver: 'self' | 'page',
     *           size, flips, textScale, entrance, speed, follow (s), release,
     *           demo (editor autoplay until a visitor scrolls), preview (catalogue card) }
     */
    function createRisingFrames(root, initial) {
      const doc = root.ownerDocument;
      const win = doc.defaultView || globalThis;
      const raf = (fn) => (win.requestAnimationFrame || globalThis.requestAnimationFrame)(fn);
      const caf = (id) => (win.cancelAnimationFrame || globalThis.cancelAnimationFrame)?.(id);
      const now = () => (win.performance || globalThis.performance).now();
      const stage = root.querySelector('.risecurtain0264__stage');
      const sticky = root.querySelector('.risecurtain0264__sticky');
      const list = root.querySelector('.risecurtain0264__list');
      const wordsBox = root.querySelector('.risecurtain0264__words');
      const reduced = typeof win.matchMedia === 'function' ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;
      const ON = 'risecurtain0264__card-frame--on';

      let config = { ...initial };
      let cards = [];
      let words = [];
      let cardsKey = '';
      let wordsKey = '';
      let geo = { w: 1, h: 1, portrait: false, cw: 1, ch: 1, step: 1 };
      let current = 0;
      let target = 0;
      let clock = 0; // words entrance clock, seconds
      let wordsOn = false;
      let last = 0;
      let frame = 0;
      let destroyed = false;
      let demo = false;
      let demoStart = now();
      let started = false;

      const isReduced = () => reduced?.matches === true;
      const locked = () => config.preview === true;
      const selfDriven = () => config.driver !== 'page';
      const pictures = () => (Array.isArray(config.pictures) ? config.pictures : []);
      const entrance = () => config.entrance !== false && !isReduced();
      // The editor loop: the whole pass in 5 s at speed 1, then a 1 s rest in
      // which the words leave, so the loop starts on an empty stage again.
      const DEMO_UNIT = 5 / TOTAL;
      const DEMO_REST = 1;

      function build() {
        cards.forEach((el) => el.remove());
        const pics = pictures();
        cards = CARDS.map((card, i) => {
          const el = doc.createElement('div');
          el.className = 'risecurtain0264__card';
          el.style.setProperty('--risecurtain0264-x', `${card.x}%`);
          el.style.zIndex = String(card.layer);
          pics.forEach((pic, k) => {
            const img = doc.createElement('img');
            img.className = 'risecurtain0264__card-frame' + (k === card.shift % pics.length ? ` ${ON}` : '');
            img.setAttribute('alt', '');
            img.setAttribute('draggable', 'false');
            img.setAttribute('decoding', 'async');
            img.setAttribute('src', pic.src);
            el.appendChild(img);
          });
          el.dataset.frame = String(card.shift % (pics.length || 1));
          list.appendChild(el);
          return el;
        });
      }

      function buildWords() {
        words.forEach((el) => el.remove());
        const items = (Array.isArray(config.words) ? config.words : []).map((w) => String(w ?? '').trim()).filter(Boolean).slice(0, WORDS_MAX);
        words = items.map((text, k) => {
          const el = doc.createElement('span');
          el.className = 'risecurtain0264__word';
          el.style.zIndex = String(2 * (k + 1));
          el.textContent = text;
          wordsBox.appendChild(el);
          return el;
        });
      }

      function view() {
        return selfDriven() ? root.clientHeight : sticky.clientHeight;
      }

      function measure() {
        const vh = view();
        if (selfDriven()) root.style.setProperty('--risecurtain0264-view', `${vh}px`);
        else root.style.removeProperty('--risecurtain0264-view');
        const w = sticky.clientWidth || root.clientWidth || 1;
        const h = sticky.clientHeight || vh || 1;
        const portrait = h > w;
        const box = cardBox(w, h, config.size ?? 1, portrait);
        const size = wordSize(w, portrait, config.textScale ?? 1);
        geo = { w, h, portrait, cw: box.w, ch: box.h, step: wordStep(w, portrait, config.textScale ?? 1) };
        root.dataset.orientation = portrait ? 'portrait' : 'landscape';
        root.style.setProperty('--risecurtain0264-card-w', `${box.w.toFixed(2)}px`);
        root.style.setProperty('--risecurtain0264-card-h', `${box.h.toFixed(2)}px`);
        root.style.setProperty('--risecurtain0264-word-size', `${size.toFixed(2)}px`);
        const length = stageLength(config.speed ?? 1, portrait);
        root.style.setProperty('--risecurtain0264-length', length.toFixed(3));
        root.dataset.length = length.toFixed(3);
        words.forEach((el, k) => {
          el.style.top = `calc(50% + ${(wordSlot(k, words.length) * geo.step).toFixed(2)}px)`;
        });
      }

      function renderCards(time) {
        const count = pictures().length;
        for (let i = 0; i < cards.length; i++) {
          const c = cardAt(i, time, { viewH: geo.h, cardH: geo.ch, count, flips: config.flips ?? 3 });
          const el = cards[i];
          el.style.transform = `translate3d(-50%,calc(-50% + ${c.y.toFixed(2)}px),0)`;
          if (count && String(c.frame) !== el.dataset.frame) {
            el.children[Number(el.dataset.frame)]?.classList.remove(ON);
            el.children[c.frame]?.classList.add(ON);
            el.dataset.frame = String(c.frame);
          }
        }
        root.dataset.time = time.toFixed(3);
      }

      function renderWords() {
        const on = !entrance();
        words.forEach((el, k) => {
          const p = on ? 1 : wordAt(k, clock);
          el.style.opacity = p.toFixed(4);
          el.style.visibility = p > 0 ? 'visible' : 'hidden';
          el.style.transform = `translate(-50%,-50%) scale(${(1.1 - 0.1 * p).toFixed(4)})`;
          el.style.filter = p >= 1 ? 'none' : `blur(${(10 * (1 - p)).toFixed(2)}px)`;
        });
        root.dataset.words = on ? '1.000' : (words.length ? wordAt(words.length - 1, clock) : 1).toFixed(3);
      }

      function render(time) {
        renderCards(time);
        renderWords();
      }

      function scrollOffset() {
        if (selfDriven()) return root.scrollTop - stage.offsetTop;
        return -stage.getBoundingClientRect().top;
      }
      function windowNow() {
        return scrollWindow(stage.offsetHeight, view(), config.release ?? 0.499999);
      }
      function scrollTime() {
        const { start, end } = windowNow();
        if (!(end > start)) return 0;
        return clamp01((scrollOffset() - start) / (end - start)) * TOTAL;
      }
      // Scroll position (self-driven) that shows `time` of the pass.
      function scrollFor(time) {
        const { start, end } = windowNow();
        return stage.offsetTop + start + (time / TOTAL) * (end - start);
      }
      const wordsWanted = () => scrollOffset() >= -ENTRY_LINE * view();

      function demoTimes() {
        const speed = config.speed > 0 ? config.speed : 1;
        const run = (TOTAL * DEMO_UNIT) / speed;
        const t = ((now() - demoStart) / 1000) % (run + DEMO_REST);
        const full = entryLength(words.length);
        // Words blur in from the loop's start and leave in the rest.
        const words_ = t <= run ? Math.min(t, full) : full * (1 - (t - run) / DEMO_REST);
        return { time: Math.min(t / run, 1) * TOTAL, clock: Math.max(0, words_) };
      }

      function tick(stamp) {
        frame = 0;
        if (destroyed) return;
        const t = typeof stamp === 'number' ? stamp : now();
        const dt = last ? Math.min((t - last) / 1000, 0.1) : 1 / 60;
        last = t;
        if (demo) {
          const d = demoTimes();
          current = target = d.time;
          clock = d.clock;
          render(current);
          frame = raf(tick);
          return;
        }
        current = isReduced() ? target : followStep(current, target, dt, config.follow);
        const full = entryLength(words.length);
        clock = wordsOn ? Math.min(full, clock + dt) : Math.max(0, clock - dt);
        render(current);
        const entering = entrance() && (wordsOn ? clock < full : clock > 0);
        if (current !== target || entering) frame = raf(tick);
        else last = 0;
      }
      function wake() {
        if (!frame && !destroyed) frame = raf(tick);
      }

      // While the loop plays in its own box, the box shows the pinned stage.
      function pinStage() {
        if (selfDriven()) root.scrollTop = stage.offsetTop;
      }

      // A visitor takes over from the editor demo: the scroller jumps to the
      // moment the demo was showing, so the cards carry on from where they were.
      function takeOver(event) {
        // Only a real visitor counts: a scripted event never stops the loop.
        if (!demo || locked() || event?.isTrusted === false) return;
        demo = false;
        root.dataset.demo = 'false';
        if (selfDriven()) root.scrollTop = scrollFor(current);
        target = current;
        wordsOn = true;
        clock = entryLength(words.length);
      }
      function onScroll() {
        if (demo) return;
        target = scrollTime();
        wordsOn = wordsWanted();
        wake();
      }
      function onResize() {
        measure();
        if (demo) pinStage();
        else { target = scrollTime(); wordsOn = wordsWanted(); }
        render(current);
        wake();
      }
      function onReduced() {
        apply(config);
      }

      const scroller = () => (selfDriven() ? root : win);
      let bound = null;
      function bind() {
        const el = scroller();
        if (bound === el) return;
        unbind();
        el.addEventListener('scroll', onScroll, { passive: true });
        bound = el;
      }
      function unbind() {
        bound?.removeEventListener('scroll', onScroll);
        bound = null;
      }
      root.addEventListener('wheel', takeOver, { passive: true });
      root.addEventListener('touchstart', takeOver, { passive: true });
      root.addEventListener('pointerdown', takeOver, { passive: true });
      root.addEventListener('keydown', takeOver);
      win.addEventListener?.('resize', onResize);
      reduced?.addEventListener?.('change', onReduced);
      const observer = typeof win.ResizeObserver === 'function' ? new win.ResizeObserver(onResize) : null;
      observer?.observe(root);

      function apply(next) {
        config = { ...next };
        const key = JSON.stringify(pictures().map((p) => p.src));
        if (key !== cardsKey) { cardsKey = key; build(); }
        const wkey = JSON.stringify(config.words || []);
        if (wkey !== wordsKey) { wordsKey = wkey; buildWords(); }
        root.dataset.driver = selfDriven() ? 'self' : 'page';
        // Catalogue previews always play; the editor plays from the first mount
        // until a visitor scrolls, and later edits never restart it; exports never
        // play. Reduced motion never plays.
        const wanted = !isReduced() && (locked() || config.demo === true);
        if (!wanted) demo = false;
        else if (locked() || !started) { if (!demo) demoStart = now(); demo = true; }
        started = true;
        root.dataset.demo = String(demo);
        bind();
        measure();
        if (demo) pinStage();
        else {
          target = scrollTime();
          wordsOn = wordsWanted();
          if (!entrance()) clock = entryLength(words.length);
        }
        if (isReduced()) current = target;
        render(current);
        root.dataset.ready = 'true';
        wake();
      }

      apply(config);

      return {
        setConfig(next) { if (!destroyed) apply({ ...config, ...next }); },
        /** Jump to `time` (0..1.3) of the pass with the words shown, and stop the demo. */
        seek(time) {
          if (destroyed) return;
          demo = false;
          root.dataset.demo = 'false';
          current = target = Math.min(Math.max(Number(time) || 0, 0), TOTAL);
          wordsOn = true;
          clock = entryLength(words.length);
          if (selfDriven()) root.scrollTop = scrollFor(current);
          render(current);
        },
        get time() { return current; },
        get target() { return target; },
        get clock() { return clock; },
        get demo() { return demo; },
        get duration() { return TOTAL; },
        get cards() { return cards.slice(); },
        get words() { return words.slice(); },
        destroy() {
          destroyed = true;
          if (frame) caf(frame);
          frame = 0;
          unbind();
          root.removeEventListener('wheel', takeOver);
          root.removeEventListener('touchstart', takeOver);
          root.removeEventListener('pointerdown', takeOver);
          root.removeEventListener('keydown', takeOver);
          win.removeEventListener?.('resize', onResize);
          reduced?.removeEventListener?.('change', onReduced);
          observer?.disconnect();
          cards.forEach((el) => el.remove());
          words.forEach((el) => el.remove());
          cards = [];
          words = [];
          delete root.dataset.ready;
        }
      };
    }

    const engine=createRisingFrames(__q('.risecurtain0264'),{"pictures":pictures,"words":words,"driver":"page","size":1,"flips":3,"textScale":0.85,"entrance":true,"speed":1,"release":0.500001,"follow":0.200001,"demo":false,"preview":false});
    const dispose=()=>{engine.destroy();window.removeEventListener('pagehide',dispose);};
    window.addEventListener('pagehide',dispose,{once:true});
    return dispose;
  }, [pictures, words]);

  return (
    <div ref={__root}>
      <div className="risecurtain0264" data-driver="page" style={{ '--risecurtain0264-bg': '#2f4a3a', '--risecurtain0264-radius': '6' }} role="region" aria-label={label}>
        <section className="risecurtain0264__stage">
          <div className="risecurtain0264__sticky">
            <div className="risecurtain0264__list"></div>
            <p className="risecurtain0264__words" aria-hidden="true"></p>
          </div>
        </section>
      </div>
    </div>
  );
}

