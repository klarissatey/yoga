// What does yoga mean to me? — the 8 limbs
// Plain JS, no build step. Pages are routed by the URL hash (#/yamas etc).
// All the writing lives in content.js.

(function () {
  const C = window.CONTENT || {};
  const app = document.getElementById('app');
  let cleanup = [];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel) => app.querySelector(sel);
  const $$ = (sel) => Array.from(app.querySelectorAll(sel));
  const onLeave = (fn) => cleanup.push(fn);

  const LIMBS = [
    { n: 1, id: 'yamas', name: 'Yamas: what is a yogi', title: 'Yamas: what is a yogi?', sub: 'Kind, honest, open-handed, generous, highest self', kind: 'outer' },
    { n: 2, id: 'niyamas', name: 'Niyamas: how to be a yogi', title: 'Niyamas: how to be a yogi', sub: 'Keep it clean and four more', kind: 'outer' },
    { n: 3, id: 'poses', name: 'Poses', title: 'Poses', sub: 'Pose of the day', kind: 'outer' },
    { n: 4, id: 'breath', name: 'Breath', title: 'Breath', sub: 'Breathe with the circle', kind: 'outer' },
    { n: 5, id: 'senses', name: 'Turning your senses inward', title: 'Turning your senses inward', sub: 'Quiet the page', kind: 'inner' },
    { n: 6, id: 'focus', name: 'Focusing on one thing', title: 'Focusing on one thing', sub: 'Pick your focus word', kind: 'inner' },
    { n: 7, id: 'meditation', name: 'Meditation', title: 'Meditation', sub: 'Stillness timer', kind: 'inner' },
    { n: 8, id: 'oneness', name: 'Oneness', title: 'Oneness', sub: 'All one', kind: 'one' }
  ];

  function topbar(limb) {
    const inner = limb.kind === 'inner' ? ' · inner limb' : '';
    return `<nav class="topbar"><a href="#/">← All 8 limbs</a><span>Limb ${limb.n} of 8${inner}</span></nav>`;
  }
  function header(limb, text) {
    return `<div class="intro"><h1>${esc(limb.title)}</h1>${text != null ? `<p class="lead">${esc(text)}</p>` : ''}</div>`;
  }
  function nextLink(limb, cls = 'light') {
    const next = LIMBS[limb.n];
    return next
      ? `<a class="pill ${cls}" href="#/${next.id}">Next: ${esc(next.name)} →</a>`
      : `<a class="pill ${cls}" href="#/">Back to all 8 limbs</a>`;
  }
  function setBody(mode) { document.body.className = mode || ''; }

  // ---------- pages ----------

  function home() {
    setBody();
    const offs = [0, 36, 8, 44, 20, 0, 40, 12];
    app.innerHTML = `
      <div class="page home">
        <div class="intro">
          <p class="eyebrow">Final project</p>
          <h1>What does yoga mean to me?</h1>
          <p class="lead">${esc(C.intro)}</p>
        </div>
        <section style="display:flex;flex-direction:column;gap:20px">
          <div class="limb-head"><h2>The 8 limbs</h2><p class="tap">Tap a bubble to explore it ↓</p></div>
          <div class="bubbles">
            ${LIMBS.map((l, i) => `
              <a class="bubble drift ${l.kind}" href="#/${l.id}" style="margin-top:${offs[i]}px;animation-duration:${6 + (i % 3) * 1.5}s;animation-delay:${-i * 0.9}s">
                <span class="num">${l.n}</span>
                <span class="name">${esc(l.name)}</span>
                <span class="sub">${esc(l.sub)}</span>
              </a>`).join('')}
          </div>
        </section>
        <div class="legend">
          <span><i class="dot" style="background:var(--green)"></i>Limbs 1–4: what others can see</span>
          <span><i class="dot" style="background:var(--green-inner)"></i>Limbs 5–7: inner limbs</span>
          <span><i class="dot" style="background:var(--cream);border:2px solid var(--green)"></i>Limb 8: oneness</span>
        </div>
      </div>`;
  }

  function flipPage(limb, data) {
    setBody();
    const cards = Object.entries(data.cards || {});
    const offs = [0, 32, 6, 38, 14];
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, data.intro)}
        <section style="display:flex;flex-direction:column;gap:14px">
          <p class="hint">Tap a bubble to flip it</p>
          <div class="flips">
            ${cards.map(([name, back], i) => `
              <button class="flip drift" aria-pressed="false" data-i="${i}" style="margin-top:${offs[i % 5]}px;animation-duration:${6 + (i % 3) * 1.5}s;animation-delay:${-i * 1.1}s">
                <span class="front"><span class="num">${i + 1}</span><br><span class="name">${esc(name)}</span></span>
                <span class="back" hidden>${esc(back)}<br><br><span class="small">Tap to flip back</span></span>
              </button>`).join('')}
          </div>
        </section>
        ${nextLink(limb, 'solid')}
      </div>`;
    $$('.flip').forEach((btn) => btn.addEventListener('click', () => {
      const on = !btn.classList.contains('on');
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.querySelector('.front').hidden = on;
      btn.querySelector('.back').hidden = !on;
    }));
  }

  function poses(limb) {
    setBody();
    // Optional: add an "img" path to any pose (e.g. img: "images/mountain.png") to show an icon.
    const list = [
      { name: 'Mountain', value: 'honesty' },
      { name: 'Cobra', value: 'kindness' },
      { name: 'Upward Dog', value: 'open-handedness' },
      { name: 'Downward Dog', value: 'generosity' },
      { name: 'Warrior 2', value: 'being your highest self' },
      { name: 'Seated Meditation', value: 'contentment' },
      { name: 'Chair', value: 'hard work' },
      { name: 'Triangle', value: 'consulting your inner compass' },
      { name: 'Savasana', value: 'trusting the universe' }
    ];
    let i = Math.floor(Math.random() * list.length);
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, (C.poses || {}).intro)}
        <div class="pose-wrap">
          <div class="pose-card" aria-live="polite">
            <p class="eyebrow">Pose of the day</p>
            <div class="pose-icon" id="pose-icon"></div>
            <h2 class="pose-name" id="pose-name"></h2>
            <p>Practice it with <strong style="color:var(--green)" id="pose-value"></strong></p>
            <span class="tag">Hold for 5 slow breaths</span>
          </div>
          <div class="side">
            <button class="pill solid big" id="shuffle">Shuffle ↻</button>
            <p>Each pose comes with a yama or niyama, because the poses are done with those values.</p>
          </div>
        </div>
        ${nextLink(limb)}
      </div>`;
    const show = () => {
      const p = list[i];
      $('#pose-name').textContent = p.name;
      $('#pose-value').textContent = p.value;
      $('#pose-icon').innerHTML = p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)} pose">` : '[pose icon]';
      const card = $('.pose-card');
      card.classList.remove('grow'); void card.offsetWidth; card.classList.add('grow');
    };
    $('#shuffle').addEventListener('click', () => {
      let j = i; while (j === i) j = Math.floor(Math.random() * list.length);
      i = j; show();
    });
    show();
  }

  function breath(limb) {
    setBody();
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, (C.breath || {}).intro)}
        <div class="breath-wrap">
          <div class="circle-box"><div class="circle breathe" id="circle"></div><p class="circle-label">Breathe<br>with me</p></div>
          <div class="side">
            <p style="font-weight:600;color:var(--ink);font-size:16px">How many counts?</p>
            <div class="counts">${[3, 4, 5].map((n) => `<button class="count" data-n="${n}" aria-pressed="false">${n}</button>`).join('')}</div>
            <p>Breathe in as the circle grows and out as it shrinks. Start at 3, then work up to 5.</p>
          </div>
        </div>
        ${nextLink(limb)}
      </div>`;
    const set = (n) => {
      $('#circle').style.animationDuration = n * 2 + 's';
      $$('.count').forEach((b) => { const on = +b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    };
    $$('.count').forEach((b) => b.addEventListener('click', () => set(+b.dataset.n)));
    set(4);
  }

  function senses(limb) {
    setBody();
    const noises = ['Dog barking', 'Roommate moving around', 'Construction up the street', 'Phone buzzing', 'Am I doing this right?'];
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, (C.senses || {}).intro)}
        <div class="panel">
          <div class="noises" id="noises">${noises.map((n, i) => `<span class="noise drift" style="animation-duration:5s;animation-delay:${-i * 0.8}s">${esc(n)}</span>`).join('')}</div>
          <p class="panel-msg" id="msg" aria-live="polite">So many things pulling you outward…</p>
        </div>
        <div class="row">
          <button class="pill solid big" id="inward" aria-pressed="false">Turn inward</button>
          ${nextLink(limb)}
        </div>
      </div>`;
    let on = false;
    $('#inward').addEventListener('click', () => {
      on = !on;
      setBody(on ? 'dark' : '');
      $('#noises').classList.toggle('quiet', on);
      $('#msg').textContent = on ? 'Listening to your breath' : 'So many things pulling you outward…';
      const b = $('#inward');
      b.textContent = on ? 'Turn back outward' : 'Turn inward';
      b.setAttribute('aria-pressed', String(on));
      b.className = on ? 'pill light big' : 'pill solid big';
    });
  }

  function focus(limb) {
    setBody();
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, (C.focus || {}).intro)}
        <form class="focus-form" id="ff">
          <label>What do you want to focus on?
            <input id="word" type="text" maxlength="30" placeholder="love, strength, sunshine…" autocomplete="off">
          </label>
          <button class="pill solid" type="submit" style="min-height:56px">Focus</button>
        </form>
        <div class="focus-word drift" style="animation-duration:8s"><p id="big" aria-live="polite">breath</p></div>
        ${nextLink(limb)}
      </div>`;
    $('#ff').addEventListener('submit', (e) => {
      e.preventDefault();
      const w = $('#word').value.trim();
      if (!w) return;
      const big = $('#big');
      big.textContent = w;
      big.classList.remove('grow'); void big.offsetWidth; big.classList.add('grow');
    });
  }

  function meditation(limb) {
    setBody('dark');
    app.innerHTML = `
      <div class="page still">
        ${topbar(limb)}
        <div id="pre" class="intro" style="align-items:center;text-align:center">
          <h1>Meditation</h1>
          <p class="lead">Sit still for one minute. Breathe with the circle.</p>
        </div>
        <div class="circle-box"><div class="circle breathe" id="circle" style="animation-duration:10s"></div></div>
        <div id="run" hidden>
          <p class="timer" id="time">1:00</p>
          <p class="nudge" id="nudge" aria-live="polite">Come back to your breath</p>
        </div>
        <button class="pill light big" id="start">Start</button>
        <div id="done" hidden class="intro" style="align-items:center;text-align:center">
          <h2 style="font-size:36px">A quiet mind</h2>
          <p class="lead">${esc((C.meditation || {}).afterTimer)}</p>
          <div class="row" style="justify-content:center">
            <button class="pill outline" id="again" style="color:var(--cream)">Again</button>
            ${nextLink(limb)}
          </div>
        </div>
      </div>`;
    let tick = null, nudgeT = null, left = 60, running = false;
    const bar = $('.topbar');
    const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    const wander = () => {
      if (!running) return;
      $('#nudge').classList.add('show');
      clearTimeout(nudgeT);
      nudgeT = setTimeout(() => $('#nudge') && $('#nudge').classList.remove('show'), 2500);
    };
    const start = () => {
      clearInterval(tick);
      running = true; left = 60;
      setBody('darker');
      bar.style.opacity = '.15';
      $('#pre').hidden = true; $('#start').hidden = true; $('#done').hidden = true; $('#run').hidden = false;
      $('#circle').classList.add('breathe');
      $('#time').textContent = fmt(left);
      tick = setInterval(() => {
        left -= 1;
        $('#time').textContent = fmt(left);
        if (left <= 0) {
          clearInterval(tick); running = false;
          setBody('dark'); bar.style.opacity = '1';
          $('#run').hidden = true; $('#done').hidden = false;
          $('#circle').classList.remove('breathe');
        }
      }, 1000);
    };
    $('#start').addEventListener('click', start);
    $('#again').addEventListener('click', start);
    ['mousemove', 'wheel', 'touchmove', 'keydown'].forEach((ev) => window.addEventListener(ev, wander, { passive: true }));
    onLeave(() => {
      clearInterval(tick); clearTimeout(nudgeT);
      ['mousemove', 'wheel', 'touchmove', 'keydown'].forEach((ev) => window.removeEventListener(ev, wander));
    });
  }

  function oneness(limb) {
    setBody();
    const parts = ['Yamas', 'Niyamas', 'Poses', 'Breath', 'Turning your senses inward', 'Focusing on one thing', 'Meditation'];
    const spots = [[12, 28], [30, 72], [48, 24], [66, 70], [86, 30], [14, 76], [84, 76]];
    app.innerHTML = `
      <div class="page">
        ${topbar(limb)}
        ${header(limb, (C.oneness || {}).intro)}
        <div class="field" id="field">
          <div class="big">All one</div>
          ${parts.map((p, i) => `<div class="mini" style="left:${spots[i][0]}%;top:${spots[i][1]}%;background:${i < 4 ? 'var(--green)' : 'var(--green-inner)'}">${esc(p)}</div>`).join('')}
        </div>
        <div class="row">
          <button class="pill solid big" id="merge" aria-pressed="false">Bring it all together</button>
          <a class="pill light" href="#/">Back to all 8 limbs</a>
        </div>
      </div>`;
    $('#merge').addEventListener('click', () => {
      const on = $('#field').classList.toggle('together');
      $('#merge').textContent = on ? 'Spread them out' : 'Bring it all together';
      $('#merge').setAttribute('aria-pressed', String(on));
    });
  }

  // ---------- router ----------

  const routes = {
    '': home,
    yamas: (l) => flipPage(l, C.yamas || {}),
    niyamas: (l) => flipPage(l, C.niyamas || {}),
    poses, breath, senses, focus, meditation, oneness
  };

  function render() {
    cleanup.forEach((fn) => fn()); cleanup = [];
    const id = location.hash.replace(/^#\/?/, '');
    const limb = LIMBS.find((l) => l.id === id);
    (routes[id] && (limb || id === '') ? routes[id] : home)(limb);
    window.scrollTo(0, 0);
    document.title = limb ? `${limb.name} · What does yoga mean to me?` : 'What does yoga mean to me?';
    const h = app.querySelector('h1'); if (h && id) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  window.addEventListener('hashchange', render);
  render();
})();
