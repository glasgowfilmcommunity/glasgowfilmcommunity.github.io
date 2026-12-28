(() => {
  'use strict';
  const cfg = window.GFC || {};
  const $ = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const el = (tag, text, cls) => { const n=document.createElement(tag); if(text)n.textContent=text; if(cls)n.className=cls; return n; };
  const menu=$('.menu'), nav=$('#navigation');
  // Keep the same six links on every page.
  const pages = [
    ["index.html", "Home"],
    ["events.html", "What’s on"],
    ["new-here.html", "New here?"],
    ["community.html", "Community life"],
    ["community-guidelines.html", "Community Guidelines"],
    ["contact.html", "Get in touch"]
  ];
  const current = location.pathname.split("/").pop() || "index.html";
  if (nav && menu) {
    nav.replaceChildren(...pages.map(([href, title]) => {
      const a = el("a", title);
      a.href = href;
      if (href === current) a.setAttribute("aria-current","page");
      return a;
    }));
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');});
  }
  function url(key) { const v=String(cfg[key]||'').trim(); if(!v)return ''; if(key==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'mailto:'+v:''; try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''} }
  function activate(a,href){a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}}
  all('[data-link]').forEach(a=>{const v=url(a.dataset.link);if(v)activate(a,v)});
  all('[data-contact]').forEach(a=>{const key=a.dataset.contact,v=url(key);if(v){activate(a,v);const status=$(`[data-status="${key}"]`);if(status)status.hidden=true;}else{a.setAttribute('aria-disabled','true');}});
  function photo(src,alt,cls){const n=el('img',null,cls);n.src=src;n.alt=alt||'';n.loading='lazy';return n;}
  all('[data-admins]').forEach(grid=>{const people=Array.isArray(cfg.admins)?cfg.admins:[];people.forEach(a=>{const card=el('article',null,'admin-card');card.append(a.photo?photo(a.photo,a.name,'portrait'):el('div','✳','portrait'));const copy=el('div');copy.append(el('h3',a.name),el('p',a.bio));if(a.favourite)copy.append(el('small','Favourite film: '+a.favourite));card.append(copy);grid.append(card);});});
  all('[data-gallery]').forEach(grid=>{if(cfg.gallery?.length){cfg.gallery.forEach(a=>{const f=el('figure');f.append(photo(a.photo,a.alt),el('figcaption',a.caption));grid.append(f);});}else{['Cinema trips','Post-film chats','Festival adventures'].forEach(x=>grid.append(el('div',x+' · photo to come','placeholder')));}});
  all('[data-films]').forEach(box=>{if(cfg.films?.length){cfg.films.forEach(f=>{box.append(el('h3',f.title),el('p',f.note));});}else box.append(el('p','Our film diary is coming soon.','note'));});
  all('[data-quotes]').forEach(box=>{if(cfg.quotes?.length){cfg.quotes.forEach(q=>{const b=el('blockquote',q.quote);if(q.attribution)b.append(el('footer','— '+q.attribution));box.append(b);});}else box.append(el('p','Member stories will appear here.','note'));});
  // Load the third-party calendar only on request; avoids contacting Google on initial page load.
  let embed;try{const u=new URL(cfg.calendarEmbed);if(u.protocol==='https:'&&u.hostname==='calendar.google.com'&&u.pathname==='/calendar/embed')embed=u;}catch{}
  if(embed)all('[data-calendar]').forEach(box=>{const wrapper=el('div',null,'calendar-load');wrapper.append(el('p','Load the public Google Calendar to see community events. Google will receive your connection details.'));const b=el('button','Load calendar','button dark');b.type='button';wrapper.append(b);box.replaceChildren(wrapper);b.addEventListener('click',()=>{const u=new URL(embed);u.searchParams.set('mode',box.dataset.mode||'AGENDA');u.searchParams.set('ctz','Europe/London');const frame=el('iframe');frame.title='Glasgow Film Community public events calendar';frame.src=u.href;frame.height=box.dataset.mode==='MONTH'?'600':'380';box.replaceChildren(frame);});});
})();

/* ==========================================
   GLASGOW FILM COMMUNITY
   CENTRALISED SOCIAL MEDIA LINKS

   All social media links are managed
   through config.js
   ========================================== */

;(() => {

    const cfg = window.GFC || {};

    const links = [

        // WHATSAPP

        [
            'a[href^="https://chat.whatsapp.com/"]',
            cfg.whatsapp
        ],

        // DISCORD

        [
            'a[href^="https://discord.gg/"], a[href^="https://discord.com/invite/"]',
            cfg.discord
        ],

        // INSTAGRAM

        [
            'a[href^="https://www.instagram.com/glasgowfilmcommunity/"]',
            cfg.instagram
        ],

        // MEETUP

        [
            'a[href^="https://www.meetup.com/glasgow-film-community/"]',
            cfg.meetup
        ]

    ];

    // Update social media links across the page.

    for (const [selector, destination] of links) {

        if (!destination?.startsWith("https://")) {
            continue;
        }

        document.querySelectorAll(selector).forEach(link => {

            link.href = destination;

        });

    }

    // Update community email addresses.

    const oldEmail = "glasgowfilmcommunity@gmail.com";

    if (!cfg.email) return;

    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {

        const url = new URL(link.href);

        if (url.pathname !== oldEmail) return;

        // Preserve existing email subject lines.

        link.href = "mailto:" + cfg.email + url.search;

        // Update visible email addresses.

        if (link.textContent.trim() === oldEmail) {

            link.textContent = cfg.email;

        }

    });

})();
