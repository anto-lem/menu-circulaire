// @ts-nocheck
"use client";
// Composant exporté de HorizonX, adapté à Menus Circulaire.
import { useLayoutEffect, useRef } from 'react';

const CSS = `
.lr-export{width:100%;height:100%}
.lr-export .lr-root{width:100%;height:100%}
.lr-host{width:100%;height:100%}
.lr-frame{display:grid;place-items:center;width:100%;height:100%;overflow:hidden;background:var(--lr-bg)}
.lr-root{position:relative;width:min(100%,var(--lr-w));height:min(100%,var(--lr-h));overflow:hidden;background:var(--lr-bg);container-type:size}
.lr-canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.lr-copy{position:absolute;left:var(--lr-zx);top:var(--lr-zy);width:var(--lr-zw);height:var(--lr-zh);display:flex;flex-direction:column;justify-content:center;align-items:var(--lr-za);text-align:var(--lr-za);gap:0.8em;color:var(--lr-ink);pointer-events:none;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.lr-host [hidden]{display:none!important}
.lr-headline{margin:0;font-weight:600;letter-spacing:-0.028em;line-height:1.02;font-size:clamp(14px,min(4.4cqw,7cqh),72px);max-width:16ch;text-wrap:balance}
.lr-subline{margin:0;font-size:clamp(10px,min(1.25cqw,2.4cqh),18px);line-height:1.5;max-width:42ch;opacity:0.86}
@container (max-width: 699px){
.lr-copy{left:var(--lr-mx);top:var(--lr-my);width:var(--lr-mw);height:var(--lr-mh);align-items:var(--lr-ma);text-align:var(--lr-ma)}
.lr-headline{font-size:clamp(14px,min(8.2cqw,6cqh),40px)}
.lr-subline{font-size:clamp(10px,min(3.8cqw,2.6cqh),16px)}
}
`;

export default function LightRaysPaperLight({ background = "#f7dc86" }: { background?: string }) {
  const __root = useRef(null);

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-light-rays-paper-light]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-light-rays-paper-light', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));
    // Editorial Minimal v2: light filmed through atmosphere, with restraint.
    // Original shading for Light Rays Lab (clean-room). In this family richness comes from the
    // edge and the falloff, not from adding things: one beam, two spots, a fan of filaments or
    // a window patch, each built as an HDR sum in linear light and finished with a filmic
    // shoulder (lr_tonemap), so cores open to white and penumbras keep their tail.
    //
    // Terms (each switched by its own param; presets enable only what they need)
    // - Beams (beams = 1 or 2): a volumetric cone. The cross-section is a super-Gaussian whose
    //   exponent (edge sharpness) decays with depth, so the penumbra widens away from the
    //   source; a long Lorentzian skirt is the forward scatter. Energy falls with the beam's
    //   width and with atmospheric depth (exp), and it eases in from the source. Grain (two
    //   stretched noise octaves) and dust motes live inside the beam body only.
    // - Floor pools (pool > 0): where each beam axis meets the floor line the beam ends in a
    //   soft ellipse that shares the beam's focus; the second beam's focus drifts slowly.
    // - Filament fan (lines > 0): irregular angles, widths, lengths and strengths; each line is
    //   a Gaussian core in device px (never under ~1 px sigma) plus an exponential glow whose
    //   width grows with distance. Leads carry a travelling trace (head plus fading tail).
    // - Paper wall (lightMode): a sun patch through a window off frame. The patch is an affine
    //   box blurred by a penumbra that grows away from the window (analytic box-blur, smoothed),
    //   with window bars and a drifting, domain-warped leaf shadow, on a faintly toothed wall.
    // Geometry: sources are uv points (y down). Beam aims are frame-relative (direction
    // (sin a, cos a) in uv), so a crossing stays put on any aspect. Fan angles are true CSS-px
    // angles (0 = straight down, + = toward +x) so filaments never turn vertical on a phone.

    const hexA = (hex, a) => {
      const h = hex.replace('#', '');
      const full = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
      return `#${full}${Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0')}`;
    };
    const pct = (v) => `${(v * 100).toFixed(1)}%`;

    // Same integer hash as the core (lr_hash on a 2D cell), so the poster draws the same fan.
    const pcg = (v) => {
      const s = (Math.imul(v >>> 0, 747796405) + 2891336453) >>> 0;
      const w = Math.imul(((s >>> ((s >>> 28) + 4)) ^ s) >>> 0, 277803737) >>> 0;
      return ((w >>> 22) ^ w) >>> 0;
    };
    const hash2 = (x, y) => pcg(((Math.floor(x) + (1 << 20)) >>> 0) ^ pcg((Math.floor(y) + (1 << 20)) >>> 0)) / 4294967295;

    // Fan layout shared by shader and poster: true angle (deg) and role of each filament.
    const fanLines = (p) => {
      const n = Math.round(p.lines);
      const out = [];
      for (let i = 0; i < n; i++) {
        let slot = (i + 0.100001 + 0.799999 * hash2(i, 41)) / n;
        slot = Math.min(1, Math.max(0, slot + 0.0450001 * Math.sin(slot * 11 + 1.69999)));
        const lead = (p.leads >= 1 && i === Math.floor(n * 0.379999)) || (p.leads >= 2 && i === Math.floor(n * 0.710001));
        out.push({ a: p.fanAim - p.spread / 2 + p.spread * slot, lead, k: lead ? 1 : (0.16 + 0.5 * hash2(i, 43) ** 2) / 2.20001 });
      }
      return out;
    };

    // Frame-relative aim (deg) to a CSS conic-gradient angle (0 = up, clockwise), 16:10 frame.
    const cssAngle = (aimDeg, ar = 1.6) => {
      const a = (aimDeg * Math.PI) / 180;
      return 180 - (Math.atan2(Math.sin(a) * ar, Math.cos(a)) * 180) / Math.PI;
    };

    const FAMILY = {
      id: 'minimal',
      name: 'Editorial Minimal',
      description:
        'One beam, two stage spots, a fan of filaments or a window patch on paper. Restrained light whose richness is in the edge and the falloff: soft penumbras that widen with distance, filmic cores, slow atmospheric motion.',
      params: [
        { key: 'origin', type: 'vec2', default: [0.560001, -0.119999], label: 'Source or patch centre (uv, y down)' },
        { key: 'aim', type: 'float', default: -3, min: -80, max: 80, step: 0.499999, label: 'Aim (deg, frame-relative, + = right)' },
        { key: 'origin2', type: 'vec2', default: [0.949999, -0.0599999], label: 'Second source (uv)' },
        { key: 'aim2', type: 'float', default: -28, min: -80, max: 80, step: 0.5, label: 'Second aim (deg)' },
        { key: 'beams', type: 'float', default: 1, min: 0, max: 2, step: 1, label: 'Beams (0, 1 or 2)' },
        { key: 'width', type: 'float', default: 0.05, min: 0.00500001, max: 0.300001, step: 0.005, label: 'Beam half-width at source (frame heights)' },
        { key: 'cone', type: 'float', default: 2.5, min: 0, max: 20, step: 0.100001, label: 'Cone half-angle (deg)' },
        { key: 'penumbra', type: 'float', default: 0.300001, min: 0, max: 2, step: 0.0100001, label: 'Penumbra growth with distance' },
        { key: 'sharp', type: 'float', default: 0, min: 0, max: 1, step: 0.0100001, label: 'Edge sharpness at the source' },
        { key: 'focus', type: 'float', default: 0, min: 0, max: 1, step: 0.0100001, label: 'Focus drift (second beam)' },
        { key: 'scatter', type: 'float', default: 0.160001, min: 0, max: 0.600001, step: 0.0099999, label: 'Forward scatter (long penumbra)' },
        { key: 'reach', type: 'float', default: 0.5, min: 0.100001, max: 3, step: 0.0100001, label: 'Atmosphere reach (frame heights)' },
        { key: 'intensity', type: 'float', default: 1, min: 0, max: 4, step: 0.0099999, label: 'Beam energy' },
        { key: 'glow', type: 'float', default: 0.299999, min: 0, max: 3, step: 0.0100001, label: 'Source bloom' },
        { key: 'grain', type: 'float', default: 0.3, min: 0, max: 1, step: 0.01, label: 'Volumetric grain (inside the beam)' },
        { key: 'dust', type: 'float', default: 0.299999, min: 0, max: 1, step: 0.0099999, label: 'Dust motes (inside the beam)' },
        { key: 'pool', type: 'float', default: 0, min: 0, max: 3, step: 0.01, label: 'Floor pool' },
        { key: 'floorY', type: 'float', default: 0.929999, min: 0.499999, max: 1.2, step: 0.005, label: 'Floor line (uv y)' },
        { key: 'colorA', type: 'color', default: '#E6ECF7', label: 'Light colour' },
        { key: 'colorB', type: 'color', default: '#E6ECF7', label: 'Second light / trace colour' },
        { key: 'lines', type: 'float', default: 0, min: 0, max: 24, step: 1, label: 'Filaments' },
        { key: 'fanAim', type: 'float', default: -42, min: -85, max: 85, step: 0.5, label: 'Fan centre (deg, 0 = down)' },
        { key: 'spread', type: 'float', default: 64, min: 4, max: 150, step: 1, label: 'Fan spread (deg)' },
        { key: 'lineWidth', type: 'float', default: 1.1, min: 0.6, max: 3, step: 0.0499999, label: 'Filament core (CSS px)' },
        { key: 'lineIntensity', type: 'float', default: 0.0499999, min: 0, max: 0.499999, step: 0.00500001, label: 'Filament energy' },
        { key: 'lineReach', type: 'float', default: 0.799999, min: 0.1, max: 3, step: 0.0100001, label: 'Filament reach (frame heights)' },
        { key: 'leads', type: 'float', default: 2, min: 0, max: 2, step: 1, label: 'Lead filaments' },
        { key: 'trace', type: 'float', default: 0, min: 0, max: 2, step: 0.0099999, label: 'Signal trace' },
        { key: 'tracePeriod', type: 'float', default: 7, min: 3, max: 20, step: 0.499999, label: 'Trace period (s)' },
        { key: 'lightMode', type: 'bool', default: false, label: 'Paper wall (light mode)' },
        { key: 'patchU', type: 'vec2', default: [0.619999, 0.300001], label: 'Window patch, sill edge (frame heights)' },
        { key: 'patchV', type: 'vec2', default: [0.299999, 0.720001], label: 'Window patch, jamb edge (frame heights)' },
        { key: 'edge', type: 'float', default: 10, min: 1, max: 80, step: 1, label: 'Patch penumbra at the window (CSS px)' },
        { key: 'sun', type: 'float', default: 0.299999, min: 0, max: 1, step: 0.01, label: 'Sun on the wall' },
        { key: 'mullion', type: 'float', default: 0.6, min: 0, max: 1, step: 0.01, label: 'Window bars' },
        { key: 'leaf', type: 'float', default: 0.349999, min: 0, max: 1, step: 0.01, label: 'Leaf shadow' },
        { key: 'wind', type: 'float', default: 1, min: 0, max: 3, step: 0.0499999, label: 'Wind (leaf drift)' },
        { key: 'tooth', type: 'float', default: 0.0119999, min: 0, max: 0.0500001, step: 0.000999999, label: 'Paper tooth' },
        { key: 'sway', type: 'float', default: 0.600001, min: 0, max: 4, step: 0.0499999, label: 'Sway (deg)' },
        { key: 'breathe', type: 'float', default: 0.0500001, min: 0, max: 0.08, step: 0.00499999, label: 'Breathing (at most 8%)' },
        { key: 'follow', type: 'float', default: 1, min: 0, max: 4, step: 0.100001, label: 'Pointer follow (deg)' },
      ],
      glsl: /* glsl */ `
    const float MN_DEG = 0.01745329;
    const float MN_PI = 3.14159265;

    vec3 mn_lin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }
    vec3 mn_srgb(vec3 c) { return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2)); }

    // Frame-relative aim (deg) -> unit direction in CSS px.
    vec2 mn_dir(float aimDeg, vec2 css) {
      float a = aimDeg * MN_DEG;
      return normalize(vec2(sin(a), cos(a)) * css);
    }

    // Volumetric cone. Returns energy (linear, before colour); body = the cross-section alone
    // (0..1) so grain and dust can stay inside the beam. Units: frame heights.
    float mn_beam(vec2 px, vec2 src, vec2 dir, float H, float sharp, float t, float seed,
                  out float body, out float along, out float across, out float rad) {
      vec2 d = px - src;
      along = dot(d, dir) / H;
      across = (d.x * dir.y - d.y * dir.x) / H;
      body = 0.0;
      rad = u_width + max(along, 0.0) * tan(u_cone * MN_DEG);
      if (along <= 0.0) return 0.0;
      // Edge sharpness decays with depth: the penumbra widens away from the source.
      float sh = sharp * exp(-along * u_penumbra * 2.5);
      float pen = u_penumbra * along * 0.35;
      float r = rad + pen;
      float q = abs(across) / r;
      float p = 2.0 + 4.5 * sh;
      body = q < 4.0 ? exp(-0.693 * pow(q, p)) : 0.0;
      float sk = abs(across) / (r * 1.7 + 0.015);
      float skirt = 1.0 / ((1.0 + sk * sk) * sqrt(1.0 + sk * sk));
      float energy = u_width / r;
      float fall = smoothstep(0.0, 0.12, along) * exp(-along / u_reach);
      float g = 1.0;
      if (u_grain > 0.0 && body > 0.02) {
        // Haze rolling through the beam: two octaves stretched along the axis, drifting down it.
        float n1 = lr_noise(vec2(across / r * 1.15 + seed * 13.0, along * 3.2 - t * 0.075));
        float n2 = lr_noise(vec2(across / r * 3.6 - seed * 7.0, along * 10.0 - t * 0.21));
        g = 1.0 + u_grain * ((n1 - 0.5) * 1.3 + (n2 - 0.5) * 0.6);
      }
      return u_intensity * energy * fall * (body * g + u_scatter * skirt);
    }

    // Two parallax layers of motes, only where the beam body is.
    float mn_motes(vec2 px, float body, float t, float seed) {
      if (u_dust <= 0.0 || body < 0.08) return 0.0;
      float m = lr_dust(px, 56.0, 0.5, vec2(3.0, -5.0), t, seed) * 0.6
              + lr_dust(px, 90.0, 0.4, vec2(-6.0, -9.0), t, seed + 3.0);
      return m * u_dust * body;
    }

    // Filament fan from src. Returns linear light (colour included).
    vec3 mn_fan(vec2 px, vec2 src, float H, float t, float lean, vec3 cA, vec3 cB) {
      vec2 d = px - src;
      float dist = length(d);
      float ang = atan(d.x, d.y) / MN_DEG;
      float centre = u_fanAim + lean;
      float margin = 57.3 * min(1.0, 60.0 / max(dist, 1.0)) + 4.0;
      if (abs(ang - centre) > 0.5 * u_spread + margin) return vec3(0.0);   // cheap path
      float n = floor(u_lines + 0.5);
      float lead1 = floor(n * 0.38), lead2 = floor(n * 0.71);
      // Only filaments whose glow can reach this pixel: angular reach of the widest glow
      // (4.6 sigma) at this distance, plus slot jitter, cluster bend and sway.
      float reachDeg = atan(4.6 * (4.0 + 14.0 * dist / H) / max(dist, 1.0)) / MN_DEG;
      float fp = (ang - centre + 0.5 * u_spread) / u_spread;
      float mf = (reachDeg + abs(u_sway)) / u_spread + 0.05;
      float lo = floor((fp - mf) * n - 1.0), hi = ceil((fp + mf) * n);
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 24; i++) {
        float fi = float(i);
        if (fi >= n || fi > hi) break;
        if (fi < lo) continue;
        float h1 = lr_hash(vec2(fi, 41.0));
        float h3 = lr_hash(vec2(fi, 43.0));
        float h2 = fract(h1 * 97.31 + h3 * 13.7);                      // derived: two pcg calls, not four
        float h4 = fract(h3 * 61.17 + h1 * 7.3);
        bool lead = (u_leads > 0.5 && fi == lead1) || (u_leads > 1.5 && fi == lead2);
        float f = (fi + 0.1 + 0.8 * h1) / n;
        f = clamp(f + 0.045 * sin(f * 11.0 + 1.7), 0.0, 1.0);          // loose clusters, never a comb
        float a = centre - 0.5 * u_spread + u_spread * f + u_sway * lr_sway(t, h2);
        vec2 dir = vec2(sin(a * MN_DEG), cos(a * MN_DEG));
        float al = dot(d, dir);
        if (al <= 0.0) continue;
        float depth = al / H;
        float ac = abs(d.x * dir.y - d.y * dir.x) * uScale;           // device px off the line
        float sg = (4.0 + 14.0 * depth) * uScale;                      // glow widens with depth
        if (ac > sg * 4.6) continue;                                   // glow below 0.1% past here
        float sc0 = max(0.5 * u_lineWidth * (lead ? 1.15 : 1.0) * uScale, 0.8);
        float sc = sc0 + 0.9 * depth * uScale;                         // core widens with depth
        float reach = u_lineReach * (lead ? 1.35 : mix(0.3, 1.1, h4));
        float k = lead ? 2.2 : 0.16 + 0.5 * h3 * h3;
        float fade = smoothstep(4.0, 90.0, al) * exp(-depth / reach);
        float core = exp(-0.5 * ac * ac / (sc * sc)) * (sc0 / sc);
        float glow = exp(-ac / sg) * 0.11;
        float prof = core + glow;
        // Signal texture flowing outward along each filament; only paid for near the core.
        float flow = 1.0;
        if (core > 0.02) flow += 0.56 * smoothstep(0.02, 0.12, core) * (lr_noise(vec2(depth * 5.0 - t * 0.4, fi * 3.7 + 0.5)) - 0.5);
        acc += cA * (u_lineIntensity * k * fade * flow * prof);
        if (lead && u_trace > 0.0) {
          float per = u_tracePeriod * (1.0 + 0.35 * h4);
          float ph = fract(t / per + h2);
          float head = ph * reach * H * 1.7;
          float x = al - head;
          float hw = 22.0;
          float along_ = exp(-0.5 * x * x / (hw * hw)) + (x < 0.0 ? 0.6 * exp(x / 220.0) : 0.0);
          float env = sin(MN_PI * ph);
          env *= env;
          float cross_ = exp(-0.5 * ac * ac / (sc * sc * 2.2)) + exp(-ac / (sg * 1.4)) * 0.3;
          acc += cB * (u_trace * u_lineIntensity * env * along_ * cross_ * exp(-0.5 * depth / reach));
        }
      }
      return acc;
    }

    // Box [lo, hi] blurred by a uniform kernel of half-width s, then smoothed (C1): the shape of
    // a window edge lit by a sun disc. A bar narrower than its blur fades, as real shadows do.
    float mn_box(float x, float lo, float hi, float s) {
      float v = clamp((min(x + s, hi) - max(x - s, lo)) / (2.0 * s), 0.0, 1.0);
      return v * v * (3.0 - 2.0 * v);
    }

    vec3 mn_paper(vec2 uv, vec2 px, vec2 css, float H0, float t) {
      vec3 albedo = mn_lin(uBg) / 0.9;
      float H = min(H0, 1.1 * css.x);                 // patch scale: a phone sees a smaller window
      vec2 c = u_origin * css;
      vec2 U = u_patchU * H, V = u_patchV * H;
      vec2 d = px - c;
      float det = U.x * V.y - U.y * V.x;
      float a = (d.x * V.y - d.y * V.x) / det;        // across the sill, -0.5..0.5
      float b = (U.x * d.y - U.y * d.x) / det;        // along the jamb, -0.5..0.5
      // Distance from the window grows along U: so does the penumbra.
      float far = clamp(a + 0.5, 0.0, 1.3);
      float soft = u_edge + u_penumbra * H * far;
      float sa = soft * length(V) / abs(det);
      float sb = soft * length(U) / abs(det);
      float sun = mn_box(a, -0.5, 0.5, sa) * mn_box(b, -0.5, 0.5, sb);
      float bars = 1.0;
      if (sun > 0.0) {
        float wa = 0.012 * H * length(V) / abs(det);
        float wb = 0.012 * H * length(U) / abs(det);
        bars -= u_mullion * mn_box(a, -0.04 - wa, -0.04 + wa, sa);
        bars -= u_mullion * mn_box(b, -0.12 - wb, -0.12 + wb, sb) * (1.0 - 0.5 * mn_box(a, -0.04 - wa, -0.04 + wa, sa));
        // Leaves outside the window: blurred, drifting with the wind, gusting.
        float leaf = 0.0;
        if (u_leaf > 0.0 && sun > 0.002) {
          vec2 g = vec2(lr_sway(t * 1.6, 0.21), lr_sway(t * 1.25, 0.67)) * 0.06 * u_wind;
          vec2 lp = vec2(a * 2.2, b * 2.8) + vec2(t * 0.09 * u_wind, -t * 0.03 * u_wind) + g;
          float nz = lr_warp(lp * 1.5 + vec2(3.1, 8.7), 1.6, t * u_wind * 0.7);
          float bl = 0.03 + 0.14 * far;
          float zone = smoothstep(0.85, -0.25, b + 0.45 * a);           // canopy reaches in from one corner
          leaf = smoothstep(0.5 - bl, 0.5 + bl, nz) * zone;
        }
        bars *= 1.0 - u_leaf * leaf;
      }
      // Room light: brighter around the patch (bounce), falling toward the far corners.
      float bounce = exp(-dot(d / H, d / H) * 1.4);
      float room = 0.82 + 0.1 * bounce - 0.06 * smoothstep(0.3, 1.1, length((uv - vec2(0.45, 0.35)) * vec2(css.x / H, 1.0)));
      float breath = lr_breath(t, u_breathe, 0.37);
      vec3 sunCol = mn_lin(u_colorA);
      vec3 lit = albedo * (room + sunCol * (u_sun * breath * sun * max(bars, 0.0)));
      // Paper tooth: faint, stronger where the sun rakes across it.
      float tooth = (lr_noise(px * 0.55) - 0.5) + 0.6 * (lr_noise(px * 1.4 + 11.0) - 0.5);
      lit *= 1.0 + u_tooth * tooth * (0.5 + 1.5 * sun);
      return mn_srgb(lr_tonemap(lit, 0.82));
    }

    vec3 shade(vec2 uv, vec2 px) {
      vec2 css = uResolution / uScale;
      float H = css.y;
      float t = uTime;
      if (u_lightMode > 0.5) return mn_paper(uv, px, css, H, t);

      float lean = u_follow * (uPointer.x - 0.5) * 2.0 * uPointerActive;
      vec3 cA = mn_lin(u_colorA), cB = mn_lin(u_colorB);
      vec3 L = vec3(0.0);

      if (u_beams > 0.5) {
        vec2 src = u_origin * css;
        vec2 dir = mn_dir(u_aim + u_sway * lr_sway(t, 0.13) + lean, css);
        float breath = lr_breath(t, u_breathe, 0.21);
        float body, al, ac, rad;
        float e = mn_beam(px, src, dir, H, u_sharp, t, 0.0, body, al, ac, rad) * breath;
        // Scatter is slightly cooler than the core (blue sky in the haze).
        float cool = clamp(1.0 - body, 0.0, 1.0);
        L += cA * e * mix(vec3(1.0), vec3(0.86, 0.94, 1.1), cool * 0.6);
        L += cA * mn_motes(px, body, t, 1.0) * 0.06 * breath * exp(-max(al, 0.0) / u_reach);
        float dg = length(px - src) / H;
        L += cA * u_glow * breath * (exp(-dg * dg / 0.012) + 0.18 * exp(-dg / 0.22));
        if (u_pool > 0.0) {
          float land = (u_floorY * css.y - src.y) / max(dir.y * H, 1e-3);
          vec2 pc = src + dir * land * H;
          float rr = (u_width + land * tan(u_cone * MN_DEG)) * 1.15 * H;
          vec2 pd = (px - pc) / vec2(rr, rr * 0.3 + 0.03 * H);
          float pr = length(pd);
          float sh = u_sharp * exp(-land * u_penumbra * 2.5);
          float pool = exp(-0.693 * pow(pr, 2.0 + 2.5 * sh)) + 0.12 * exp(-pr * 0.7);
          L += cA * u_pool * breath * exp(-land / u_reach) * pool;
          L *= 1.0;
        }
      }
      if (u_beams > 1.5) {
        vec2 src = u_origin2 * css;
        vec2 dir = mn_dir(u_aim2 - u_sway * lr_sway(t, 0.58) + lean, css);
        float breath = lr_breath(t, u_breathe, 0.71);
        // Focus pull: the second spot drifts between soft and crisp on a slow clock.
        float sharp = clamp(u_sharp + u_focus * (0.5 + 0.5 * sin(t * 0.41 + 1.3)) - u_focus * 0.5, 0.0, 1.0);
        float body, al, ac, rad;
        float e = mn_beam(px, src, dir, H, sharp, t, 7.0, body, al, ac, rad) * breath;
        float cool = clamp(1.0 - body, 0.0, 1.0);
        L += cB * e * mix(vec3(1.0), vec3(0.9, 0.96, 1.06), cool * 0.6);
        L += cB * mn_motes(px, body, t, 5.0) * 0.06 * breath * exp(-max(al, 0.0) / u_reach);
        float dg = length(px - src) / H;
        L += cB * u_glow * breath * (exp(-dg * dg / 0.012) + 0.18 * exp(-dg / 0.22));
        if (u_pool > 0.0) {
          float land = (u_floorY * css.y - src.y) / max(dir.y * H, 1e-3);
          vec2 pc = src + dir * land * H;
          float rr = (u_width + land * tan(u_cone * MN_DEG)) * 1.15 * H;
          vec2 pd = (px - pc) / vec2(rr, rr * 0.3 + 0.03 * H);
          float pr = length(pd);
          float sh = sharp * exp(-land * u_penumbra * 2.5);
          float pool = exp(-0.693 * pow(pr, 2.0 + 2.5 * sh)) + 0.12 * exp(-pr * 0.7);
          L += cB * u_pool * breath * exp(-land / u_reach) * pool;
        }
      }
      if (u_lines > 0.5) {
        vec2 src = u_origin * css;
        float breath = lr_breath(t, u_breathe, 0.44);
        L += mn_fan(px, src, H, t, lean, cA, cB) * breath;
        float dn = length(px - src);
        // Source: a tiny hot point, a halo and a wide scatter, never a hard dot.
        L += cA * breath * (exp(-dn * dn / 10.0) * 0.9 + exp(-dn / 14.0) * 0.08 + exp(-dn / (0.22 * H)) * u_glow * 0.02);
      }
      return mn_srgb(lr_tonemap(mn_lin(uBg) + L, 0.7));
    }
    `,
      poster(params, preset) {
        const bg = preset?.tokens?.bg || '#08090C';
        const layers = [];
        const [x, y] = params.origin;
        if (params.lightMode) {
          // Paper: a soft, sheared sun patch (two crossed bands give the parallelogram) and room
          // falloff toward the corners.
          const sun = hexA(params.colorA, 0.55);
          layers.push(
            `radial-gradient(ellipse 70% 90% at ${pct(x)} ${pct(y)}, ${hexA(params.colorA, 0.35)}, transparent 70%)`,
            `linear-gradient(118deg, transparent 34%, ${sun} 42%, ${sun} 66%, transparent 78%)`,
            `radial-gradient(ellipse 120% 120% at 40% 30%, transparent 55%, ${hexA('#B8AE9C', 0.18)} 100%)`,
          );
          return layers.join(', ');
        }
        if (params.lines > 0) {
          // The same irregular filament angles as the shader (shared hash), leads brighter.
          const lines = fanLines(params);
          const stops = [];
          for (const l of lines.sort((p, q) => q.a - p.a)) {
            const c = 180 - l.a;
            const al = Math.min(1, (l.lead ? 0.550001 : 0.180001 + 1.09999 * l.k));
            stops.push(`transparent ${(c - 0.35).toFixed(2)}deg`, `${hexA(params.colorA, al)} ${c.toFixed(2)}deg`, `transparent ${(c + 0.35).toFixed(2)}deg`);
          }
          layers.push(
            `radial-gradient(circle 6px at ${pct(x)} ${pct(y)}, ${hexA('#FFFFFF', 0.9)}, transparent)`,
            `radial-gradient(circle 260px at ${pct(x)} ${pct(y)}, ${hexA(params.colorA, 0.16)}, transparent)`,
            `radial-gradient(circle at ${pct(x)} ${pct(y)}, transparent 0, ${bg} 75%)`,
            `conic-gradient(at ${pct(x)} ${pct(y)}, transparent 0deg, ${stops.join(', ')}, transparent 360deg)`,
          );
          return layers.join(', ');
        }
        const cone = (ox, oy, aim, color, a) => {
          const c = cssAngle(aim);
          const w = Math.max(2.49999, params.cone * 1.60001 + params.width * 70);
          // Bell-shaped angular profile (no ridge at the axis), like the shader's gaussian body.
          const bell = [[0, 0], [0.500001, 0.0600001], [0.950001, 0.3], [1.34999, 0.68], [1.69999, 0.919999], [2, 1]];
          const stops = [...bell, ...bell.slice(0, -1).reverse().map(([u, v]) => [4 - u, v])]
            .map(([u, v]) => `${v ? hexA(color, a * v) : 'transparent'} ${(w * u).toFixed(2)}deg`).join(', ');
          return `conic-gradient(from ${(c - w * 2).toFixed(2)}deg at ${pct(ox)} ${pct(oy)}, ${stops}, transparent 360deg)`;
        };
        const pool = (ox, oy, aim, color) => {
          const a = (aim * Math.PI) / 180;
          const land = (params.floorY - oy) / Math.cos(a);
          const px = ox + Math.sin(a) * land;
          return `radial-gradient(ellipse 16% 5% at ${pct(px)} ${pct(params.floorY)}, ${hexA(color, 0.5)}, transparent)`;
        };
        if (params.pool > 0) {
          layers.push(pool(x, y, params.aim, params.colorA));
          if (params.beams >= 2) layers.push(pool(params.origin2[0], params.origin2[1], params.aim2, params.colorB));
        }
        // The light dies into the room toward the bottom, as the shader's atmosphere does.
        layers.push(`linear-gradient(to bottom, ${hexA(bg, 0)} 10%, ${hexA(bg, 0.85)} 70%, ${hexA(bg, 0.6)} 100%)`);
        layers.push(`radial-gradient(ellipse 22% 26% at ${pct(x)} 0%, ${hexA(params.colorA, 0.5)}, transparent)`);
        layers.push(cone(x, y, params.aim, params.colorA, 0.550001));
        if (params.beams >= 2) {
          const [x2, y2] = params.origin2;
          layers.push(`radial-gradient(ellipse 22% 26% at ${pct(x2)} 0%, ${hexA(params.colorB, 0.5)}, transparent)`);
          layers.push(cone(x2, y2, params.aim2, params.colorB, 0.55));
        }
        return layers.join(', ');
      },
      interaction: { pointer: true, ease: 0.35 },
      presets: [
        {
          id: 'single-beam',
          name: 'Single Beam',
          useCase: 'Luxury product launch.',
          headline: 'Made slowly. Shown once.',
          tokens: { bg: '#08090C', rays: ['#E6ECF7'], text: '#F2F4F7' },
          params: {
            origin: [0.56, -0.120001],
            aim: -4,
            beams: 1,
            width: 0.0340001,
            cone: 2.20001,
            penumbra: 0.300001,
            sharp: 0.149999,
            scatter: 0.0700001,
            reach: 0.499999,
            intensity: 1.10001,
            glow: 0.299999,
            grain: 0.399999,
            dust: 0.600001,
            colorA: '#E6ECF7',
            colorB: '#E6ECF7',
            lines: 0,
            sway: 0.599999,
            breathe: 0.0500001,
            follow: 1,
            lightMode: false,
          },
          safeZone: { x: 0.18, y: 0.599999, w: 0.639999, h: 0.28, mobile: { x: 0.0599999, y: 0.579999, w: 0.880001, h: 0.300001 } },
        },
        {
          id: 'twin-spot',
          name: 'Twin Spot',
          useCase: 'Event or keynote stage.',
          headline: 'Doors at six. Keynote at seven.',
          tokens: { bg: '#0A0A0D', rays: ['#FFD2A0', '#A8C6FF'], text: '#F5F3EF' },
          params: {
            origin: [0.0499999, -0.0599999],
            origin2: [0.95, -0.06],
            aim: 30,
            aim2: -30,
            beams: 2,
            width: 0.012,
            cone: 4.20001,
            penumbra: 0.450001,
            sharp: 0.6,
            focus: 0.8,
            scatter: 0.0600001,
            reach: 0.75,
            intensity: 1.30001,
            glow: 0.500001,
            grain: 0.349999,
            dust: 0.249999,
            pool: 1.30001,
            floorY: 0.930001,
            colorA: '#FFD2A0',
            colorB: '#A8C6FF',
            lines: 0,
            sway: 0.699999,
            breathe: 0.0499999,
            follow: 0.800001,
            lightMode: false,
          },
          safeZone: { x: 0.200001, y: 0.3, w: 0.599999, h: 0.299999, mobile: { x: 0.0599999, y: 0.299999, w: 0.879999, h: 0.320001 } },
        },
        {
          id: 'hairline-fan',
          name: 'Hairline Fan',
          useCase: 'Developer tools and fintech.',
          headline: 'Every request, traced to its source.',
          tokens: { bg: '#060709', rays: ['#C9D2E3', '#E4F0FF'], text: '#EEF1F6' },
          params: {
            origin: [0.720001, 0.099999],
            beams: 0,
            colorA: '#C9D2E3',
            colorB: '#E4F0FF',
            glow: 0.6,
            lines: 15,
            fanAim: -40,
            spread: 62,
            lineWidth: 1.20001,
            lineIntensity: 0.0600001,
            lineReach: 0.850001,
            leads: 2,
            trace: 1.59999,
            tracePeriod: 7,
            sway: 0.350001,
            breathe: 0.05,
            follow: 0.599999,
            lightMode: false,
          },
          safeZone: { x: 0.07, y: 0.560001, w: 0.520001, h: 0.320001, mobile: { x: 0.07, y: 0.58, w: 0.860001, h: 0.320001 } },
        },
        {
          id: 'paper-light',
          name: 'Paper Light',
          useCase: 'Editorial or architecture studio.',
          headline: 'Rooms drawn around daylight.',
          tokens: { bg: '#EFEAE1', rays: ['#FFF6E6', '#D9D2C5'], text: '#1A1814' },
          params: {
            origin: [0.680001, 0.420001],
            beams: 0,
            lines: 0,
            colorA: '#FFF6E6',
            colorB: '#D9D2C5',
            patchU: [0.5, 0.2],
            patchV: [0.22, 0.56],
            edge: 8,
            penumbra: 0.100001,
            sun: 0.700001,
            mullion: 0.6,
            leaf: 0.900001,
            wind: 2.60001,
            tooth: 0.0119999,
            breathe: 0.0300001,
            sway: 0,
            follow: 0,
            lightMode: true,
          },
          safeZone: { x: 0.0699999, y: 0.58, w: 0.500001, h: 0.300001, mobile: { x: 0.0699999, y: 0.600001, w: 0.86, h: 0.300001 } },
        },
      ],
    };

    // Light Rays engine: the shared WebGL2 runtime behind the twenty Light Rays tools.
    // Original HorizonX implementation (clean-room). Do not paste code from other
    // light-ray libraries here. The tool modules (`lightRays.js`) own the editor
    // contract; each family file (`lightRays.<family>.js`) owns its shader and presets.
    //
    // createRays(canvas, options) -> { update, pause, resume, destroy, render, stats, setPointer, pulse, sample }
    //
    // options:
    //   family            family module (see src/families/_example.js)          [required]
    //   preset            preset id or preset object (defaults to the first)
    //   params            per-call param overrides (merged over preset.params)
    //   time              number -> fixed virtual time in seconds (deterministic, no loop)
    //   speed             real-time multiplier (default 1)
    //   reducedMotion     true | false | 'auto' (default 'auto' = prefers-reduced-motion)
    //   staticTime        time used for the single reduced-motion frame (default 2)
    //   maxDpr            device pixel ratio cap (default 1.5)
    //   pixelBudget       max drawing-buffer pixels (default 2.4e6)
    //   scroll            number 0..1 -> fixed scroll progress (else measured from layout)
    //   forceFallback     true -> skip WebGL2 and show the CSS poster (used by checks)
    //   preserveDrawingBuffer  for checks/screenshots only
    //   interactive       false -> no pointer, click or scroll listeners (catalogue cards)

    const DEFAULTS = {
      speed: 1,
      reducedMotion: 'auto',
      staticTime: 2,
      maxDpr: 1.5,
      pixelBudget: 2.4e6,
    };

    const PRELUDE = `#version 300 es
    precision highp float;
    precision highp int;
    uniform vec2 uResolution;    // drawing buffer size in device px
    uniform float uScale;        // device px per CSS px
    uniform float uTime;         // seconds (virtual or real)
    uniform vec2 uPointer;       // 0..1, y down
    uniform float uPointerActive;// 0..1, eased
    uniform float uScroll;       // 0..1 progress of the canvas through the viewport
    uniform vec4 uPulse;         // xy 0..1 (y down), z = age in seconds (< 0 means none), w = strength
    uniform vec3 uBg;            // preset background colour (sRGB 0..1)
    out vec4 lrOut;

    uint lr_pcg(uint v) {
      uint s = v * 747796405u + 2891336453u;
      uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
      return (w >> 22u) ^ w;
    }
    // Hash of an integer lattice cell, 0..1.
    float lr_hash(vec2 cell) {
      uvec2 q = uvec2(ivec2(floor(cell)) + ivec2(1 << 20));
      return float(lr_pcg(q.x ^ lr_pcg(q.y))) * (1.0 / 4294967295.0);
    }
    float lr_hash1(float cell) {
      return float(lr_pcg(uint(int(floor(cell)) + (1 << 20)))) * (1.0 / 4294967295.0);
    }
    // Smooth value noise, 0..1.
    float lr_noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = lr_hash(i);
      float b = lr_hash(i + vec2(1.0, 0.0));
      float c = lr_hash(i + vec2(0.0, 1.0));
      float d = lr_hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }
    // 4-octave fractal noise, roughly 0..1.
    float lr_fbm(vec2 p) {
      float sum = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 4; i++) {
        sum += amp * lr_noise(p);
        p = p * 2.07 + vec2(13.7, 7.3);
        amp *= 0.5;
      }
      return sum / 0.9375;
    }

    // ---- v2 finishing kit ------------------------------------------------------------------
    // Opt-in helpers: nothing calls them unless a family does, so v1 output is unchanged.
    // Costs are per pixel; the software renderer used by QA is roughly 50x slower than a GPU.

    // Filmic shoulder. Identity below knee (try 0.6-0.8), soft roll-off above, and energy past
    // 1.0 bleeds toward white, so hot cores open up to white instead of clipping into a flat,
    // over-saturated blob. Hue is preserved below the bleed. Feed it linear-ish HDR sums.
    vec3 lr_tonemap(vec3 c, float knee) {
      c = max(c, vec3(0.0));
      float m = max(max(c.r, c.g), c.b);
      if (m <= knee) return c;
      float r = max(1.0 - knee, 1e-3);
      float mm = knee + r * (1.0 - exp(-(m - knee) / r));
      return mix(c * (mm / m), vec3(mm), smoothstep(1.0, 4.0, m) * 0.9);
    }

    // Soft beam cross-section, 0..1. d = distance from the beam axis, w = half width at the
    // source, depth = distance travelled from the source (same units as d), spread = penumbra
    // growth per unit depth (0.05-0.3 reads like a real wide source). Gaussian body plus a
    // short exponential skirt (forward scattering); energy is conserved, so a beam that widens
    // also dims. There is no hard edge anywhere in this profile.
    float lr_beam(float d, float w, float depth, float spread) {
      float ww = w + spread * max(depth, 0.0);
      float x = abs(d) / max(ww, 1e-4);
      return (0.8 * exp(-x * x * 2.2) + 0.2 * exp(-x * 1.2)) * (w / max(ww, 1e-4));
    }

    // Intensity along a beam: eases in over fadeIn from the source and decays exponentially
    // (to ~37% at falloff), so a beam never starts or stops as a cut.
    float lr_along(float depth, float fadeIn, float falloff) {
      return smoothstep(0.0, max(fadeIn, 1e-4), depth) * exp(-max(depth, 0.0) / max(falloff, 1e-4));
    }

    // 1 in the frame, easing to floorv within margin (in screen heights) of the nearest edge.
    // Use it on structures that would otherwise end on a straight line at the frame
    // (a water surface, a window, a gate), not on beams that simply leave the frame.
    float lr_frameFade(vec2 uv, float margin, float floorv) {
      float aspect = uResolution.x / uResolution.y;
      vec2 e = min(uv, 1.0 - uv) * vec2(aspect, 1.0);
      return mix(floorv, 1.0, smoothstep(0.0, max(margin, 1e-4), min(e.x, e.y)));
    }

    // Domain-warped noise, 0..1: organic variation that never reads as a grid or a comb.
    // Cheap version (value noise, 3 lookups). amount ~0.5-2.0, t drifts the warp slowly.
    float lr_warp(vec2 p, float amount, float t) {
      vec2 q = vec2(lr_noise(p + vec2(0.0, t * 0.05)), lr_noise(p + vec2(5.2, 1.3) - vec2(t * 0.04, 0.0)));
      return lr_noise(p + amount * (q - 0.5) * 2.0);
    }

    // Irregular fan of rays over a 1D coordinate s (an angle, or a position across the frame).
    // Each cell of size cell holds one ray at a jittered position, with its own width
    // (widthMin..widthMax, fractions of cell; keep widthMax <= 1) and strength, skewed so that
    // a few rays lead and most are fillers. Each ray sways on its own slow clock. seed picks
    // the layout. Returns the summed intensity (a lead ray peaks near 1).
    float lr_fan(float s, float cell, float widthMin, float widthMax, float seed, float t) {
      float sum = 0.0;
      float i0 = floor(s / cell);
      for (int k = -1; k <= 1; k++) {
        float i = i0 + float(k);
        float h1 = lr_hash(vec2(i, seed * 97.0 + 1.0));
        float h2 = lr_hash(vec2(i, seed * 97.0 + 2.0));
        float h3 = lr_hash(vec2(i, seed * 97.0 + 3.0));
        float pos = (i + 0.2 + 0.6 * h1) * cell + sin(t * (0.11 + 0.17 * h2) + h3 * 6.2832) * cell * 0.1;
        float w = mix(widthMin, widthMax, h2 * h2) * cell;
        float x = (s - pos) / max(w, 1e-5);
        sum += (0.18 + 0.82 * h3 * h3 * h3) * exp(-x * x * 2.0);
      }
      return sum;
    }

    // Slow breathing multiplier: 1 +- amp (two incommensurate sines, never a visible loop).
    float lr_breath(float t, float amp, float seed) {
      return 1.0 + amp * (0.6 * sin(t * 0.63 + seed * 6.2832) + 0.4 * sin(t * 0.37 + seed * 3.1));
    }
    // Slow sway, -1..1 (periods of about 15 and 23 s). Scale it to a few degrees of rotation.
    float lr_sway(float t, float seed) {
      return 0.62 * sin(t * 0.27 + seed * 6.2832) + 0.38 * sin(t * 0.43 + seed * 2.4);
    }

    // Soft dust motes in CSS px space: at most one mote per cell (cell >= 48 CSS px), a
    // round anti-aliased disc with a faint halo, random size and brightness, drifting with
    // drift (CSS px/s, give each depth layer its own drift for parallax) and twinkling slowly.
    // density 0..1 = share of cells with a mote. Multiply by the local light so motes only
    // appear inside beams. Returns about 0..1.3.
    float lr_dust(vec2 px, float cell, float density, vec2 drift, float t, float seed) {
      vec2 p = px + drift * t;
      vec2 c = floor(p / cell);
      vec2 cs = c + vec2(seed * 131.0, seed * 71.0);
      float h = lr_hash(cs);
      if (h > density) return 0.0;
      vec2 o = vec2(lr_hash(cs + vec2(3.0, 0.0)), lr_hash(cs + vec2(0.0, 9.0)));
      vec2 centre = (c + 0.2 + 0.6 * o) * cell
        + vec2(sin(t * 0.5 + h * 40.0), cos(t * 0.4 + h * 23.0)) * cell * 0.06;
      float r = mix(0.6, 1.7, lr_hash(cs + vec2(21.0, 5.0)));
      float d = length(p - centre);
      float aa = 1.0 / max(uScale, 0.5);
      float disc = 1.0 - smoothstep(r - aa, r + aa, d);
      float halo = exp(-d * d / (r * r * 7.0)) * 0.3;
      float twinkle = 0.6 + 0.4 * sin(t * (0.9 + 1.6 * h) + h * 90.0);
      return (disc + halo) * twinkle * mix(0.45, 1.0, o.x);
    }
    `;

    const MAIN = `
    void main() {
      vec2 css = uResolution / uScale;
      vec2 px = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
      vec2 uv = px / css;
      vec3 c = shade(uv, px);
      // Triangular dither of +-1 LSB so slow gradients never band at 8 bits.
      vec2 cell = floor(gl_FragCoord.xy);
      float d = lr_hash(cell) + lr_hash(cell + vec2(4095.99, 977.001)) - 0.99999;
      lrOut = vec4(clamp(c + d / 255.0, 0.0, 0.99999), 1.0);
    }
    `;

    const VERTEX = `#version 300 es
    void main() {
      vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
    }`;

    function hexToRgb(hex) {
      const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex || '').trim());
      if (!m) return [1, 1, 1];
      const full = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
      return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
    }

    const GLSL_TYPE = { float: 'float', bool: 'float', color: 'vec3', vec2: 'vec2' };

    function resolvePreset(family, preset) {
      if (preset && typeof preset === 'object') return preset;
      const list = family.presets || [];
      return list.find((p) => p.id === preset) || list[0] || { id: 'default', params: {}, tokens: { bg: '#07090f' } };
    }

    function resolveParams(family, preset, overrides) {
      const out = {};
      for (const def of family.params || []) out[def.key] = def.default;
      return Object.assign(out, preset?.params || {}, overrides || {});
    }

    function buildFragment(family) {
      const decls = (family.params || [])
        .map((p) => `uniform ${GLSL_TYPE[p.type] || 'float'} u_${p.key};`)
        .join('\n');
      return `${PRELUDE}\n${decls}\n${family.glsl}\n${MAIN}`;
    }

    function compile(gl, type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`Light Rays shader compile failed: ${log}`);
      }
      return shader;
    }

    function createRays(canvas, options = {}) {
      if (!options.family) throw new Error('createRays: options.family is required');
      let opts = { ...DEFAULTS, ...options };
      let family = opts.family;
      let preset = resolvePreset(family, opts.preset);
      let params = resolveParams(family, preset, opts.params);

      const state = {
        gl: null,
        program: null,
        uniforms: {},
        supported: false,
        error: null,
        frames: 0,
        raf: 0,
        visible: typeof IntersectionObserver !== 'function', // the observer's first callback decides
        staticPending: false,
        hidden: typeof document !== 'undefined' ? document.hidden : false,
        paused: false,
        destroyed: false,
        start: performance.now(),
        last: performance.now(),
        elapsed: 0,
        pointer: [0.499999, 0.500001],     // what the shader sees (eased toward pointerGoal)
        pointerGoal: [0.5, 0.500001], // where the input is
        pointerTarget: 0,
        pointerActive: 0,
        pulse: [0.499999, 0.500001, -1, 0],
        pulseStart: 0,
        scroll: 0,
        cssW: 1,
        cssH: 1,
        scale: 1,
      };

      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.pointerEvents = 'none';
      canvas.style.backgroundColor = preset.tokens?.bg || '#07090f';

      const mql = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
      const isReduced = () => (opts.reducedMotion === 'auto' ? !!mql?.matches : !!opts.reducedMotion);
      const isFixedTime = () => typeof opts.time === 'number';
      const animating = () => !isReduced() && !isFixedTime();
      const running = () => !state.destroyed && !state.paused && state.visible && !state.hidden;

      function currentTime() {
        if (isFixedTime()) return opts.time;
        if (isReduced()) return opts.staticTime;
        return state.elapsed;
      }

      function applyPoster() {
        canvas.style.backgroundColor = preset.tokens?.bg || '#07090f';
        canvas.style.backgroundImage = family.poster ? family.poster(params, preset) : 'none';
        canvas.style.backgroundSize = '100% 100%';
      }

      function initGL() {
        state.supported = false;
        if (opts.forceFallback) return applyPoster();
        const gl = canvas.getContext('webgl2', {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          premultipliedAlpha: false,
          preserveDrawingBuffer: !!opts.preserveDrawingBuffer,
          powerPreference: 'high-performance',
        });
        if (!gl) return applyPoster();
        try {
          const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
          const fs = compile(gl, gl.FRAGMENT_SHADER, buildFragment(family));
          const program = gl.createProgram();
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            throw new Error(`Light Rays program link failed: ${gl.getProgramInfoLog(program)}`);
          }
          state.gl = gl;
          state.program = program;
          state.uniforms = {};
          const names = ['uResolution', 'uScale', 'uTime', 'uPointer', 'uPointerActive', 'uScroll', 'uPulse', 'uBg'];
          for (const p of family.params || []) names.push(`u_${p.key}`);
          for (const n of names) state.uniforms[n] = gl.getUniformLocation(program, n);
          state.vao = gl.createVertexArray();
          state.supported = true;
          canvas.style.backgroundImage = 'none';
        } catch (err) {
          state.error = String(err.message || err);
          console.error(err);
          state.gl = null;
          applyPoster();
        }
      }

      function measure() {
        // Layout size (ignores CSS transforms, so a zoomed stage keeps its real resolution).
        const rect = canvas.getBoundingClientRect();
        state.cssW = Math.max(1, canvas.clientWidth || rect.width || 1);
        state.cssH = Math.max(1, canvas.clientHeight || rect.height || 1);
        let scale = Math.min(typeof devicePixelRatio === 'number' ? devicePixelRatio : 1, opts.maxDpr);
        const area = state.cssW * state.cssH * scale * scale;
        if (area > opts.pixelBudget) scale = Math.sqrt(opts.pixelBudget / (state.cssW * state.cssH));
        const w = Math.max(1, Math.round(state.cssW * scale));
        const h = Math.max(1, Math.round(state.cssH * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        state.scale = w / state.cssW;
        measureScroll(rect);
      }

      function measureScroll(rect = canvas.getBoundingClientRect()) {
        if (typeof opts.scroll === 'number') {
          state.scroll = opts.scroll;
          return;
        }
        const vh = typeof innerHeight === 'number' ? innerHeight : state.cssH;
        const span = vh + rect.height;
        state.scroll = Math.min(1, Math.max(0, (vh - rect.top) / (span || 1)));
      }

      function setUniform(gl, loc, type, value) {
        if (!loc) return;
        if (type === 'color') gl.uniform3fv(loc, hexToRgb(value));
        else if (type === 'vec2') gl.uniform2f(loc, value[0], value[1]);
        else if (type === 'bool') gl.uniform1f(loc, value ? 1 : 0);
        else gl.uniform1f(loc, Number(value) || 0);
      }

      function draw() {
        if (!state.supported || !state.gl) return;
        const gl = state.gl;
        const u = state.uniforms;
        const t = currentTime();
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(state.program);
        gl.bindVertexArray(state.vao);
        gl.uniform2f(u.uResolution, canvas.width, canvas.height);
        gl.uniform1f(u.uScale, state.scale);
        gl.uniform1f(u.uTime, t);
        gl.uniform2f(u.uPointer, state.pointer[0], state.pointer[1]);
        gl.uniform1f(u.uPointerActive, state.pointerActive);
        gl.uniform1f(u.uScroll, state.scroll);
        const age = state.pulse[2] < 0 ? -1 : t - state.pulseStart;
        gl.uniform4f(u.uPulse, state.pulse[0], state.pulse[1], age, state.pulse[3]);
        gl.uniform3fv(u.uBg, hexToRgb(preset.tokens?.bg || '#07090f'));
        for (const p of family.params || []) setUniform(gl, u[`u_${p.key}`], p.type, params[p.key]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        state.frames += 1;
      }

      function frame(now) {
        state.raf = 0;
        if (!running()) return;
        const dt = Math.min(0.100001, Math.max(0, (now - state.last) / 1000));
        state.last = now;
        state.elapsed += dt * opts.speed;
        state.pointerActive += (state.pointerTarget - state.pointerActive) * Math.min(1, dt * 4);
        // Pointer inertia: family.interaction.ease = time constant in seconds (0 = immediate).
        const ease = Number(interaction.ease) || 0;
        const k = ease > 0 ? 1 - Math.exp(-dt / ease) : 1;
        state.pointer = [
          state.pointer[0] + (state.pointerGoal[0] - state.pointer[0]) * k,
          state.pointer[1] + (state.pointerGoal[1] - state.pointer[1]) * k,
        ];
        measureScroll();
        draw();
        if (animating()) state.raf = requestAnimationFrame(frame);
      }

      function schedule() {
        if (state.raf || !running()) return;
        state.last = performance.now();
        state.raf = requestAnimationFrame(frame);
      }

      // Render once now (static modes), or make sure the loop is running.
      // Static modes coalesce every request (resize, observer, input) into one draw per frame.
      function render() {
        if (state.destroyed) return;
        if (animating()) {
          measure();
          schedule();
          return;
        }
        if (state.staticPending || !running()) return;
        state.staticPending = true;
        requestAnimationFrame(() => {
          state.staticPending = false;
          if (state.destroyed || !running()) return;
          measure();
          state.pointerActive = state.pointerTarget;
          state.pointer = state.pointerGoal.slice();
          draw();
        });
      }

      // --- input -------------------------------------------------------------
      const interaction = family.interaction || {};
      function toLocal(ev) {
        const rect = canvas.getBoundingClientRect();
        return [
          (ev.clientX - rect.left) / (rect.width || 1),
          (ev.clientY - rect.top) / (rect.height || 1),
        ];
      }
      function onPointerMove(ev) {
        const [x, y] = toLocal(ev);
        const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
        if (inside) state.pointerGoal = [x, y];
        state.pointerTarget = inside ? 1 : 0;
        if (!animating()) render();
      }
      function onPointerLeave() {
        state.pointerTarget = 0;
        if (!animating()) render();
      }
      function onPointerDown(ev) {
        const [x, y] = toLocal(ev);
        if (x < 0 || x > 1 || y < 0 || y > 1) return;
        api.pulse(x, y);
      }
      function onScroll() {
        if (!animating()) render();
      }
      function onVisibility() {
        state.hidden = document.hidden;
        if (running()) render();
      }

      const listeners = [];
      function listen(target, type, fn, o) {
        target.addEventListener(type, fn, o);
        listeners.push([target, type, fn, o]);
      }
      const wantsInput = opts.interactive !== false;
      if (typeof window !== 'undefined') {
        if (wantsInput && (interaction.pointer || interaction.click)) {
          listen(window, 'pointermove', onPointerMove, { passive: true });
          listen(document.documentElement, 'pointerleave', onPointerLeave, { passive: true });
        }
        if (wantsInput && interaction.click) listen(window, 'pointerdown', onPointerDown, { passive: true });
        if (wantsInput && interaction.scroll) listen(window, 'scroll', onScroll, { passive: true });
        listen(document, 'visibilitychange', onVisibility);
        if (mql) listen(mql, 'change', () => render());
      }

      const io = typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((entries) => {
            for (const e of entries) state.visible = e.isIntersecting;
            if (running()) render();
            else if (state.raf) {
              cancelAnimationFrame(state.raf);
              state.raf = 0;
            }
          })
        : null;
      io?.observe(canvas);
      const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => render()) : null;
      ro?.observe(canvas);

      function onLost(ev) {
        ev.preventDefault();
        state.supported = false;
        state.gl = null;
        if (state.raf) cancelAnimationFrame(state.raf);
        state.raf = 0;
        applyPoster();
      }
      function onRestored() {
        initGL();
        render();
      }
      canvas.addEventListener('webglcontextlost', onLost);
      canvas.addEventListener('webglcontextrestored', onRestored);

      initGL();
      measure();
      if (!state.supported) applyPoster();
      render();

      const api = {
        update(next = {}) {
          if (next.family && next.family !== family) throw new Error('update: create a new instance to change family');
          opts = { ...opts, ...next };
          if ('preset' in next) preset = resolvePreset(family, next.preset);
          params = resolveParams(family, preset, 'params' in next ? next.params : opts.params);
          if (opts.forceFallback && state.supported) {
            state.supported = false;
          }
          if (!state.supported) applyPoster();
          else canvas.style.backgroundColor = preset.tokens?.bg || '#07090f';
          render();
        },
        pause() {
          state.paused = true;
          if (state.raf) cancelAnimationFrame(state.raf);
          state.raf = 0;
        },
        resume() {
          state.paused = false;
          render();
        },
        render,
        setPointer(x, y, active = 1) {
          state.pointerGoal = [x, y];
          state.pointerTarget = active;
          if (!animating()) render();
        },
        // age > 0 back-dates the pulse (deterministic captures of a ripple mid-flight).
        pulse(x = 0.499999, y = 0.499999, strength = 1, age = 0) {
          state.pulse = [x, y, 0, strength];
          state.pulseStart = currentTime() - age;
          if (!animating()) render();
        },
        // Render now and read RGBA bytes of a CSS-fraction rect (checks only).
        sample(fx, fy, fw, fh) {
          if (!state.supported) return null;
          measure();
          if (!animating()) {
            // same as a static render
            state.pointerActive = state.pointerTarget;
            state.pointer = state.pointerGoal.slice();
          }
          draw();
          const gl = state.gl;
          const x = Math.floor(fx * canvas.width);
          const w = Math.max(1, Math.floor(fw * canvas.width));
          const h = Math.max(1, Math.floor(fh * canvas.height));
          const y = canvas.height - Math.floor(fy * canvas.height) - h; // GL origin is bottom-left
          const out = new Uint8Array(w * h * 4);
          gl.readPixels(x, Math.max(0, y), w, h, gl.RGBA, gl.UNSIGNED_BYTE, out);
          return { width: w, height: h, data: out };
        },
        stats() {
          return {
            frames: state.frames,
            supported: state.supported,
            error: state.error,
            running: running(),
            animating: animating(),
            reduced: isReduced(),
            width: canvas.width,
            height: canvas.height,
            scale: state.scale,
            preset: preset.id,
            family: family.id,
          };
        },
        get params() {
          return { ...params };
        },
        get preset() {
          return preset;
        },
        // The clock the shader is drawn at, so a pause can hold this exact frame.
        get time() {
          return currentTime();
        },
        destroy() {
          state.destroyed = true;
          if (state.raf) cancelAnimationFrame(state.raf);
          state.raf = 0;
          io?.disconnect();
          ro?.disconnect();
          for (const [t, type, fn, o] of listeners) t.removeEventListener(type, fn, o);
          canvas.removeEventListener('webglcontextlost', onLost);
          canvas.removeEventListener('webglcontextrestored', onRestored);
          if (state.gl) {
            state.gl.deleteProgram(state.program);
            state.gl.getExtension('WEBGL_lose_context')?.loseContext();
          }
          state.gl = null;
        },
      };
      return api;
    }

    // WCAG 2.x relative luminance and contrast helpers (shared by checks and gallery).
    function relLum(r, g, b) {
      const f = (c) => {
        c /= 255;
        return c <= 0.0404501 ? c / 12.92 : ((c + 0.055) / 1.05501) ** 2.40001;
      };
      return 0.212601 * f(r) + 0.715201 * f(g) + 0.0722001 * f(b);
    }
    function contrast(l1, l2) {
      const a = Math.max(l1, l2);
      const b = Math.min(l1, l2);
      return (a + 0.0500001) / (b + 0.05);
    }
    // Worst-case contrast of a text colour against every pixel of a sample.
    function worstContrast(sample, textHex) {
      const [tr, tg, tb] = hexToRgb(textHex).map((c) => Math.round(c * 255));
      const lt = relLum(tr, tg, tb);
      let worst = Infinity;
      const d = sample.data;
      for (let i = 0; i < d.length; i += 4) {
        const c = contrast(lt, relLum(d[i], d[i + 1], d[i + 2]));
        if (c < worst) worst = c;
      }
      return worst;
    }

    /**
     * Light Rays scene: one running renderer kept in step with a tool config.
     * Shared by the editor mount (`lightRays.js`) and, inlined, by the standalone
     * export (`src/lib/server/tools/lightRays.export.js`), so both drive the
     * engine the same way. Original HorizonX implementation; see the
     * `# Provenance — Light Rays` section of `THIRD_PARTY_NOTICES.md`.
     */

    /**
     * Runs one Light Rays scene on a canvas and keeps it in step with the config.
     * Shared by the editor mount and, inlined, by the export.
     *
     * Every control except pointer response reaches the running renderer through
     * `update`. Pointer response decides which listeners the engine attaches, so
     * turning it on or off swaps in a fresh canvas (a released WebGL context
     * cannot be reused) and holds the paused frame across the swap.
     */
    function createScene(canvas, family, config, preset) {
      let current = config;
      let rays = null;
      const build = (initialPreset) =>
        createRays(canvas, {
          family,
          preset: initialPreset,
          params: current.params,
          speed: current.speed,
          interactive: current.interactive,
          ...(typeof current.scroll === 'number' ? { scroll: current.scroll } : {})
        });
      rays = build(preset);
      if (!current.playing) rays.update({ time: rays.time });

      return {
        get canvas() {
          return canvas;
        },
        update(next, nextPreset) {
          if (next.interactive !== current.interactive) {
            const held = rays.time;
            rays.destroy();
            const fresh = canvas.cloneNode(false);
            canvas.replaceWith(fresh);
            canvas = fresh;
            current = next;
            rays = build(nextPreset);
            if (!current.playing) rays.update({ time: held });
            return;
          }
          current = next;
          rays.update({
            preset: nextPreset,
            params: current.params,
            speed: current.speed,
            scroll: typeof current.scroll === 'number' ? current.scroll : undefined,
            // A number holds the frame on screen; undefined resumes the clock from it.
            time: current.playing ? undefined : rays.time
          });
        },
        destroy() {
          rays?.destroy();
          rays = null;
        }
      };
    }

    const config = {
      "family": "minimal",
      "preset": "paper-light",
      "background": background,
      "textColor": "#1a1814",
      "params": {
        "origin": [
          0.679999,
          0.420001
        ],
        "beams": 0,
        "lines": 0,
        "colorA": "#fff6e6",
        "colorB": "#D9D2C5",
        "patchU": [
          0.499999,
          0.199999
        ],
        "patchV": [
          0.22,
          0.559999
        ],
        "edge": 8,
        "penumbra": 0.100001,
        "sun": 0.699999,
        "mullion": 0.6,
        "leaf": 0.700001,
        "wind": 1.19999,
        "tooth": 0.0120001,
        "breathe": 0.03,
        "sway": 0,
        "follow": 0,
        "lightMode": true
      },
      "safeZone": {
        "x": 0.0699999,
        "y": 0.58,
        "w": 0.500001,
        "h": 0.3,
        "mobile": {
          "x": 0.0699999,
          "y": 0.599999,
          "w": 0.859999,
          "h": 0.300001
        }
      },
      "copy": null,
      "speed": 1,
      "playing": true,
      "interactive": true,
      "scroll": null
    };
    const authored = FAMILY.presets.find((p) => p.id === config.preset);
    const preset = { ...authored, tokens: { ...authored.tokens, bg: config.background, text: config.textColor } };
    const scene = createScene(__q('.lr-canvas'), FAMILY, config, preset);
    const cleanup = () => scene.destroy();
    addEventListener('pagehide', cleanup, { once: true });
    return cleanup;
  }, []);

  return (
    <div ref={__root} className="lr-host lr-export">
      <div className="lr-frame" style={{ '--lr-w': '4000px', '--lr-h': '4000px', '--lr-bg': background, '--lr-ink': '#1a1814' }}>
        <div className="lr-root">
          <canvas className="lr-canvas" aria-hidden="true"></canvas>
          <div className="lr-copy" style={{ '--lr-zx': '7%', '--lr-zy': '58%', '--lr-zw': '50%', '--lr-zh': '30%', '--lr-mx': '7%', '--lr-my': '60%', '--lr-mw': '86%', '--lr-mh': '30%', '--lr-za': 'flex-start', '--lr-ma': 'center' }} hidden>
            <p className="lr-headline" hidden></p>
            <p className="lr-subline" hidden></p>
          </div>
        </div>
      </div>
    </div>
  );
}

