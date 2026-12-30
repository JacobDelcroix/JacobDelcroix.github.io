/*
 * La table animée de Belote Royale : <royale-table></royale-table>.
 *
 * Deux plis justes, joués en boucle à pique : coupe au 9 (35 points), puis as
 * de trèfle maître (21). Le tapis change à chaque pli, comme dans le jeu.
 * Rien ne bouge hors de l'écran, en pause, ou si le visiteur préfère moins
 * d'animations.
 */
(function () {
  const en = document.documentElement.lang === 'en';
  const t = en
    ? { us: 'Us', them: 'Them', trump: 'Trump', pause: 'Pause the animation', play: 'Play the animation', label: 'A game of Belote Royale: four players, their mascots, and the cards of a trick' }
    : { us: 'Nous', them: 'Eux', trump: 'Atout', pause: 'Mettre l’animation en pause', play: 'Lancer l’animation', label: 'Une partie de Belote Royale : quatre joueurs, leurs mascottes et les cartes d’un pli' };

  const themes = [
    { name: en ? 'Classic' : 'Classique', felt: '#0f7a54', deep: '#04412e', line: '#f3c866', back: '#0b7a53' },
    { name: en ? 'Neon arcade' : 'Néon arcade', felt: '#3a1f86', deep: '#150a3a', line: '#46d6f5', back: '#c02a9c' },
    { name: en ? 'Japan' : 'Japon', felt: '#2b4f94', deep: '#13264f', line: '#f2b8c6', back: '#c23b52' },
    { name: 'Pirates', felt: '#8a5a33', deep: '#472a14', line: '#eccb93', back: '#1d5f6b' },
  ];

  // Dans l'ordre du jeu : la droite, le partenaire en face, la gauche, vous.
  const seats = {
    you: { x: 50, y: 88, tx: 51, ty: 57, r: 4 },
    lea: { x: 93, y: 50, tx: 57, ty: 49, r: 14 },
    zoe: { x: 50, y: 6, tx: 49, ty: 40, r: -5 },
    karim: { x: 7, y: 50, tx: 43, ty: 48, r: -13 },
  };
  const tricks = [
    { plays: [['lea', '7', '♥'], ['zoe', '10', '♥'], ['karim', 'A', '♥'], ['you', '9', '♠']], points: 35 },
    { plays: [['you', 'A', '♣'], ['lea', '8', '♣'], ['zoe', '10', '♣'], ['karim', '7', '♣']], points: 21 },
  ];
  const hand = [['9', '♠'], ['7', '♠'], ['A', '♣'], ['10', '♦'], ['8', '♦']];
  const img = (name) => `/images/apps/belote-royale/scene/${name}.webp`;
  const isRed = (suit) => suit === '♥' || suit === '♦';
  const face = ([rank, suit]) => `<b>${rank}</b><small>${suit}&#xFE0E;</small><em>${suit}&#xFE0E;</em>`;
  const icons = {
    pause: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>',
    play: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 2l13 8-13 8z"/></svg>',
  };

  class RoyaleTable extends HTMLElement {
    connectedCallback() {
      const seat = (id, label, style) => `<div class="seat" data-seat="${id}" style="${style}"><img src="${img(id === 'you' ? 'camille' : id)}" alt="" width="72" height="72"><span>${label}</span></div>`;
      const fan = (style) => `<div class="fan" style="${style}">${[-24, -12, 0, 12, 24].map((r) => `<i style="transform:rotate(${r}deg)"></i>`).join('')}</div>`;
      const mascot = (name, id, style) => `<img class="mascot" data-mascot="${id}" src="${img(name)}" alt="" style="${style}">`;
      this.innerHTML = `
        <div class="royale">
          <div class="felt" role="img" aria-label="${t.label}"></div>
          <div class="frame"></div>
          <div class="name" aria-hidden="true">BELOTE<br>ROYALE</div>
          <div class="theme" aria-hidden="true"></div>
          ${fan('left:54%;top:-8%;rotate:180deg')}${fan('left:-7%;top:28%;rotate:90deg')}${fan('right:-7%;top:28%;rotate:-90deg')}
          ${seat('zoe', 'Zoé', 'left:45.5%;top:2%')}${seat('karim', 'Karim', 'left:1.5%;top:43%')}${seat('lea', 'Léa', 'right:1.5%;top:43%')}${seat('you', 'Camille', 'left:12%;bottom:4%')}
          ${mascot('coq', 'zoe', 'left:35.5%;top:3%')}${mascot('renard', 'karim', 'left:12%;top:42%')}${mascot('grenouille', 'lea', 'right:12.5%;top:42%')}${mascot('chat', 'you', 'left:22%;bottom:5%')}
          <div class="trump" aria-hidden="true">${t.trump} <b>♠&#xFE0E;</b></div>
          <div class="score" aria-hidden="true"><span>${t.us}</span><span>${t.them}</span><strong data-us>0</strong><strong>0</strong></div>
          <div class="shout" aria-hidden="true"></div>
          <button type="button"></button>
        </div>`;
      this.table = this.firstElementChild;
      this.button = this.querySelector('button');
      this.setTheme(0);
      this.deal();
      this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.isPaused = this.still;
      this.button.addEventListener('click', () => {
        this.isPaused = !this.isPaused;
        this.showButton();
      });
      this.showButton();
      new IntersectionObserver(([entry]) => { this.isVisible = entry.isIntersecting; }, { threshold: 0.25 }).observe(this);
      // Une table déjà en jeu tant que rien ne bouge.
      tricks[0].plays.slice(0, 3).forEach((play) => this.lay(play, false));
      this.run();
    }

    showButton() {
      this.button.innerHTML = this.isPaused ? icons.play : icons.pause;
      this.button.setAttribute('aria-label', this.isPaused ? t.play : t.pause);
    }

    async wait(ms) {
      await new Promise((done) => setTimeout(done, ms));
      while (this.isPaused || !this.isVisible || document.hidden) await new Promise((done) => setTimeout(done, 200));
    }

    setTheme(index) {
      const { name, felt, deep, line, back } = themes[index % themes.length];
      const old = this.querySelector('.felt');
      const next = old.cloneNode();
      // Un dégradé ne se fond pas tout seul : deux tapis se superposent.
      old.style.background = getComputedStyle(old).background;
      Object.entries({ felt, deep, line, back }).forEach(([key, value]) => this.table.style.setProperty(`--${key}`, value));
      next.style.background = `radial-gradient(75% 90% at 50% 45%, ${felt}, ${deep})`;
      old.before(next);
      requestAnimationFrame(() => { old.style.opacity = 0; });
      setTimeout(() => old.remove(), 1000);
      this.querySelector('.theme').textContent = name;
    }

    deal() {
      this.querySelectorAll('.card').forEach((card) => card.remove());
      hand.forEach((card, i) => {
        const node = this.card(card);
        node.dataset.hand = card.join('');
        node.style.left = `${37 + i * 6.5}%`;
        node.style.top = `${93 + Math.abs(i - 2) * 1.2}%`;
        node.style.rotate = `${(i - 2) * 5}deg`;
      });
    }

    card(card) {
      const node = document.createElement('div');
      node.className = `card${isRed(card[1]) ? ' red' : ''}`;
      node.setAttribute('aria-hidden', 'true');
      node.innerHTML = face(card);
      this.querySelector('.shout').before(node);
      return node;
    }

    lay([id, ...card], isAnimated) {
      const seat = seats[id];
      const held = id === 'you' && this.querySelector(`[data-hand="${card.join('')}"]`);
      const from = held ? { left: held.style.left, top: held.style.top, rotate: held.style.rotate } : { left: `${seat.x}%`, top: `${seat.y}%`, rotate: `${seat.r * 6}deg` };
      if (held) held.remove();
      const node = this.card(card);
      node.dataset.trick = '';
      const to = { left: `${seat.tx}%`, top: `${seat.ty}%`, rotate: `${seat.r}deg` };
      Object.assign(node.style, to);
      if (isAnimated) node.animate([{ ...from, scale: held ? 1 : 0.6 }, { ...to, scale: 1.12, offset: 0.75 }, { ...to, scale: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.8,.3,1)' });
    }

    hop(id, isHappy) {
      const frames = isHappy
        ? [{ transform: 'none' }, { transform: 'translateY(-28%) scale(1.05,.97) rotate(-6deg)' }, { transform: 'scale(1.1,.88)' }, { transform: 'translateY(-16%) rotate(6deg)' }, { transform: 'none' }]
        : [{ transform: 'none' }, { transform: 'scale(1.08,.86)' }, { transform: 'scale(1.08,.86) rotate(4deg)' }, { transform: 'none' }];
      this.querySelector(`[data-mascot="${id}"]`).animate(frames, { duration: isHappy ? 850 : 1100, easing: 'ease-in-out' });
    }

    async count(from, to) {
      const node = this.querySelector('[data-us]');
      for (let value = from; value <= to; value++) {
        node.textContent = value;
        await this.wait(14);
      }
    }

    async run() {
      let theme = 0;
      await this.wait(1400);
      for (;;) {
        this.deal();
        let score = 0;
        this.querySelector('[data-us]').textContent = '0';
        for (const trick of tricks) {
          for (const play of trick.plays) {
            this.querySelectorAll('.seat').forEach((node) => node.classList.toggle('turn', node.dataset.seat === play[0]));
            await this.wait(520);
            this.lay(play, true);
            await this.wait(430);
          }
          this.querySelectorAll('.seat').forEach((node) => node.classList.remove('turn'));
          const shout = this.querySelector('.shout');
          shout.textContent = `+${trick.points}`;
          shout.animate([{ opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.15, offset: 0.18 }, { opacity: 1, scale: 1, offset: 0.75 }, { opacity: 0, scale: 1.05 }], { duration: 1500, easing: 'ease-out' });
          this.hop('you', true);
          this.hop('zoe', true);
          this.hop('karim', false);
          this.hop('lea', false);
          this.count(score, score + trick.points);
          score += trick.points;
          await this.wait(1500);
          this.querySelectorAll('[data-trick]').forEach((node) => {
            node.animate([{}, { left: '50%', top: '110%', rotate: '0deg', scale: 0.6 }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).finished.then(() => node.remove());
          });
          await this.wait(600);
          this.setTheme(++theme);
          await this.wait(900);
        }
      }
    }
  }
  customElements.define('royale-table', RoyaleTable);
})();
