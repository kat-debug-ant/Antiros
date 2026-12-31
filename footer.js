/* Shared footer: a single source for the public author name and social profile URLs. */
(() => {
  'use strict';
  const footer = document.querySelector('.ant-footer');
  if (!footer) return;
  const config = window.AntAuthor;
  const now = new Date().getFullYear();
  const year = footer.querySelector('[data-footer-year]');
  if (year) year.textContent = now > 2026 ? '2026–'+now : '2026';
  const author = footer.querySelector('[data-footer-author]');
  if (author && config?.name) author.textContent = config.name;
  const socials = footer.querySelector('[data-footer-socials]');
  if (socials && config?.socials) {
    for (const social of config.socials) {
      if (!social.url) continue;
      let url;
      try { url = new URL(social.url); } catch (_) { continue; }
      if (url.protocol !== 'https:') continue;
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className='ant-footer__social-link';
      link.href=url.href;
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.setAttribute('data-no-translate','');
      const name=document.createElement('span');
      name.className='ant-footer__social-name';name.textContent=social.platform;
      const handle=document.createElement('span');
      handle.className='ant-footer__social-handle';handle.textContent=social.handle || url.hostname;
      const arrow=document.createElement('span');
      arrow.className='ant-footer__external';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
      link.append(name,handle,arrow);item.append(link);socials.append(item);
    }
    const fallback=footer.querySelector('[data-footer-social-fallback]');
    if (fallback) fallback.hidden=Boolean(socials.children.length);
  }
  const link=footer.querySelector('[data-footer-discord]');
  const discord=config?.socials?.find(s => s.platform==='Discord');
  if (link && discord?.url) {
    try {const url=new URL(discord.url);if(url.protocol==='https:'){link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';}}catch(_){}
  }
})();
