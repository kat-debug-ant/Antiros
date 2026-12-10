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
    const page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i,'').toLowerCase();
    let theme = ['index','vesmir','tharkael-animace'].includes(page) ? 'galaxy' : 'archive';
    if (['profil','ucet','eshop'].includes(page)) theme = 'account';
    for (const [biome,names] of Object.entries(tribes)) if (page === biome || names.includes(page)) theme = biome;
    const requested = new URLSearchParams(location.search).get('biom');
    if (['atlas','mapa'].includes(page) && Object.hasOwn(tribes,requested)) theme = requested;
    const [base,glow,glow2,ink,kind] = themes[theme];
    const scene = document.createElement('div');
    scene.id = 'ant-bg-scene'; scene.setAttribute('aria-hidden','true');
    for (const [k,v] of Object.entries({'--ant-base':base,'--ant-glow':glow,'--ant-glow2':glow2})) scene.style.setProperty(k,v);
    for (const name of ['land','nebula','mist','shade']) { const el = document.createElement('div'); el.className = 'ant-'+name; scene.append(el); }
    const canvas = document.createElement('canvas'); scene.append(canvas);
    if (Object.hasOwn(tribes,theme)) { const url = new URL(theme+'.webp',root).href; const img = new Image(); img.onload = () => scene.style.setProperty('--ant-image',`url("${url}")`); img.src = url; }
    const body = document.body;
    body.dataset.antTheme = theme; body.prepend(scene);
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('ant-background.css',root).href;
    css.onload = () => body.classList.add('ant-bg-active');
    document.head.append(css);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disabled = false; try { disabled = localStorage.getItem('ant-bg-motion') === 'off'; } catch (_) {}
    const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'ant-bg-toggle';
    const target = document.querySelector('footer .wrap, footer .container, footer') || body;
    target.append(toggle);
    const ctx = canvas.getContext('2d');
    let w=1,h=1,particles=[],frame=0,last=0,meteor=null,nextMeteor=0;
    const small = matchMedia('(max-width: 700px), (pointer: coarse)');
    const random = (a,b) => a+Math.random()*(b-a);
    function make() { return {x:random(0,w),y:random(0,h),r:random(.6,kind==='bubble'?3.5:2),speed:random(7,22),phase:random(0,6.28),alpha:random(.3,.85)}; }
    function resize() { w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,small.matches?1.25:1.75);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx?.setTransform(d,0,0,d,0,0);particles=Array.from({length:small.matches?28:kind==='star'?105:65},make); }
    function draw(now,dt,move) {
      if(!ctx)return;ctx.clearRect(0,0,w,h);ctx.fillStyle=ink;ctx.strokeStyle=ink;
      for(const p of particles){
        if(move){if(kind==='star'){p.x+=dt*1.1;}else if(['bubble','ember','firefly'].includes(kind)){p.y-=dt*p.speed*.55;p.x+=Math.sin(now/1800+p.phase)*dt*6;}else if(kind==='snow'){p.y+=dt*p.speed*.75;p.x+=Math.sin(now/1200+p.phase)*dt*8;}else{p.x+=dt*p.speed*(kind==='wind'?3:1.4);p.y+=dt*Math.sin(p.phase)*3;}}
        if(p.x>w+6)p.x=-6;if(p.x< -6)p.x=w+6;if(p.y< -6)p.y=h+6;if(p.y>h+6)p.y=-6;
        ctx.globalAlpha=p.alpha*(move?.7+.3*Math.sin(now/1000+p.phase):.75);ctx.beginPath();
        if(['wind','dust','cloud'].includes(kind)){ctx.ellipse(p.x,p.y,p.r*2.7,p.r*.45,0,0,Math.PI*2);ctx.fill();}else{ctx.arc(p.x,p.y,p.r,0,Math.PI*2);if(kind==='bubble'){ctx.lineWidth=.8;ctx.stroke();}else ctx.fill();}
      }
      if(kind==='star'&&move){if(!meteor&&now>nextMeteor){meteor={x:random(w*.25,w*.95),y:random(0,h*.4),life:0};nextMeteor=now+random(7000,16000);}if(meteor){meteor.x-=dt*420;meteor.y+=dt*245;meteor.life+=dt;ctx.globalAlpha=Math.max(0,1-meteor.life/1.1);const g=ctx.createLinearGradient(meteor.x,meteor.y,meteor.x+105,meteor.y-61);g.addColorStop(0,'#e1faff');g.addColorStop(1,'#e1faff00');ctx.strokeStyle=g;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(meteor.x,meteor.y);ctx.lineTo(meteor.x+105,meteor.y-61);ctx.stroke();if(meteor.life>1.1)meteor=null;}}
      ctx.globalAlpha=1;
    }
    function tick(now){frame=0;if(disabled||reduced.matches||document.hidden)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;draw(now,dt,true);frame=requestAnimationFrame(tick);}
    function sync(){const off=disabled||reduced.matches;body.classList.toggle('ant-bg-off',off);toggle.textContent=off?'✧ Animace pozadí: vypnuté':'✧ Animace pozadí: zapnuté';toggle.setAttribute('aria-pressed',String(!off));toggle.disabled=reduced.matches;toggle.title=reduced.matches?'Respektuje nastavení omezení pohybu zařízení':'';if(frame)cancelAnimationFrame(frame);frame=0;last=0;scene.style.removeProperty('--ant-x');scene.style.removeProperty('--ant-y');if(off||document.hidden)draw(0,0,false);else frame=requestAnimationFrame(tick);}
    toggle.addEventListener('click',()=>{disabled=!disabled;try{localStorage.setItem('ant-bg-motion',disabled?'off':'on');}catch(_){}sync();});
    reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
    addEventListener('resize',()=>{resize();if(disabled||reduced.matches)draw(0,0,false);},{passive:true});
    addEventListener('pointermove',e=>{if(disabled||reduced.matches||small.matches)return;scene.style.setProperty('--ant-x',`${(e.clientX/w-.5)*18}px`);scene.style.setProperty('--ant-y',`${(e.clientY/h-.5)*14}px`);},{passive:true});
    resize();sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
