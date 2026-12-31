(() => {
  'use strict';
  const config = window.AntAuthor;
  if (!config) return;
  const name = config.name.trim() || 'Antirōs';
  const english = window.AntI18n?.lang === 'en';
  document.querySelectorAll('[data-author-name]').forEach(node => { node.textContent = name; });
  document.querySelectorAll('[data-author-initials]').forEach(node => { node.textContent = name.split(/\s+/).map(part => part[0]).join('').slice(0,4); });
  const portrait=document.querySelector('[data-author-portrait]');
  if (portrait) {
    portrait.alt=english ? 'Symbolic author avatar of '+name : 'Symbolický autorský avatar – '+name;
    if (config.portrait) {
      portrait.addEventListener('load',()=>{portrait.hidden=false;portrait.parentElement.classList.add('has-portrait');});
      portrait.addEventListener('error',()=>{portrait.hidden=true;portrait.parentElement.classList.remove('has-portrait');});
      portrait.src=config.portrait;
    }
  }
  const signature=document.querySelector('[data-author-signature]');
  const signatureFallback=document.querySelector('[data-author-signature-fallback]');
  if (signature && config.signature) {
    signature.alt=english ? 'Author signature of '+name : 'Autorský podpis – '+name;
    signature.addEventListener('load',()=>{signature.hidden=false;if(signatureFallback)signatureFallback.hidden=true;});
    signature.addEventListener('error',()=>{signature.hidden=true;if(signatureFallback)signatureFallback.hidden=false;});
    signature.src=config.signature;
  }
  document.title=(english?'About the Creator – ':'O autorce – ')+name+' | ANTIRŌS';
  const socialList = document.getElementById('author-socials');
  if (socialList) {
    for (const social of config.socials) {
      if (!social.url) continue;
      let url;
      try { url = new URL(social.url); } catch (_) { continue; }
      if (url.protocol !== 'https:') continue;
      const link=document.createElement('a');
      link.className='author-social';
      link.href=url.href;
      link.target='_blank';
      link.rel='noopener noreferrer';
      const platform=document.createElement('strong');
      platform.textContent=social.platform;
      const handle=document.createElement('span');
      handle.textContent=social.handle || url.hostname;
      const arrow=document.createElement('span');
      arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
      link.append(platform,handle,arrow);
      socialList.append(link);
    }
    const empty=document.getElementById('author-social-empty');
    if (empty) empty.hidden=Boolean(socialList.children.length);
  }
})();
