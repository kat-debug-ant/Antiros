/* ANTIRŌS – independent visual enhancement. */
(() => {
  'use strict';
  if (window.__antBackgroundLoaded) return;
  window.__antBackgroundLoaded = true;
  const scriptURL = document.currentScript?.src || location.href;
  const root = new URL('.', scriptURL);
  const themes = {
    galaxy: ['#050817','#3259a380','#71318b75','#a6dcff','star'],
    sivrua: ['#061711','#1d886e99','#286c3990','#8fffc6','firefly'],
    aquarin: ['#041421','#147dba88','#145d8390','#a4eaff','bubble'],
    shaqaar: ['#22160b','#bd793688','#8d4a2d90','#f5c67d','dust'],
    luravai: ['#15232f','#9cbce078','#4b8db780','#d4eaff','cloud'],
    muruven: ['#0a1a19','#227e7180','#4c704480','#a1e2c1','firefly'],
    vhalmir: ['#0b172b','#55a9ce88','#7771c880','#e5f6ff','snow'],
    mothana: ['#101923','#748aab88','#3d727a80','#e0ecf4','cloud'],
    velrahn: ['#100b20','#7350c288','#2384a780','#c8aeff','firefly'],
    ishvara: ['#092123','#2fbeab88','#2f8d5c80','#a4fff3','bubble'],
    dravari: ['#211e0d','#a78b3b88','#57763a80','#f0dda0','dust'],
    tzhorin: ['#210b0b','#e84b2088','#9b251c80','#ffb066','ember'],
    veyran: ['#101d23','#6f929e88','#536a8180','#d3e2e8','wind'],
    archive: ['#0a1220','#286d7980','#715c9270','#b1e6db','firefly'],
    account: ['#101523','#49698775','#68608c65','#c9d5ea','firefly']
  };
  const tribes = {
    sivrua: ['eshave','noruai','telyra'], aquarin: ['meile','oqirra','uraqo'],
    shaqaar: ['asure','khevai','ataro'], luravai: ['pamyre','alqeri','awyarai'],
    muruven: ['evrashi','talumo','nqave'], vhalmir: ['qirnau','selyon','avruq'],
    mothana: ['ravesh','onqari','telqu'], velrahn: ['umore','qeisha','varnu'],
    ishvara: ['lomai','eshqe','pavura'], dravari: ['seranu','wertuu','pawmia'],
    tzhorin: ['haoru','ishneq','kavuri'], veyran: ['savai','perona','yarqel']
  };
  function init() {
    if (window.self !== window.top) return; // Do not change the embedded planetary system.
    const page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i,'').toLowerCase();
    let theme = ['index','vesmir'].includes(page) ? 'galaxy' : 'archive';
    if (['profil','ucet','eshop'].includes(page)) theme = 'account';
    for (const [biome,names] of Object.entries(tribes)) if (page === biome || names.includes(page)) theme = biome;
    const requested = new URLSearchParams(location.search).get('biom');
    if (['atlas','mapa'].includes(page) && Object.prototype.hasOwnProperty.call(tribes,requested)) theme = requested;
    const isHome = page === 'index';
    const [base,glow,glow2,ink,kind] = themes[theme];
    const scene = document.createElement('div');
    scene.id = 'ant-bg-scene'; scene.setAttribute('aria-hidden','true');
    for (const [k,v] of Object.entries({'--ant-base':base,'--ant-glow':glow,'--ant-glow2':glow2})) scene.style.setProperty(k,v);
    for (const name of ['land','nebula',...(isHome?['nebula-alt','nebula-third','nebula-fourth','nebula-fifth']:[]),'mist','shade']) { const el = document.createElement('div'); el.className = 'ant-'+name; scene.append(el); }
    const canvas = document.createElement('canvas'); scene.append(canvas);
    if (!isHome && Object.prototype.hasOwnProperty.call(tribes,theme)) { const url = new URL(theme+'.webp',root).href; const img = new Image(); img.onload = () => scene.style.setProperty('--ant-image',`url("${url}")`); img.src = url; }
    const body = document.body;
    body.dataset.antTheme = theme; if(isHome) body.dataset.antHome = ""; body.prepend(scene);
    const css = document.createElement('style'); css.id = 'ant-background-v2-style';
    css.textContent = `
/* ANTIRŌS – additive background layer, no layout changes. */
body.ant-bg-active { isolation: isolate; background: #070b14; }
body.ant-bg-active::before { display: none; }
body.ant-bg-active #starCanvas { visibility: hidden; }
#ant-bg-scene { position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; background: var(--ant-base); }
#ant-bg-scene .ant-land, #ant-bg-scene .ant-nebula-alt, #ant-bg-scene .ant-nebula-third, #ant-bg-scene .ant-nebula-fourth, #ant-bg-scene .ant-nebula-fifth, #ant-bg-scene .ant-nebula, #ant-bg-scene .ant-mist, #ant-bg-scene .ant-shade { position: absolute; inset: -5%; }
.ant-land { background: var(--ant-image, none) center / cover no-repeat; transform: translate3d(var(--ant-x,0px),var(--ant-y,0px),0) scale(1.05); transition: transform .6s ease-out; opacity: .76; }
.ant-nebula { background: radial-gradient(ellipse at 18% 72%,var(--ant-glow2),transparent 55%), radial-gradient(ellipse at 76% 18%,var(--ant-glow),transparent 52%), radial-gradient(ellipse at 45% 45%,var(--ant-glow2),transparent 68%); animation: ant-nebula 34s ease-in-out infinite alternate; }
.ant-mist { background: radial-gradient(ellipse at 25% 80%,var(--ant-glow),transparent 50%), radial-gradient(ellipse at 80% 75%,var(--ant-glow2),transparent 46%); opacity: .26; animation: ant-mist 27s ease-in-out infinite alternate; }
.ant-shade { background: linear-gradient(180deg,#04081066,#0408109c 45%,#040810c7),radial-gradient(ellipse at center,transparent 15%,#03060db0 100%); }
#ant-bg-scene canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
body[data-ant-theme="galaxy"] #ant-bg-scene .ant-shade { background: radial-gradient(ellipse at center,transparent,#03050b80),linear-gradient(180deg,#04081022,#04081055); }
body.ant-bg-active .panel, body.ant-bg-active .info-card, body.ant-bg-active .hub-grid a { background: linear-gradient(145deg,#132233dc,#0a1422c9); backdrop-filter: blur(9px); }
body.ant-bg-active .portal-hub { background: linear-gradient(180deg,#0c1423a8,#0f252d70); }
body.ant-bg-active .site-footer { background: #08101cba; }
.ant-bg-settings { display: flex; justify-content: center; align-items: center; width: 100%; padding: 16px 16px 4px; box-sizing: border-box; }
.ant-bg-toggle { position: static; display: inline-flex; align-items: center; gap: .5rem; min-height: 36px; max-width: 100%; color: #e8ded0; background: #101a2be8; border: 1px solid #d5b97c44; border-radius: 999px; padding: 8px 13px; font: 500 .78rem system-ui,sans-serif; cursor: pointer; margin: 0; white-space: normal; text-align: center; }
.ant-bg-toggle::before { content: ''; width: 7px; height: 7px; flex: none; border-radius: 50%; background: #94a0b0; }
.ant-bg-toggle[aria-pressed="true"]::before { background: #9deee3; box-shadow: 0 0 6px #9deee366; }
.ant-bg-toggle:hover:not(:disabled) { border-color: #d5b97c99; }
.ant-bg-toggle:disabled { cursor: default; opacity: .7; }
.ant-bg-toggle:focus-visible { outline: 2px solid #9deee3; outline-offset: 3px; }
.ant-bg-off #ant-bg-scene *, .ant-bg-off #ant-bg-scene { animation: none !important; transition: none !important; }
.ant-bg-off .ant-land { transform: none !important; }
@keyframes ant-nebula { from { transform: translate3d(-2%,1%,0) scale(1); } to { transform: translate3d(3%,-2%,0) scale(1.14); } }
@keyframes ant-mist { from { transform: translateX(-6%); } to { transform: translateX(6%); } }
@keyframes ant-enter { from { opacity: 0; } to { opacity: 1; } }
body.ant-bg-active:not(.ant-bg-off) #ant-bg-scene { animation: ant-enter .7s ease-out; }
@media (max-width: 700px), (pointer: coarse) { .ant-land { transform: none; } body.ant-bg-active .panel, body.ant-bg-active .info-card, body.ant-bg-active .hub-grid a { backdrop-filter: none; } }
@media (prefers-reduced-motion: reduce) { #ant-bg-scene, #ant-bg-scene * { animation: none !important; transition: none !important; } .ant-land { transform: none !important; } }

/* Clearer galaxy and biome scenes, with old decorative stars suppressed. */
body.ant-bg-active .antiros-twinkle { display: none !important; }
body.ant-bg-active #ant-bg-scene .ant-land { opacity: .94; }
body.ant-bg-active #ant-bg-scene .ant-nebula { opacity: .62; }
body[data-ant-theme="galaxy"] #ant-bg-scene .ant-nebula { opacity: 1; background: radial-gradient(ellipse at 18% 72%,#643d9f99,transparent 58%),radial-gradient(ellipse at 77% 22%,#277fac88,transparent 52%),radial-gradient(ellipse at 48% 48%,#59449866,transparent 62%),radial-gradient(ellipse at 30% 20%,#123b6a99,transparent 52%); }
body.ant-bg-active #ant-bg-scene .ant-shade { background: linear-gradient(180deg,#04081044,#04081077 45%,#040810a0),radial-gradient(ellipse at center,transparent 15%,#03060d77 100%); }
body[data-ant-theme="galaxy"] #ant-bg-scene .ant-shade { background: radial-gradient(ellipse at center,transparent,#03050b66); }
/* Home only — independent CSS timeline. The first change begins after 3s;
   a different sky is fully visible every 8s, without JS timer resets. */
body[data-ant-home] #ant-bg-scene .ant-nebula,
body[data-ant-home] #ant-bg-scene .ant-nebula-alt,
body[data-ant-home] #ant-bg-scene .ant-nebula-third,
body[data-ant-home] #ant-bg-scene .ant-nebula-fourth,
body[data-ant-home] #ant-bg-scene .ant-nebula-fifth {
  opacity:0;
  animation:ant-sky-crossfade 40s ease-in-out infinite,ant-nebula 34s ease-in-out infinite alternate;
  background-size:cover;
}
body[data-ant-home] #ant-bg-scene .ant-nebula {opacity:1;animation-delay:-5s,0s;}
body[data-ant-home] #ant-bg-scene .ant-nebula-alt {animation-delay:-37s,-6s;}
body[data-ant-home] #ant-bg-scene .ant-nebula-third {animation-delay:-29s,-12s;}
body[data-ant-home] #ant-bg-scene .ant-nebula-fourth {animation-delay:-21s,-18s;}
body[data-ant-home] #ant-bg-scene .ant-nebula-fifth {animation-delay:-13s,-24s;}
@keyframes ant-sky-crossfade {
  0%,27.5%,100% {opacity:0;}
  7.5%,20% {opacity:1;}
}
/* With animations switched off, the original sky remains readable and still. */
body.ant-bg-off[data-ant-home] #ant-bg-scene .ant-nebula {opacity:1;}
body.ant-bg-off[data-ant-home] #ant-bg-scene .ant-nebula-alt,
body.ant-bg-off[data-ant-home] #ant-bg-scene .ant-nebula-third,
body.ant-bg-off[data-ant-home] #ant-bg-scene .ant-nebula-fourth,
body.ant-bg-off[data-ant-home] #ant-bg-scene .ant-nebula-fifth {opacity:0;}
body[data-ant-home] #ant-bg-scene .ant-mist { opacity: .14; }
body[data-ant-home] #ant-bg-scene .ant-land { display:none; }

/* Mobile GPU-safe home scene: one fixed canvas, no overlapping animated
   compositor tiles or viewport-height reflows while the address bar moves. */
@media (max-width:1024px), (pointer:coarse) {
 body[data-ant-home] #ant-bg-scene {inset:0 0 auto; height:100vh; height:100lvh; animation:none!important; background:#050817; }
 body[data-ant-home] #ant-bg-scene.ant-native-sky > div {display:none!important;}
 body[data-ant-home] #ant-bg-scene canvas {display:block;}
}
@media (max-width: 700px) { .ant-bg-settings { padding: 12px 12px 4px; } .ant-bg-toggle { min-height: 44px; } }
`;
    document.head.append(css);
    body.classList.add('ant-bg-active');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disabled = false; try { disabled = localStorage.getItem('ant-bg-motion') === 'off'; } catch (_) {}
    const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'ant-bg-toggle';
    const settings = document.createElement('div'); settings.className = 'ant-bg-settings'; settings.id = 'ant-bg-settings';
    // Keep the control in the document flow, outside the footer's existing columns.
    (document.querySelector('footer') || body).append(settings);
    settings.append(toggle);
    function english() {
      if (window.AntI18n) return window.AntI18n.lang === 'en';
      const requested = new URLSearchParams(location.search).get('lang');
      if (['en','cs','cz'].includes(requested)) return requested === 'en';
      try { return localStorage.getItem('ant-lang') === 'en'; } catch (_) { return document.documentElement.lang === 'en'; }
    }
    const ctx = canvas.getContext('2d');
    let w=1,h=1,particles=[],frame=0,last=0,meteor=null,nextMeteor=0;
    const small = matchMedia('(max-width: 700px), (pointer: coarse)');
    const mobileHome = matchMedia('(max-width: 1024px), (pointer: coarse)');
    const useNativeSky = () => isHome && mobileHome.matches && !!ctx;
    let skySources=[], skyFrames=[], skyElapsed=5, lastPaint=0, renderedNative=false;
    // Render each existing sky into a small cached bitmap. Blending two bitmaps
    // avoids painting and transforming five full-screen DOM gradients on touch devices.
    function cacheSkies(){
      if(!useNativeSky()){skyFrames=[];return;}
      const width=320, height=Math.max(1,Math.round(width*h/Math.max(1,w)));
      skyFrames=skySources.map(source=>{
        const tile=document.createElement('canvas');tile.width=width;tile.height=height;
        const c=tile.getContext('2d');c.fillStyle=base;c.fillRect(0,0,width,height);
        const layers=[...source.matchAll(/radial-gradient\(ellipse at (\d+)% (\d+)%,(#[0-9a-f]{8}),transparent (\d+)%\)/gi)].reverse();
        for(const [,x,y,color,stop] of layers){
          c.save();c.scale(width,height);
          const cx=Number(x)/100,cy=Number(y)/100, radius=Number(stop)/100*1.35;
          const g=c.createRadialGradient(cx,cy,0,cx,cy,radius);
          g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
          c.fillStyle=g;c.fillRect(0,0,1,1);c.restore();
        }
        return tile;
      });
    }
    function drawNativeSky(dt,move){
      if(!skyFrames.length)return;
      if(move)skyElapsed+=dt;
      const t=move?skyElapsed:5, step=Math.floor(t/8), fraction=(t%8)/8;
      const a=step%skyFrames.length,b=(a+1)%skyFrames.length;
      const mix=Math.max(0,Math.min(1,(fraction-.625)/.375));
      ctx.globalAlpha=1;ctx.drawImage(skyFrames[a],0,0,w,h);
      if(mix>0){ctx.globalAlpha=mix*mix*(3-2*mix);ctx.drawImage(skyFrames[b],0,0,w,h);}
      ctx.globalAlpha=1;
    }
    const random = (a,b) => a+Math.random()*(b-a);
    function make() { return {x:random(0,w),y:random(0,h),r:random(.6,kind==='bubble'?3.5:2),speed:random(7,22),phase:random(0,6.28),alpha:random(.3,.85)}; }
    function resize() {
      const native=useNativeSky();
      const nw=native?scene.clientWidth:innerWidth, nh=native?scene.clientHeight:innerHeight;
      const d=Math.min(devicePixelRatio||1,native?1:small.matches?1.25:1.75);
      if(native===renderedNative && nw===w && nh===h && canvas.width===Math.round(nw*d) && particles.length)return;
      renderedNative=native;scene.classList.toggle('ant-native-sky',native);
      w=Math.max(1,nw);h=Math.max(1,nh);
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx?.setTransform(d,0,0,d,0,0);
      particles=Array.from({length:native||small.matches?28:kind==='star'?105:65},make);
      cacheSkies();if(native)draw(0,0,false);
    }
    // Fictional star patterns, with quiet intervals between appearances.
    const patterns=[
      [[0,.55],[.23,.1],[.5,.32],[.77,.05],[1,.55],[.7,.85]],
      [[0,.82],[.28,.45],[.43,.04],[.58,.44],[1,.65],[.75,.95]],
      [[0,.2],[.24,.5],[.5,.36],[.8,.7],[1,.25]]
    ];
    let constellationClock=0, constellationIndex=0, constellationWait=17;
    function drawConstellation(dt){
      constellationClock+=dt;
      if(constellationClock<constellationWait)return;
      const age=constellationClock-constellationWait;
      if(age>=10){constellationClock=0;constellationWait=random(20,36);constellationIndex=(constellationIndex+1)%patterns.length;return;}
      const a=Math.min(1,age/3,(10-age)/3);
      const width=Math.min(w*.24,240), height=width*.65;
      const ox=w-width-Math.min(w*.12,150), oy=h*.20;
      const points=patterns[constellationIndex].map(([x,y])=>[ox+x*width,oy+y*height]);
      ctx.strokeStyle='#b8d7f3';ctx.lineWidth=.85;ctx.globalAlpha=a*.30;
      ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
      ctx.fillStyle='#e3f3ff';ctx.globalAlpha=a*.8;
      points.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,1.9,0,Math.PI*2);ctx.fill();});
    }
    function draw(now,dt,move) {
      if(!ctx)return;ctx.clearRect(0,0,w,h);if(useNativeSky())drawNativeSky(dt,move);ctx.fillStyle=ink;ctx.strokeStyle=ink;
      for(const p of particles){
        if(move){if(kind==='star'){p.x+=dt*1.1;}else if(['bubble','ember','firefly'].includes(kind)){p.y-=dt*p.speed*.55;p.x+=Math.sin(now/1800+p.phase)*dt*6;}else if(kind==='snow'){p.y+=dt*p.speed*.75;p.x+=Math.sin(now/1200+p.phase)*dt*8;}else{p.x+=dt*p.speed*(kind==='wind'?3:1.4);p.y+=dt*Math.sin(p.phase)*3;}}
        if(p.x>w+6)p.x=-6;if(p.x< -6)p.x=w+6;if(p.y< -6)p.y=h+6;if(p.y>h+6)p.y=-6;
        ctx.globalAlpha=p.alpha*(move?.7+.3*Math.sin(now/1000+p.phase):.75);ctx.beginPath();
        if(['wind','dust','cloud'].includes(kind)){ctx.ellipse(p.x,p.y,p.r*2.7,p.r*.45,0,0,Math.PI*2);ctx.fill();}else{ctx.arc(p.x,p.y,p.r,0,Math.PI*2);if(kind==='bubble'){ctx.lineWidth=.8;ctx.stroke();}else ctx.fill();}
      }
      if(kind==='star'&&move){if(!meteor&&now>nextMeteor){meteor={x:random(w*.25,w*.95),y:random(0,h*.4),life:0};nextMeteor=now+random(7000,16000);}if(meteor){meteor.x-=dt*420;meteor.y+=dt*245;meteor.life+=dt;ctx.globalAlpha=Math.max(0,1-meteor.life/1.1);const g=ctx.createLinearGradient(meteor.x,meteor.y,meteor.x+105,meteor.y-61);g.addColorStop(0,'#e1faff');g.addColorStop(1,'#e1faff00');ctx.strokeStyle=g;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(meteor.x,meteor.y);ctx.lineTo(meteor.x+105,meteor.y-61);ctx.stroke();if(meteor.life>1.1)meteor=null;}}
      if(isHome&&move)drawConstellation(dt);
      ctx.globalAlpha=1;
    }
    function tick(now){frame=0;if(disabled||reduced.matches||document.hidden)return;
      frame=requestAnimationFrame(tick);
      if(useNativeSky()&&now-lastPaint<32)return;
      lastPaint=now;const dt=Math.min(useNativeSky()?.1:.05,(now-(last||now))/1000);last=now;draw(now,dt,true);
    }
    function sync(){const off=disabled||reduced.matches;body.classList.toggle('ant-bg-off',off);const en=english();toggle.textContent=en?(off?'Background animation: off':'Background animation: on'):(off?'Animace pozadí: vypnuto':'Animace pozadí: zapnuto');toggle.setAttribute('aria-pressed',String(!off));toggle.setAttribute('aria-label',en?'Background animation':'Animace pozadí');toggle.disabled=reduced.matches;toggle.title=reduced.matches?(en?'Follows your device’s reduced motion setting.':'Respektuje nastavení omezení pohybu zařízení.'):'';if(frame)cancelAnimationFrame(frame);frame=0;last=0;scene.style.removeProperty('--ant-x');scene.style.removeProperty('--ant-y');if(off||document.hidden)draw(0,0,false);else frame=requestAnimationFrame(tick);}
    if(isHome){
      const skies=[
        // Original purple and blue.
        'radial-gradient(ellipse at 18% 72%,#643d9f99,transparent 58%),radial-gradient(ellipse at 77% 22%,#277fac88,transparent 55%),radial-gradient(ellipse at 30% 20%,#123b6a99,transparent 62%),radial-gradient(ellipse at 48% 48%,#59449844,transparent 65%)',
        // Sapphire and luminous icy blue.
        'radial-gradient(ellipse at 79% 35%,#287dccbb,transparent 49%),radial-gradient(ellipse at 56% 68%,#349dba99,transparent 49%),radial-gradient(ellipse at 18% 27%,#243f9e99,transparent 54%),radial-gradient(ellipse at 82% 65%,#8ac8e844,transparent 24%)',
        // Violet and soft magenta.
        'radial-gradient(ellipse at 73% 27%,#a749a7bb,transparent 54%),radial-gradient(ellipse at 35% 78%,#7536b6aa,transparent 57%),radial-gradient(ellipse at 88% 55%,#c97cab66,transparent 36%),radial-gradient(ellipse at 20% 28%,#32218199,transparent 56%)',
        // Deep teal with a turquoise veil.
        'radial-gradient(ellipse at 83% 63%,#158c91bb,transparent 52%),radial-gradient(ellipse at 33% 21%,#2b8a8399,transparent 54%),radial-gradient(ellipse at 52% 85%,#236f9f99,transparent 49%),radial-gradient(ellipse at 70% 22%,#72c6aa44,transparent 28%)',
        // Muted rose and amber, still against a dark night sky.
        'radial-gradient(ellipse at 75% 38%,#ae654a99,transparent 52%),radial-gradient(ellipse at 53% 72%,#843b7799,transparent 57%),radial-gradient(ellipse at 89% 19%,#c8915e66,transparent 31%),radial-gradient(ellipse at 24% 17%,#343a8799,transparent 56%)'
      ];
      skySources=skies;
      const names=['nebula','nebula-alt','nebula-third','nebula-fourth','nebula-fifth'];
      names.forEach((name,i)=>{scene.querySelector('.ant-'+name).style.background=skies[i];});
    }
    toggle.addEventListener('click' ,()=>{disabled=!disabled;try{localStorage.setItem('ant-bg-motion',disabled?'off':'on');}catch(_){}sync();});
    if (reduced.addEventListener) reduced.addEventListener('change',sync); else if (reduced.addListener) reduced.addListener(sync);document.addEventListener('visibilitychange',sync);
    addEventListener('resize',()=>{resize();if(disabled||reduced.matches)draw(0,0,false);},{passive:true});
    mobileHome.addEventListener?.('change',()=>{resize();sync();});
    addEventListener('pointermove',e=>{if(disabled||reduced.matches||small.matches)return;scene.style.setProperty('--ant-x',`${(e.clientX/w-.5)*18}px`);scene.style.setProperty('--ant-y',`${(e.clientY/h-.5)*14}px`);},{passive:true});
    resize();sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
