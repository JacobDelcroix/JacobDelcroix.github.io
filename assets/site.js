/*
 * Jacob Delcroix — shared site chrome.
 *
 * Every page loads this file in its <head>, before Tailwind (CDN).
 * It holds what is shared between pages, so a change here shows everywhere:
 *   - SITE.links : profile links (LinkedIn, GitHub, Malt, CV…). Leave a value empty to hide it.
 *   - SITE.apps  : the apps listed in the menu and the footer.
 *   - the Tailwind theme (colors, fonts),
 *   - <site-header> and <site-footer>.
 *
 * A page says which language it is in with <html lang="fr|en">, and where its
 * translation lives with <body data-alt="/en/...">.
 */
window.SITE = {
  name: 'Jacob Delcroix',
  email: 'delcroix.jacob@gmail.com',
  links: {
    github: 'https://github.com/JacobDelcroix',
    linkedin: 'https://www.linkedin.com/in/jacob-delcroix-921031225/',
    malt: 'https://www.malt.fr/profile/jacobdelcroix',
    cv: '/assets/cv-jacob-delcroix.pdf', // remplacer le PDF pour mettre le CV à jour
  },
  apps: [
    { slug: 'coach-basket', name: 'Coach Basket', en: false },
    { slug: 'hooparo', name: 'Hooparo', en: true },
    { slug: 'atout-tarot', name: 'Atout Tarot', en: true },
    { slug: 'atout-belote', name: 'Atout Belote', en: true },
    { slug: 'belote-royale', name: 'Belote Royale', en: true },
    { slug: 'busted', name: 'Grillé !', nameEn: 'Busted!', en: true },
  ],
};

/* Tailwind theme, read by the Tailwind browser build loaded after this file. */
document.write(`<style type="text/tailwindcss">
  @theme {
    --font-sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
    --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
    --color-paper: #faf7f2;
    --color-ink: #10131c;
    --color-muted: #5b6070;
    --color-line: #e7e1d7;
    --color-orange: #ff7019;
    --color-navy: #0a1f47;
    --color-court: #f2e3cc;
  }
</style>`);

(function () {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
  const root = lang === 'en' ? '/en/' : '/';
  const t = {
    fr: { apps: 'Apps', about: 'Parcours', contact: 'Contact', reach: 'Me contacter', legal: 'Mentions légales', switch: 'English', switchLabel: 'Voir cette page en anglais', skip: 'Aller au contenu', made: 'Développeur web et mobile, à Lille.', menu: 'Menu' },
    en: { apps: 'Apps', about: 'Background', contact: 'Contact', reach: 'Get in touch', legal: 'Legal notice', switch: 'Français', switchLabel: 'View this page in French', skip: 'Skip to content', made: 'Web and mobile developer, based in Lille, France.', menu: 'Menu' },
  }[lang];

  const appHref = (app) => (lang === 'en' && app.en ? '/en/' : '/') + app.slug + '/';
  const appName = (app) => (lang === 'en' && app.nameEn) || app.name;
  const legalHref = lang === 'en' ? '/en/legal-notice/' : '/mentions-legales/';

  const icon = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    malt: '<svg viewBox="0 0 24 24" aria-hidden="true" class="size-4"><text x="12" y="19" text-anchor="middle" font-size="22" font-weight="800" font-family="system-ui" fill="currentColor">m</text></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  };
  window.SITE.icon = icon;

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const alt = document.body.dataset.alt;
      const appLinks = SITE.apps.map((a) => `<a href="${appHref(a)}" class="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-ink/5"><img src="/images/apps/${a.slug}/icon.png" alt="" width="32" height="32" class="size-8 rounded-lg">${appName(a)}</a>`).join('');
      const link = 'rounded-full px-3.5 py-2 text-ink/75 transition-colors hover:bg-ink/5 hover:text-ink';
      const other = lang === 'en' ? 'fr' : 'en';
      this.innerHTML = `
        <a href="#content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">${t.skip}</a>
        <header class="sticky top-0 z-40 bg-paper/90 backdrop-blur-md">
          <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
            <a href="${root}" class="flex items-center gap-2.5 font-display text-[1.2rem] font-extrabold tracking-tight">
              <svg viewBox="0 0 24 24" aria-hidden="true" class="size-6"><circle cx="12" cy="12" r="12" fill="#ff7019"/><path d="M0 12h24M12 0v24M4 3a12.7 12.7 0 0 1 0 18M20 3a12.7 12.7 0 0 0 0 18" fill="none" stroke="#10131c" stroke-width="1.5"/></svg>
              Jacob Delcroix
            </a>
            <nav class="hidden items-center gap-1 text-[.95rem] font-medium md:flex">
              <div class="group relative">
                <a href="${root}#apps" class="${link} inline-flex items-center gap-1.5">${t.apps}<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" class="size-2.5 transition-transform group-hover:rotate-180"><path d="m2 4 4 4 4-4"/></svg></a>
                <div class="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"><div class="rounded-2xl border border-line bg-white p-2 shadow-xl">${appLinks}</div></div>
              </div>
              <a href="${root}#parcours" class="${link}">${t.about}</a>
              ${alt ? `<a href="${alt}" hreflang="${other}" aria-label="${t.switchLabel}" class="${link}">${t.switch}</a>` : ''}
              <a href="${root}#contact" class="ml-2 rounded-full bg-ink px-5 py-2 font-semibold text-paper transition-colors hover:bg-orange hover:text-ink">${t.reach}</a>
            </nav>
            <button type="button" class="-mr-2 grid size-11 place-items-center rounded-full hover:bg-ink/5 md:hidden" aria-expanded="false" aria-label="${t.menu}" data-menu-toggle>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" class="size-6"><path d="M4 8h16M4 16h16"/></svg>
            </button>
          </div>
          <div class="hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line px-4 pb-6 pt-3 font-medium md:hidden" data-menu>
            ${appLinks}
            <div class="mt-3 border-t border-line pt-3">
              <a href="${root}#parcours" class="block rounded-xl px-2.5 py-2.5">${t.about}</a>
              ${alt ? `<a href="${alt}" hreflang="${other}" class="block rounded-xl px-2.5 py-2.5">${t.switch}</a>` : ''}
              <a href="${root}#contact" class="mt-3 block rounded-full bg-ink px-5 py-3 text-center font-semibold text-paper">${t.reach}</a>
            </div>
          </div>
        </header>`;
      const toggle = this.querySelector('[data-menu-toggle]');
      const menu = this.querySelector('[data-menu]');
      const show = (open) => {
        menu.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', String(open));
      };
      toggle.addEventListener('click', () => show(menu.classList.contains('hidden')));
      menu.addEventListener('click', (event) => { if (event.target.closest('a')) show(false); });
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const socials = ['linkedin', 'github', 'malt']
        .filter((k) => SITE.links[k])
        .map((k) => `<li><a href="${SITE.links[k]}" class="inline-flex items-center gap-2 hover:text-paper" rel="me noopener" target="_blank">${icon[k]} ${k === 'github' ? 'GitHub' : k === 'linkedin' ? 'LinkedIn' : 'Malt'}</a></li>`)
        .join('');
      this.innerHTML = `
        <footer class="mt-24 bg-ink text-paper/70">
          <div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div class="lg:col-span-2">
              <p class="font-display text-xl font-bold text-paper">Jacob Delcroix</p>
              <p class="mt-2 max-w-sm text-sm">${t.made}</p>
            </div>
            <div>
              <p class="text-sm font-semibold text-paper">${t.apps}</p>
              <ul class="mt-3 space-y-2 text-sm">${SITE.apps.map((a) => `<li><a class="hover:text-paper" href="${appHref(a)}">${appName(a)}</a></li>`).join('')}</ul>
            </div>
            <div>
              <p class="text-sm font-semibold text-paper">${t.contact}</p>
              <ul class="mt-3 space-y-2 text-sm">
                <li><a class="inline-flex items-center gap-2 hover:text-paper" href="mailto:${SITE.email}">${icon.mail} ${SITE.email}</a></li>
                ${socials}
                <li><a class="hover:text-paper" href="${legalHref}">${t.legal}</a></li>
              </ul>
            </div>
          </div>
          <p class="border-t border-paper/10 py-6 text-center text-xs">© ${new Date().getFullYear()} Jacob Delcroix</p>
        </footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);

  /* Elements with data-link="linkedin|github|malt|cv" take their URL from SITE.links, or disappear when it is empty. */
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-link]').forEach((el) => {
      const url = SITE.links[el.dataset.link];
      if (!url) {
        el.remove();
        return;
      }
      el.href = url;
    });
    document.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon[el.dataset.icon] || '';
    });
  });
})();
