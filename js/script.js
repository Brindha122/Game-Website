/* NEXUS GAMES — Main Script */

const GAMES = [
  { id:'snake', title:'Neon Snake', category:'action', categoryLabel:'Action', emoji:'🐍', rating:4.8, plays:'2.4M', badge:'hot', description:'Control a glowing neon snake through a futuristic grid. Eat the glowing orbs to grow longer — but don\'t crash into the walls or yourself! How long can your snake get?', howToPlay:'Use arrow keys or WASD to steer the snake. Collect the glowing dots to score points and grow longer. The longer you get, the harder it becomes!', controls:[{key:'↑ / W',desc:'Move Up'},{key:'↓ / S',desc:'Move Down'},{key:'← / A',desc:'Move Left'},{key:'→ / D',desc:'Move Right'},{key:'Space',desc:'Pause Game'},{key:'R',desc:'Restart'}], src:'games/snake/index.html', color:'#00ff88' },
  { id:'tictactoe', title:'Cyber XO', category:'xo', categoryLabel:'XO', emoji:'⚔️', rating:4.5, plays:'1.8M', badge:'top', description:'Classic Tic-Tac-Toe reimagined with a cyberpunk aesthetic. Play against AI or challenge a friend in this battle of wits on a neon grid. Three in a row wins!', howToPlay:'Click on any empty cell to place your mark (X or O). The first player to get three marks in a row — horizontally, vertically, or diagonally — wins the match.', controls:[{key:'Click',desc:'Place your mark'},{key:'R',desc:'Restart round'},{key:'1',desc:'vs Human mode'},{key:'2',desc:'vs AI mode'}], src:'games/tictactoe/index.html', color:'#ff006e' },
  { id:'memory', title:'Memory Matrix', category:'puzzle', categoryLabel:'Puzzle', emoji:'🧠', rating:4.7, plays:'980K', badge:'new', description:'Flip cards and find matching pairs in this sleek memory challenge. Test your recall as the grid grows larger with each level. How sharp is your memory matrix?', howToPlay:'Click on cards to flip them over. Try to find matching pairs by remembering the positions of previously flipped cards. Match all pairs before time runs out!', controls:[{key:'Click',desc:'Flip a card'},{key:'R',desc:'New game'},{key:'+/-',desc:'Difficulty'}], src:'games/memory/index.html', color:'#7c3aed' },
  { id:'asteroid', title:'Asteroid Blaster', category:'action', categoryLabel:'Action', emoji:'🚀', rating:4.6, plays:'3.1M', badge:'hot', description:'Pilot your starship through deadly asteroid fields in this action-packed space shooter. Blast rocks, collect power-ups, and survive as long as you can in deep space.', howToPlay:'Move your ship to dodge asteroids and shoot them before they hit you. Larger asteroids split into smaller ones. Collect power-ups to upgrade your weapons.', controls:[{key:'↑ / W',desc:'Thrust'},{key:'← →',desc:'Rotate ship'},{key:'Space',desc:'Fire laser'},{key:'S / ↓',desc:'Shield'}], src:'games/snake/index.html', color:'#ffd60a' },
  { id:'racer', title:'Turbo Dash', category:'racing', categoryLabel:'Racing', emoji:'🏎️', rating:4.9, plays:'4.2M', badge:'top', description:'High-speed pixel racing through neon-lit tracks. Overtake rival cars, dodge obstacles, and use turbo boosts to claim first place in this adrenaline-fueled racer.', howToPlay:'Use arrow keys to steer, brake, and accelerate. Collect turbo orbs on the track to boost your speed. Avoid crashing into other cars or track barriers.', controls:[{key:'↑ / W',desc:'Accelerate'},{key:'↓ / S',desc:'Brake / Reverse'},{key:'← / →',desc:'Steer'},{key:'Space',desc:'Turbo Boost'}], src:'games/snake/index.html', color:'#ffd60a' },
  { id:'dungeon', title:'Dark Dungeon', category:'adventure', categoryLabel:'Adventure', emoji:'⚔️', rating:4.4, plays:'1.2M', badge:null, description:'Explore procedurally generated dungeons, battle monsters, and collect legendary loot. Level up your hero and descend deeper into the abyss in this roguelike adventure.', howToPlay:'Navigate using arrow keys. Attack enemies by walking into them. Open chests for loot. Use items from your inventory. Each dungeon floor is randomly generated.', controls:[{key:'Arrow Keys',desc:'Move / Attack'},{key:'I',desc:'Open inventory'},{key:'E',desc:'Interact'},{key:'M',desc:'View map'}], src:'games/snake/index.html', color:'#00ff88' },
  { id:'tetrix', title:'Tetrix Neon', category:'puzzle', categoryLabel:'Puzzle', emoji:'🟦', rating:4.8, plays:'5.6M', badge:'top', description:'The legendary block stacking game with a cyberpunk neon twist. Clear lines, rack up combos, and chase the high score in this timeless puzzle classic.', howToPlay:'Rotate and drop falling blocks to create complete horizontal lines. Completed lines are cleared. The game ends when blocks reach the top. Chain clears for bonus points.', controls:[{key:'← / →',desc:'Move block'},{key:'↑ / Z',desc:'Rotate block'},{key:'↓',desc:'Soft drop'},{key:'Space',desc:'Hard drop'}], src:'games/memory/index.html', color:'#7c3aed' },
  { id:'speedtype', title:'TypeStorm', category:'computer', categoryLabel:'Computer', emoji:'⌨️', rating:4.6, plays:'890K', badge:'new', description:'Race against time to type words as they appear. Boost your typing speed, improve accuracy, and compete for the top spot on the global leaderboard.', howToPlay:'Type the displayed words as fast and accurately as possible. Correct typing makes words disappear. Mistakes flash red — backspace to correct. Score is based on WPM and accuracy.', controls:[{key:'Keyboard',desc:'Type letters'},{key:'Backspace',desc:'Delete mistake'},{key:'Enter',desc:'Skip word'},{key:'Esc',desc:'Pause'}], src:'games/tictactoe/index.html', color:'#00f5ff' },
  { id:'pixel-run', title:'Pixel Runner', category:'action', categoryLabel:'Action', emoji:'🏃', rating:4.3, plays:'2.7M', badge:null, description:'Sprint through procedurally generated pixel worlds, jumping over obstacles and collecting power crystals. A fast-paced endless runner with retro vibes.', howToPlay:'Your character runs automatically. Press Space or tap to jump over obstacles. Double-jump to reach higher platforms. Collect crystals for bonus score multipliers.', controls:[{key:'Space / ↑',desc:'Jump'},{key:'Double press',desc:'Double jump'},{key:'S / ↓',desc:'Slide / Duck'}], src:'games/snake/index.html', color:'#ff006e' },
  { id:'hex-chess', title:'Hex Chess', category:'computer', categoryLabel:'Computer', emoji:'♟️', rating:4.7, plays:'430K', badge:null, description:'Chess reinvented on a hexagonal board. Strategic depth meets a whole new dimension of moves. Outsmart your AI opponent in this mind-bending variant.', howToPlay:'Click a piece to select it, then click a highlighted hex to move. Capture the opponent\'s king to win. Hexagonal rules add unique movement possibilities.', controls:[{key:'Click',desc:'Select / Move'},{key:'H',desc:'Show hints'},{key:'U',desc:'Undo move'}], src:'games/tictactoe/index.html', color:'#00f5ff' },
  { id:'drift-king', title:'Drift King', category:'racing', categoryLabel:'Racing', emoji:'🏁', rating:4.5, plays:'1.9M', badge:null, description:'Master the art of drifting in this stylish top-down racer. Chain long drifts for massive multipliers and show off your skills on iconic circuit tracks.', howToPlay:'Hold the drift button while turning to initiate a drift. The longer and more accurate your drift angle, the higher your score multiplier. Thread tight corners for bonus points.', controls:[{key:'W / ↑',desc:'Accelerate'},{key:'A D / ←→',desc:'Steer'},{key:'Space',desc:'Handbrake / Drift'},{key:'S / ↓',desc:'Brake'}], src:'games/snake/index.html', color:'#ffd60a' },
  { id:'cave-quest', title:'Cave Quest', category:'adventure', categoryLabel:'Adventure', emoji:'🔦', rating:4.2, plays:'670K', badge:'new', description:'Navigate pitch-dark caves with a flickering torch as your only light. Discover hidden passages, solve ancient puzzles, and avoid the creatures lurking in the shadows.', howToPlay:'Explore the cave with arrow keys. Your torch has limited fuel — find refills to keep it burning. Solve environmental puzzles to unlock new passages. Map auto-fills as you explore.', controls:[{key:'Arrow Keys',desc:'Move'},{key:'F',desc:'Toggle torch'},{key:'E',desc:'Examine / Use'},{key:'M',desc:'View map'}], src:'games/memory/index.html', color:'#00ff88' },
];

const CATEGORIES = [
  { id:'puzzle',    label:'Puzzle',         icon:'🧩', color:'cat-puzzle',    bg:'linear-gradient(135deg,#1a0d30,#2d1f5e)' },
  { id:'xo',       label:'XO',             icon:'⚔️', color:'cat-xo',       bg:'linear-gradient(135deg,#300d1a,#5e1f2d)' },
  { id:'racing',   label:'Racing',         icon:'🏎️', color:'cat-racing',   bg:'linear-gradient(135deg,#302a0d,#5e541f)' },
  { id:'action',   label:'Action',         icon:'🎮', color:'cat-action',   bg:'linear-gradient(135deg,#30180d,#5e321f)' },
  { id:'computer', label:'Computer Games', icon:'💻', color:'cat-computer', bg:'linear-gradient(135deg,#0d2030,#1f3d5e)' },
  { id:'adventure',label:'Adventure',      icon:'🗺️', color:'cat-adventure',bg:'linear-gradient(135deg,#0d300d,#1f5e1f)' },
];

const qs  = (sel,ctx=document)=>ctx.querySelector(sel);
const qsa = (sel,ctx=document)=>[...ctx.querySelectorAll(sel)];
const url = new URLSearchParams(window.location.search);
const getGame = id => GAMES.find(g=>g.id===id);
const getCategory = id => CATEGORIES.find(c=>c.id===id);
const gamesByCategory = catId => GAMES.filter(g=>g.category===catId);

function navigateTo(page, params={}) {
  const q = new URLSearchParams(params).toString();
  window.location.href = `${page}${q?'?'+q:''}`;
}

function badgeHTML(badge) {
  if(!badge) return '';
  return `<span class="game-card-badge badge-${badge}">${badge.toUpperCase()}</span>`;
}

function buildGameCard(game, size='normal') {
  const card = document.createElement('div');
  card.className = size==='wide' ? 'trending-card' : 'game-card';
  card.dataset.id = game.id;
  if(size==='wide') {
    card.innerHTML = `
      <div class="trending-card-thumb">
        <span style="position:absolute;font-size:3.5rem;z-index:1">${game.emoji}</span>
        <div class="trending-card-overlay"><div class="play-icon">▶</div></div>
      </div>
      <div class="trending-card-body">
        <div class="trending-card-title">${game.title}</div>
        <div class="trending-card-footer">
          <span class="trending-cat-badge">${game.categoryLabel}</span>
          <span class="trending-rating">★ ${game.rating}</span>
        </div>
      </div>`;
  } else {
    card.innerHTML = `
      <div class="game-card-thumb">
        <span style="position:absolute;font-size:2.5rem;z-index:1">${game.emoji}</span>
        ${badgeHTML(game.badge)}
        <div class="game-card-overlay"><div class="play-icon">▶</div></div>
      </div>
      <div class="game-card-info">
        <div class="game-card-title">${game.title}</div>
        <div class="game-card-meta">
          <span class="game-card-rating">★ ${game.rating}</span>
          <span class="game-card-cat">${game.categoryLabel}</span>
        </div>
      </div>`;
  }
  card.addEventListener('click',()=>navigateTo('game-detail.html',{id:game.id}));
  return card;
}

function initNavbar() {
  const hamburger = qs('.nav-hamburger');
  const mobileNav = qs('.mobile-nav');
  if(hamburger && mobileNav) hamburger.addEventListener('click',()=>mobileNav.classList.toggle('open'));

  const searchInput = qs('.nav-search input');
  const searchOverlay = qs('.search-results-overlay');
  if(searchInput && searchOverlay) {
    searchInput.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      if(!q){searchOverlay.classList.remove('open');return;}
      const matches = GAMES.filter(g=>g.title.toLowerCase().includes(q)||g.categoryLabel.toLowerCase().includes(q)).slice(0,8);
      if(!matches.length){searchOverlay.classList.remove('open');return;}
      searchOverlay.innerHTML = matches.map(g=>`
        <div class="search-result-item" data-id="${g.id}">
          <div class="search-result-icon">${g.emoji}</div>
          <div>
            <div class="search-result-name">${g.title}</div>
            <div class="search-result-cat">${g.categoryLabel}</div>
          </div>
        </div>`).join('');
      searchOverlay.classList.add('open');
    });
    searchOverlay.addEventListener('click',e=>{
      const item=e.target.closest('.search-result-item');
      if(item) navigateTo('game-detail.html',{id:item.dataset.id});
    });
    document.addEventListener('click',e=>{
      if(!searchInput.contains(e.target)&&!searchOverlay.contains(e.target)) searchOverlay.classList.remove('open');
    });
  }
}

function initScrollReveal() {
  const els = qsa('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});
  },{threshold:0.1});
  els.forEach(el=>io.observe(el));
}

function initSliders() {
  qsa('.slider-wrapper').forEach(wrapper=>{
    const track=qs('.slider-track',wrapper);
    const L=qs('.slider-arrow-left',wrapper);
    const R=qs('.slider-arrow-right',wrapper);
    if(!track) return;
    const scroll=dir=>track.scrollBy({left:dir*440,behavior:'smooth'});
    L&&L.addEventListener('click',()=>scroll(-1));
    R&&R.addEventListener('click',()=>scroll(1));
  });
}

function initHomePage() {
  if(!qs('#home-page')) return;

  const heroGames = GAMES.filter(g=>g.badge==='hot'||g.badge==='top').slice(0,4);
  let heroIdx=0;
  const heroBg=qs('.hero-bg'), heroTitle=qs('.hero-title'), heroDesc=qs('.hero-desc');
  const heroPlayBtn=qs('#hero-play-btn'), heroCat=qs('#hero-cat');
  const heroPlaysEl=qs('#hero-plays'), heroRatingEl=qs('#hero-rating');
  const heroDots=qs('.hero-dots');
  const bgColors=['radial-gradient(ellipse at center, #00ff8844 0%, #030508 70%)','radial-gradient(ellipse at center, #ff006e44 0%, #030508 70%)','radial-gradient(ellipse at center, #ffd60a44 0%, #030508 70%)','radial-gradient(ellipse at center, #7c3aed44 0%, #030508 70%)'];

  function renderHero(idx) {
    const g=heroGames[idx];if(!g)return;
    heroBg.style.background=bgColors[idx%bgColors.length];
    heroTitle.innerHTML=g.title.split(' ').map((w,i)=>i===g.title.split(' ').length-1?`<span>${w}</span>`:w).join(' ');
    heroDesc.textContent=g.description;
    if(heroPlaysEl) heroPlaysEl.textContent=g.plays;
    if(heroRatingEl) heroRatingEl.textContent=g.rating;
    if(heroCat) heroCat.textContent=g.categoryLabel;
    if(heroPlayBtn) heroPlayBtn.dataset.id=g.id;
    qsa('.hero-dot',heroDots||document).forEach((d,i)=>d.classList.toggle('active',i===idx));
  }

  if(heroDots) {
    heroDots.innerHTML=heroGames.map((_,i)=>`<div class="hero-dot${i===0?' active':''}"></div>`).join('');
    qsa('.hero-dot',heroDots).forEach((d,i)=>d.addEventListener('click',()=>{heroIdx=i;renderHero(i);}));
  }
  renderHero(0);
  setInterval(()=>{heroIdx=(heroIdx+1)%heroGames.length;renderHero(heroIdx);},5000);
  if(heroPlayBtn) heroPlayBtn.addEventListener('click',()=>navigateTo('game-detail.html',{id:heroPlayBtn.dataset.id||heroGames[0].id}));

  const popularTrack=qs('#popular-track');
  if(popularTrack) {
    const popular=[...GAMES].sort(()=>Math.random()-0.5).slice(0,10);
    popular.forEach(g=>popularTrack.appendChild(buildGameCard(g)));
  }

  const catGrid=qs('#categories-grid');
  if(catGrid) {
    CATEGORIES.forEach(cat=>{
      const card=document.createElement('div');
      card.className=`category-card ${cat.color}`;
      const count=gamesByCategory(cat.id).length;
      card.innerHTML=`<div class="category-card-bg" style="background:${cat.bg}"></div><div class="category-card-gradient"></div><div class="category-card-content"><span class="category-icon">${cat.icon}</span><span class="category-name">${cat.label}</span><span class="category-count">${count} Games</span></div>`;
      card.addEventListener('click',()=>navigateTo('category.html',{cat:cat.id}));
      catGrid.appendChild(card);
    });
  }

  const trendGrid=qs('#trending-grid');
  if(trendGrid) {
    [...GAMES].sort((a,b)=>b.rating-a.rating).slice(0,12).forEach(g=>trendGrid.appendChild(buildGameCard(g,'wide')));
  }

  initSliders();
  initScrollReveal();
}

function initCategoryPage() {
  if(!qs('#category-page')) return;
  const catId=url.get('cat')||'action';
  const cat=getCategory(catId);
  const games=gamesByCategory(catId);
  if(!cat){window.location.href='index.html';return;}

  document.title=`${cat.label} Games — NEXUS`;
  const banner=qs('.cat-banner');
  if(banner) banner.style.background=cat.bg;
  const iconEl=qs('.cat-banner-icon'); if(iconEl) iconEl.textContent=cat.icon;
  const titleEl=qs('.cat-banner-title-text'); if(titleEl) titleEl.textContent=cat.label;
  const countEl=qs('.cat-banner-count'); if(countEl) countEl.textContent=`${games.length} Games Available`;

  const grid=qs('#cat-games-grid');
  if(grid) {
    if(!games.length) {
      grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);font-family:var(--font-ui);padding:60px 0;font-size:1.1rem;">No games in this category yet. Check back soon!</div>`;
    } else {
      games.forEach(g=>grid.appendChild(buildGameCard(g,'wide')));
    }
  }

  const catChips=qs('#cat-chips');
  if(catChips) {
    CATEGORIES.forEach(c=>{
      const chip=document.createElement('a');
      chip.href=`category.html?cat=${c.id}`;
      chip.textContent=`${c.icon} ${c.label}`;
      const active=c.id===catId;
      chip.style.cssText=`display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:50px;font-family:var(--font-ui);font-weight:600;font-size:0.9rem;border:1px solid;transition:0.3s;background:${active?'rgba(0,245,255,0.15)':'rgba(255,255,255,0.04)'};border-color:${active?'rgba(0,245,255,0.5)':'rgba(100,140,200,0.12)'};color:${active?'var(--accent-cyan)':'var(--text-secondary)'};`;
      catChips.appendChild(chip);
    });
  }
  initScrollReveal();
}

function initGameDetailPage() {
  if(!qs('#game-detail-page')) return;
  const id=url.get('id');
  const game=getGame(id);
  if(!game){window.location.href='index.html';return;}

  document.title=`${game.title} — NEXUS`;
  const heroBg=qs('.game-detail-bg');
  if(heroBg) heroBg.style.background=`radial-gradient(ellipse at 60% 40%, ${game.color}33 0%, var(--bg-void) 70%)`;

  const titleEl=qs('.game-detail-title'); if(titleEl) titleEl.textContent=game.title;
  const descEl=qs('.game-detail-desc'); if(descEl) descEl.textContent=game.description;
  const ratingChip=qs('.meta-chip.rating'); if(ratingChip) ratingChip.innerHTML=`<span>★</span> ${game.rating} / 5`;
  const catChip=qs('.meta-chip.category'); if(catChip) catChip.innerHTML=`<span>🎮</span> ${game.categoryLabel}`;
  const playsChip=qs('.meta-chip.plays'); if(playsChip) playsChip.innerHTML=`<span>▶</span> ${game.plays} plays`;

  const thumbEl=qs('.sidebar-thumb'); if(thumbEl) thumbEl.innerHTML=`<span style="font-size:5rem">${game.emoji}</span>`;

  const playBtn=qs('.sidebar-play-btn');
  if(playBtn) playBtn.addEventListener('click',()=>navigateTo('play.html',{id:game.id}));

  const howToEl=qs('.how-to-text'); if(howToEl) howToEl.textContent=game.howToPlay;

  const ctrlGrid=qs('.controls-grid');
  if(ctrlGrid) ctrlGrid.innerHTML=game.controls.map(c=>`<div class="control-item"><span class="control-key">${c.key}</span><span class="control-desc">${c.desc}</span></div>`).join('');

  const simGrid=qs('#similar-grid');
  if(simGrid) {
    const similar=GAMES.filter(g=>g.id!==id&&g.category===game.category).slice(0,6);
    const fallback=GAMES.filter(g=>g.id!==id).slice(0,6-similar.length);
    [...similar,...fallback].forEach(g=>simGrid.appendChild(buildGameCard(g,'wide')));
  }
  initScrollReveal();
}

function initPlayPage() {
  if(!qs('#play-page')) return;
  const id=url.get('id');
  const game=getGame(id);
  if(!game){window.location.href='index.html';return;}

  document.title=`Playing: ${game.title} — NEXUS`;
  const nameEl=qs('.play-game-name'); if(nameEl) nameEl.textContent=game.title;
  const iframe=qs('#game-iframe'); if(iframe) iframe.src=game.src;

  const fsBtn=qs('.fullscreen-btn');
  if(fsBtn) {
    fsBtn.addEventListener('click',()=>{
      const wrap=qs('.play-iframe-wrap');
      if(!document.fullscreenElement){
        (wrap.requestFullscreen||wrap.webkitRequestFullscreen).call(wrap);
        fsBtn.innerHTML='⊡ Exit Fullscreen';
      } else {
        (document.exitFullscreen||document.webkitExitFullscreen).call(document);
        fsBtn.innerHTML='⛶ Fullscreen';
      }
    });
  }
  const exitBtn=qs('.exit-btn');
  if(exitBtn) exitBtn.addEventListener('click',()=>navigateTo('game-detail.html',{id}));
}

document.addEventListener('DOMContentLoaded',()=>{
  initNavbar();
  initHomePage();
  initCategoryPage();
  initGameDetailPage();
  initPlayPage();
});
