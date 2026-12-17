// @ts-nocheck
"use client";
// Composant exporté de HorizonX, adapté à Menus Circulaire.
import { useLayoutEffect, useRef } from 'react';

const CSS = `

.capsulestack0519__host{width:100%;height:100%}
.capsulestack0519{position:relative;width:100%;height:100%;container-type:inline-size;background:var(--capsulestack0519-bg,#ffffff);color:var(--capsulestack0519-fg,#050506);
font-family:var(--sans);-webkit-font-smoothing:antialiased;--capsulestack0519-view:100svh}
.capsulestack0519 *,.capsulestack0519 *::before,.capsulestack0519 *::after{box-sizing:border-box}
.capsulestack0519[data-driver='self']{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;overscroll-behavior:contain}
.capsulestack0519[data-driver='self']::-webkit-scrollbar{display:none}
.capsulestack0519[data-preview]{overflow:hidden}
.capsulestack0519[data-driver='page']{height:auto;overflow-x:clip}
.capsulestack0519:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
.capsulestack0519__stage{position:relative;z-index:1;width:100%;pointer-events:none;height:calc(var(--capsulestack0519-n,4) * 156.25svh)}
.capsulestack0519__viewport{position:sticky;top:0;width:100%;height:100vh;height:var(--capsulestack0519-view);overflow:hidden}
.capsulestack0519__card{position:absolute;inset:0;padding:var(--capsulestack0519-pad,24px);transform:translate3d(0,100vh,0);visibility:hidden;will-change:transform;pointer-events:auto;margin:0}
.capsulestack0519__card-wrapper{position:relative;width:100%;height:100%;will-change:transform,opacity}
.capsulestack0519__card-img{position:absolute;inset:0;border-radius:28px;overflow:hidden;background:rgba(127,127,127,.12)}
.capsulestack0519__card-img::after{content:"";position:absolute;inset:0;pointer-events:none;
background:rgba(5,5,6,calc(var(--capsulestack0519-shade,.3) * var(--capsulestack0519-shade-progress,1)))}
.capsulestack0519__card-photo{position:relative;display:block;width:100%;height:100%;object-fit:cover;transform:scale(2);will-change:transform;user-select:none;-webkit-user-select:none;-webkit-user-drag:none}
.capsulestack0519__card-content{position:absolute;inset:0;z-index:1;display:flex;align-items:flex-end;justify-content:center;color:#ffffff}
.capsulestack0519__card-title{position:absolute;top:50%;left:50%;width:100%;padding:0 16px;transform:translate(-50%,-50%);text-align:center}
.capsulestack0519__card-heading{margin:0;opacity:0;transform:scale(1.1);will-change:transform,opacity,filter;font-family:var(--serif);font-size:72px;font-weight:600;letter-spacing:-0.02em;line-height:1.25;color:inherit}
.capsulestack0519__card-description{position:relative;width:40%;margin-bottom:54px;text-align:center;opacity:0;transform:scale(1.1);will-change:transform,opacity,filter}
.capsulestack0519__card-text{margin:0;font-size:19px;font-weight:500;line-height:1.25;color:inherit}
@container (max-width:900px){
.capsulestack0519__card-heading{font-size:32px;letter-spacing:0}
.capsulestack0519__card-description{width:90%}
}
`;

export default function CapsuleStack({ cards, label }: { cards: { src: string; alt: string; title: string; text: string }[]; label: string }) {
  const __root = useRef(null);

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-capsule-stack]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-capsule-stack', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));
    // Original HorizonX code. HorizonX Tools License.
    /**
     * Capsule Stack engine (capsulestack0519): original HorizonX code, no imports,
     * inlined verbatim into the export.
     *
     * Full screen picture cards stacked by scroll. The first card rises small
     * (a rounded capsule at half size) and grows to fill the screen; then every
     * next card slides up over the previous one, which shrinks and fades beneath
     * it. Each card's title and line enter once the card has landed, with a fade,
     * a scale from 1.1 to 1 and a blur that clears.
     *
     * The approved prototype (2026-12-08, v11) drove the cards from one
     * ScrollTrigger over a sticky viewport: the browser pins the viewport
     * (`position: sticky`), and every card transform is computed from one scroll
     * value, so a card never runs on native scroll and then stops on a late pin.
     * This engine keeps that model and replaces GSAP: the poses are pure functions
     * of the scroll (`frameAt`) and the text transitions are small tweens on the
     * animation-frame clock (`easeOut` is GSAP's power4.out).
     *
     * Every class, custom property and data attribute is prefixed with
     * `capsulestack0519` (HorizonX naming rule for scroll animations).
     */

    const CARD_COUNT = 4;
    // The line under the title enters 0.1 s after it.
    const TEXT_DELAY = 0.100001;

    const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
    const lerp = (a, b, k) => a + (b - a) * k;

    /** Landing curve: leaves at scroll speed (slope 1) and, at softness 1, arrives at rest (slope 0). */
    function landing(p, softness = 1) {
      const k = clamp01(p);
      return k + softness * (k * k - k * k * k);
    }

    /** GSAP's power4.out (a quintic ease out), the prototype's text ease. */
    function easeOut(t) {
      return 1 - Math.pow(1 - clamp01(t), 5);
    }

    /**
     * Where each card lands, in pixels of scroll from the moment the stage's top
     * meets the view's top. The component is the stage only (no intro or closing
     * screen, Daniel 2026-12-10), so the first card is already there at scroll 0,
     * small, and grows over `growPx`; the second one lands one view after that
     * growth (at least 1.75 views later, the original 50vh offset plus 25vh gap);
     * every next card 1.25 views later. The last card holds one view, which is
     * where the stage ends. `height` is the stage's height: the sticky viewport
     * is pinned for `total` pixels.
     */
    function timeline(view, growPx = 300, n = CARD_COUNT) {
      const V = Math.max(1, view);
      const G = Math.max(0, growPx);
      const count = Math.max(1, n);
      const arrive = [0];
      if (count > 1) arrive[1] = Math.max(1.75001 * V, G + V);
      for (let i = 2; i < count; i++) arrive[i] = arrive[i - 1] + 1.25001 * V;
      const total = arrive[count - 1] + V;
      return { view: V, grow: G, arrive, total, height: total + V };
    }

    /**
     * Every card's pose at scroll `s` (pixels, as in `timeline`).
     *
     * y: the card's offset below its resting place; photo: the picture's zoom
     * inside its frame; frame: the first card's frame scale; radius: the frame's
     * corners; shade: share of the dark layer (the first card's grows with it);
     * wrapScale / wrapOpacity: a covered card shrinking and fading; revealed:
     * whether its title and line are in.
     */
    function frameAt(s, tl, { startSize = 50, startRadius = 32, radius = 16, exitScale = 75, landing: softness = 1 } = {}) {
      const V = tl.view;
      const start = startSize / 100;
      const exit = exitScale / 100;
      const cards = tl.arrive.map(() => ({ y: V, visible: false, photo: 2, frame: 1, radius: startRadius, shade: 1, wrapScale: 1, wrapOpacity: 1, revealed: false }));
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        // The first card opens the stage: it is in place from the start, also
        // while a page-driven stage is still scrolling into view (s < 0).
        const p = i === 0 ? 1 : clamp01((s - (tl.arrive[i] - V)) / V);
        card.y = V * (1 - landing(p, softness));
        card.visible = p > 0;
        if (i === 0) {
          const g = tl.grow > 0 ? clamp01((s - tl.arrive[0]) / tl.grow) : s >= tl.arrive[0] ? 1 : 0;
          card.frame = start + g * (1 - start);
          card.radius = lerp(startRadius, radius, g);
          card.shade = g;
          card.photo = 1.49999 - 0.5 * g;
          card.revealed = g >= 1;
        } else {
          card.photo = 2 - p;
          card.radius = lerp(startRadius, radius, p);
          card.revealed = p >= 1;
          cards[i - 1].wrapScale = 1 - p * (1 - exit);
          cards[i - 1].wrapOpacity = 1 - p;
        }
      }
      return cards;
    }

    /** Title or line at reveal value `v` (0 hidden, 1 in). */
    function textStyle(v, { textScale = 110, textBlur = 12 } = {}) {
      const k = clamp01(v);
      const from = textScale / 100;
      return { opacity: k, scale: from + (1 - from) * k, blur: textBlur * (1 - k) };
    }

    // The editor loop: rest on the small first card, grow it, hold while its text
    // comes in, bring every next card in with a hold on each, then glide back.
    const DEMO = { rest: 0.499999, grow: 0.900001, move: 1.09999, hold: 0.899999, back: 1.60001 };
    function demoStops(tl) {
      return [tl.arrive[0], tl.arrive[0] + tl.grow, ...tl.arrive.slice(1)];
    }
    function demoSegments(stops) {
      const segs = [[DEMO.rest, stops[0], stops[0]], [DEMO.grow, stops[0], stops[1]], [DEMO.hold, stops[1], stops[1]]];
      for (let i = 2; i < stops.length; i++) segs.push([DEMO.move, stops[i - 1], stops[i]], [DEMO.hold, stops[i], stops[i]]);
      segs.push([DEMO.back, stops[stops.length - 1], stops[0]]);
      return segs;
    }
    function demoLength(n = CARD_COUNT) {
      return DEMO.rest + DEMO.grow + DEMO.hold + Math.max(0, n - 1) * (DEMO.move + DEMO.hold) + DEMO.back;
    }
    /** Scroll shown by the editor loop at `t` seconds; it ends where it began. */
    function demoScroll(t, stops) {
      const segs = demoSegments(stops);
      const length = segs.reduce((sum, [d]) => sum + d, 0);
      let u = ((t % length) + length) % length;
      const smooth = (k) => k * k * (3 - 2 * k);
      for (const [d, a, b] of segs) {
        if (u < d) return a + (b - a) * smooth(u / d);
        u -= d;
      }
      return stops[0];
    }

    /**
     * Mount the stack on `.capsulestack0519`. The root holds only the `__stage`
     * (a tall track whose `__viewport` is sticky); the engine fills the viewport
     * with one card per picture.
     *
     * config: { cards: [{src, alt, title, text}], driver: 'self' | 'page',
     *           startSize, startRadius, radius, exitScale, growPx, landing,
     *           textScale, textBlur, textIn (s), textOut (s),
     *           demo (editor loop until a visitor scrolls), preview (catalogue card) }
     */
    function createCapsuleStack(root, initial) {
      const doc = root.ownerDocument;
      const win = doc.defaultView || globalThis;
      const raf = (fn) => (win.requestAnimationFrame || globalThis.requestAnimationFrame)(fn);
      const caf = (id) => (win.cancelAnimationFrame || globalThis.cancelAnimationFrame)?.(id);
      const now = () => (win.performance || globalThis.performance).now();
      const stage = root.querySelector('.capsulestack0519__stage');
      const viewport = root.querySelector('.capsulestack0519__viewport');
      const reduced = typeof win.matchMedia === 'function' ? win.matchMedia('(prefers-reduced-motion: reduce)') : null;

      let config = { ...initial };
      let parts = [];
      let cardsKey = '';
      let tl = timeline(1);
      let scroll = 0;
      let frame = 0;
      let destroyed = false;
      let demo = false;
      let demoStart = now();
      let started = false;
      let textBusy = false;

      const isReduced = () => reduced?.matches === true;
      const locked = () => config.preview === true;
      const selfDriven = () => config.driver !== 'page';

      const tween = () => ({ v: 0, to: 0, from: null, t0: 0, dur: 0, delay: 0, shown: -1 });

      function build() {
        parts.forEach((part) => part.card.remove());
        const items = (Array.isArray(config.cards) ? config.cards : []).slice(0, CARD_COUNT);
        parts = items.map((item, i) => {
          const card = doc.createElement('article');
          card.className = 'capsulestack0519__card';
          card.dataset.capsulestack0519Card = String(i + 1);
          card.innerHTML =
            '<div class="capsulestack0519__card-wrapper"><div class="capsulestack0519__card-content">' +
            '<div class="capsulestack0519__card-title"><h2 class="capsulestack0519__card-heading"></h2></div>' +
            '<div class="capsulestack0519__card-description"><p class="capsulestack0519__card-text"></p></div></div>' +
            '<div class="capsulestack0519__card-img"><img class="capsulestack0519__card-photo" alt="" draggable="false" decoding="async"></div></div>';
          const heading = card.querySelector('.capsulestack0519__card-heading');
          const line = card.querySelector('.capsulestack0519__card-text');
          heading.textContent = item.title || '';
          line.textContent = item.text || '';
          const img = card.querySelector('img');
          img.setAttribute('src', item.src);
          img.setAttribute('alt', locked() ? '' : item.alt || '');
          if (i === 0) img.setAttribute('fetchpriority', 'high');
          viewport.appendChild(card);
          return {
            card,
            wrapper: card.querySelector('.capsulestack0519__card-wrapper'),
            frame: card.querySelector('.capsulestack0519__card-img'),
            photo: img,
            title: card.querySelector('.capsulestack0519__card-heading'),
            desc: card.querySelector('.capsulestack0519__card-description'),
            titleTween: tween(),
            descTween: tween(),
            revealed: null
          };
        });
      }

      function view() {
        return selfDriven() ? root.clientHeight : viewport.clientHeight;
      }

      function measure() {
        const vh = view() || 1;
        // In its own scroller the view is the root's box; on a page it is the
        // small viewport height the stylesheet already gives the screens.
        if (selfDriven()) root.style.setProperty('--capsulestack0519-view', `${vh}px`);
        else root.style.removeProperty('--capsulestack0519-view');
        tl = timeline(vh, config.growPx ?? 300, parts.length || CARD_COUNT);
        stage.style.height = `${tl.height}px`;
      }

      function schedule(tw, to, dur, delay, t, instant) {
        tw.to = to;
        if (instant) { tw.v = to; tw.from = null; tw.dur = 0; return; }
        tw.from = null;
        tw.t0 = t;
        tw.dur = Math.max(0, dur);
        tw.delay = Math.max(0, delay);
      }
      function reveal(part, on, t, instant) {
        if (part.revealed === on && !instant) return;
        part.revealed = on;
        const snap = instant || isReduced();
        schedule(part.titleTween, on ? 1 : 0, on ? config.textIn ?? 0.749999 : config.textOut ?? 0.500001, 0, t, snap);
        schedule(part.descTween, on ? 1 : 0, on ? config.textIn ?? 0.750001 : config.textOut ?? 0.500001, on ? TEXT_DELAY : 0, t, snap);
      }
      // Advance one tween to time `t`; true while it still moves.
      function step(tw, t) {
        if (tw.v === tw.to && tw.from === null) return false;
        const k = (t - tw.t0) / 1000 - tw.delay;
        if (k < 0) return true;
        // Like GSAP's overwrite, a tween starts from wherever the text is when it begins.
        if (tw.from === null) tw.from = tw.v;
        const e = tw.dur > 0 ? easeOut(k / tw.dur) : 1;
        tw.v = tw.from + (tw.to - tw.from) * e;
        if (k >= tw.dur) { tw.v = tw.to; tw.from = null; return false; }
        return true;
      }
      function paintText(el, tw) {
        const v = Math.round(tw.v * 10000) / 10000;
        if (v === tw.shown) return;
        tw.shown = v;
        const { opacity, scale, blur } = textStyle(v, config);
        el.style.opacity = opacity.toFixed(4);
        el.style.transform = `scale(${scale.toFixed(4)})`;
        el.style.filter = blur > 0.0100001 ? `blur(${blur.toFixed(2)}px)` : 'none';
      }

      function render(s, instant = false) {
        const t = now();
        const poses = frameAt(s, tl, config);
        let busy = false;
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          const pose = poses[i];
          part.card.style.transform = `translate3d(0,${pose.y.toFixed(2)}px,0)`;
          part.card.style.visibility = pose.visible ? 'visible' : 'hidden';
          part.wrapper.style.transform = pose.wrapScale === 1 ? 'none' : `scale(${pose.wrapScale.toFixed(4)})`;
          part.wrapper.style.opacity = pose.wrapOpacity.toFixed(4);
          part.frame.style.transform = pose.frame === 1 ? 'none' : `scale(${pose.frame.toFixed(4)})`;
          part.frame.style.borderRadius = `${pose.radius.toFixed(2)}px`;
          part.frame.style.setProperty('--capsulestack0519-shade-progress', pose.shade.toFixed(4));
          part.photo.style.transform = `scale(${pose.photo.toFixed(4)})`;
          reveal(part, pose.revealed, t, instant);
          if (step(part.titleTween, t)) busy = true;
          if (step(part.descTween, t)) busy = true;
          paintText(part.title, part.titleTween);
          paintText(part.desc, part.descTween);
        }
        textBusy = busy;
        root.dataset.progress = (tl.total > 0 ? Math.min(1, Math.max(0, s / tl.total)) : 0).toFixed(4);
      }

      function scrollOffset() {
        if (selfDriven()) return root.scrollTop - stage.offsetTop;
        return -stage.getBoundingClientRect().top;
      }

      function tick() {
        frame = 0;
        if (destroyed) return;
        if (demo) {
          scroll = demoScroll((now() - demoStart) / 1000, demoStops(tl));
          // The loop scrolls the box too, so it shows what a visitor would see.
          if (selfDriven()) root.scrollTop = stage.offsetTop + scroll;
        } else {
          scroll = scrollOffset();
        }
        render(scroll);
        if (demo || textBusy) frame = raf(tick);
      }
      function wake() {
        if (!frame && !destroyed) frame = raf(tick);
      }

      // A visitor takes over from the editor loop where it was showing.
      function takeOver(event) {
        // Only a real visitor counts: a scripted event (a recorder, a test) never
        // stops the loop.
        if (!demo || locked() || event?.isTrusted === false) return;
        demo = false;
        root.dataset.demo = 'false';
        if (selfDriven()) root.scrollTop = stage.offsetTop + scroll;
      }
      function onScroll() {
        if (demo) return;
        wake();
      }
      function onResize() {
        measure();
        if (demo && selfDriven()) root.scrollTop = stage.offsetTop + scroll;
        render(demo ? scroll : (scroll = scrollOffset()));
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
        const key = JSON.stringify((config.cards || []).map((c) => [c.src, c.alt || '', c.title || '', c.text || '']));
        const rebuilt = key !== cardsKey;
        if (rebuilt) { cardsKey = key; build(); }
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
        if (demo) {
          scroll = demoScroll((now() - demoStart) / 1000, demoStops(tl));
          if (selfDriven()) root.scrollTop = stage.offsetTop + scroll;
        } else if (locked()) {
          // A catalogue card that cannot loop (reduced motion) shows the first
          // card grown.
          scroll = tl.arrive[0] + tl.grow;
          if (selfDriven()) root.scrollTop = stage.offsetTop + scroll;
        } else {
          scroll = scrollOffset();
        }
        // New words or pictures land in their current state, without a replay.
        render(scroll, rebuilt);
        root.dataset.ready = 'true';
        wake();
      }

      apply(config);

      return {
        setConfig(next) { if (!destroyed) apply({ ...config, ...next }); },
        /** Jump to progress `p` (0..1 of the pinned scroll) and stop the editor loop: used by QA captures. */
        seek(p) {
          if (destroyed) return;
          demo = false;
          root.dataset.demo = 'false';
          scroll = Math.min(1, Math.max(0, Number(p) || 0)) * tl.total;
          if (selfDriven()) root.scrollTop = stage.offsetTop + scroll;
          render(scroll, true);
        },
        get scroll() { return scroll; },
        get demo() { return demo; },
        get timeline() { return tl; },
        get cards() { return parts.map((part) => part.card); },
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
          parts.forEach((part) => part.card.remove());
          parts = [];
          delete root.dataset.ready;
        }
      };
    }

    const engine=createCapsuleStack(__q('.capsulestack0519'),{"cards":cards,"driver":"page","startSize":50,"startRadius":28,"radius":28,"exitScale":75,"growPx":300,"landing":1,"textScale":110,"textBlur":12,"textIn":0.750001,"textOut":0.499999,"demo":false,"preview":false});
    const dispose=()=>{engine.destroy();window.removeEventListener('pagehide',dispose);};
    window.addEventListener('pagehide',dispose,{once:true});
    return dispose;
  }, [cards]);

  return (
    <div ref={__root}>
      <div className="capsulestack0519" data-driver="page" style={{ '--capsulestack0519-bg': '#fbf5ec', '--capsulestack0519-fg': '#050506', '--capsulestack0519-pad': '24px', '--capsulestack0519-shade': '0.35', '--capsulestack0519-n': String(cards.length) }} role="region" aria-label={label}>
        <section className="capsulestack0519__stage">
          <div className="capsulestack0519__viewport"></div>
        </section>
      </div>
    </div>
  );
}

