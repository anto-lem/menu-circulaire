// @ts-nocheck
"use client";
// Composant exporté de HorizonX, adapté à Menus Circulaire.
import { useLayoutEffect, useRef } from 'react';

const CSS = `
.sxp-root{width:100%}
.sxp-root{position:relative;width:100%;height:100%}
.sxp-root[data-driver='self']{overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;overscroll-behavior:contain}
.sxp-root[data-driver='self']::-webkit-scrollbar{display:none}
.sxp-root[data-frozen='on']{overflow:hidden}
.sxp-root:focus-visible{outline:2px solid #f5f3df;outline-offset:-2px}
.sxp-track{position:relative;width:100%;height:255svh}
.sxp-stage{position:sticky;top:0;width:100%;height:100svh;overflow:hidden;--sxp-title-size:4rem}
.sxp-frame{position:absolute;inset:0;clip-path:inset(18% 28% 18% 28% round 28px);will-change:clip-path}
.sxp-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform;transform-origin:center;user-select:none;-webkit-user-drag:none}
.sxp-scrim{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(to top,rgba(0,0,0,.75),rgba(0,0,0,.1) 45%,rgba(0,0,0,.35))}
.sxp-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.75rem;text-align:center;padding:6%;opacity:0;will-change:opacity,transform;color:#fff}
.sxp-overlay-title{margin:0;font:600 clamp(1.6rem,3.6vw,3rem)/1.1 var(--serif);letter-spacing:-.03em;text-shadow:0 2px 24px rgba(0,0,0,.45)}
.sxp-overlay-body{margin:0;max-width:46ch;font:500 clamp(1rem,1.4vw,1.2rem)/1.5 var(--sans);color:rgba(255,255,255,.92);text-shadow:0 1px 16px rgba(0,0,0,.5)}
.sxp-title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;margin:0;padding:0 6%;text-align:center;font:700 var(--sxp-title-size)/1 var(--serif);letter-spacing:-.03em;color:#fff;text-shadow:0 2px 24px rgba(0,0,0,.45);pointer-events:none;will-change:opacity,transform}
.sxp-hint{position:absolute;left:0;right:0;bottom:1.25rem;text-align:center;font-size:.8125rem;letter-spacing:.02em;color:rgba(255,255,255,.55);pointer-events:none;will-change:opacity,transform}
`;

type Props = { image?: string; alt?: string; title?: string; body?: string };

export default function ScrollExpand({ image, alt, title = "Toute l'épicerie de la semaine, sur un comptoir.", body = "Cinq soupers pour quatre, avec les rabais de la semaine." }: Props) {
  const __root = useRef(null);

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-scroll-expand]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-scroll-expand', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));
    const clamp=(v,a,b)=>(v<a?a:v>b?b:v);
    const ramp=(x,a,b)=>{const t=clamp((x-a)/((b-a)||1e-6),0,1);return t*t*(3-2*t)};
    const aperture=t=>1-Math.pow(1-clamp(t,0,1),2.39999);
    const REST=0.281599;
    const coverage=a=>{if(REST>=.999001)return a;const w=44+(100-44)*a,h=64+(100-64)*a;return clamp(((w*h)/10000-REST)/(1-REST),0,1)};
    const root=__q('.sxp-root');
    const track=__q('.sxp-track');
    const stage=__q('.sxp-stage');
    const frame=__q('.sxp-frame');
    const media=__q('.sxp-media');
    const scrim=__q('.sxp-scrim');
    const title=__q('.sxp-title');
    const hint=__q('.sxp-hint');
    const overlay=__q('.sxp-overlay');
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf=0,current=0,target=0,stageH=0,running=false;
    const apply=p=>{
      const a=aperture(p);
      const w=44+(100-44)*a;
      const h=64+(100-64)*a;
      const ix=Math.max(0,(100-w)/2),iy=Math.max(0,(100-h)/2);
      const r=28+(28-28)*a;
      const m=aperture((p-0.180001)/0.8200000000000001);
      const cov=coverage(a);
      frame.style.clipPath='inset('+iy+'% '+ix+'% '+iy+'% '+ix+'% round '+r+'px)';
      media.style.transform='scale('+(1.27999+(1-1.28001)*m)+')';
      if(scrim)scrim.style.opacity=String(0.350001*cov);
      if(title){const out=ramp(cov,0.24,0.85);title.style.opacity=String(1-out);title.style.transform='translate3d(0,'+(-22*out)+'px,0) scale('+(1-.0400001*out)+')'}
      if(hint){const gone=ramp(cov,0,0.0899999);hint.style.opacity=String(1-gone);hint.style.transform='translate3d(0,'+(10*gone)+'px,0)'}
      if(overlay){const inn=ramp(cov,0.780001,1);overlay.style.opacity=String(inn);overlay.style.transform='translate3d(0,'+(22*(1-inn))+'px,0)'}
    };
    const measure=()=>{
      stageH=window.innerHeight;
      if(stageH<=0)return;
      stage.style.height=stageH+'px';
      track.style.height=(stageH*2.5500000000000003)+'px';
      stage.style.setProperty('--sxp-title-size',clamp((root.clientWidth||stageH)*.0750001,20,84)+'px');
    };
    const read=()=>clamp(-track.getBoundingClientRect().top/(stageH*1.20001),0,1);
    const tick=()=>{
      const k=0.100001 <= 0?1:1-Math.exp(-1/(60*0.099999));
      current+=(target-current)*k;
      if(Math.abs(target-current)<.000400001){current=target;running=false}
      apply(current);
      raf=running?requestAnimationFrame(tick):0;
    };
    const onScroll=()=>{
      target=read();
      if(0.099999 <= 0||reduceMotion){current=target;apply(current);return}
      if(running)return;
      running=true;
      if(!raf)raf=requestAnimationFrame(tick);
    };
    const onResize=()=>{measure();target=read();current=target;apply(current)};
    measure();target=read();current=target;apply(current);
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onResize);
    const ro=new ResizeObserver(onResize);ro.observe(root);
    // La vidéo ne se charge qu'à l'approche de la section, et ne joue pas si l'animation est réduite.
    let io=null;
    if(media.tagName==='VIDEO'){
      io=new IntersectionObserver((es)=>{if(!es[0].isIntersecting)return;io.disconnect();io=null;
        if(media.dataset.poster){media.poster=media.dataset.poster;}
        media.querySelectorAll('source[data-src]').forEach(el=>{el.src=el.dataset.src;el.removeAttribute('data-src')});
        media.load();if(!reduceMotion){const pr=media.play();if(pr&&pr.catch)pr.catch(()=>{});}
      },{rootMargin:'60% 0px'});
      io.observe(root);
    }
    return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);ro.disconnect();if(io)io.disconnect();if(raf)cancelAnimationFrame(raf);};
  }, []);

  return (
    <div ref={__root} className="sxp-root" data-driver="page">
      <div className="sxp-track">
        <div className="sxp-stage">
          <div className="sxp-frame" style={{ clipPath: 'inset(18% 28% 18% 28% round 28px)' }}>
            {image ? (
              <img className="sxp-media" style={{ transform: 'scale(1.28)' }} src={image} alt={alt ?? ''} draggable="false" decoding="async" loading="lazy" />
            ) : (
            <video className="sxp-media" style={{ transform: 'scale(1.28)' }} muted loop playsInline preload="none" data-poster="/assets/world/scene-01-poster.webp" aria-label="Un comptoir de cuisine rempli d'épicerie qui se vide souper après souper">
                <source data-src="/assets/world/scene-01-mobile.mp4" type="video/mp4" media="(max-width: 760px)" />
                <source data-src="/assets/world/scene-01.mp4" type="video/mp4" />
              </video>
            )}
            <div className="sxp-scrim" style={{ opacity: '0' }}></div>
            <div className="sxp-overlay" style={{ opacity: '0', transform: 'translate3d(0,22px,0)' }}>
              <p className="sxp-overlay-title">{title}</p>
              <p className="sxp-overlay-body">{body}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

