/* CÔMICO 5.2 — interface (do zero) */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  const BRL = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const NUM = v => Math.round(v).toLocaleString('pt-BR');
  const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const SAVE_KEY = 'comico52-save';
  let st = null, page = 'dashboard', playing = false, speed = 1, timer = null, candidatesCache = null;

  const PAGES = [
    ['dashboard','🏠 Painel'],['comics','📖 Revistas'],['characters','📜 Personagens'],
    ['team','📌 Equipe'],['marketing','📣 Marketing'],['company','🏢 Editora'],['ranking','🏆 Ranking'],
  ];
  const charOf = s => st.characters.find(c => c.id === s.charId) || { name: s.character };
  const cover = (s, issue) => Covers.coverSVG(s, charOf(s), st.companyName, issue);
  const activeSeries = () => st.series.filter(s => s.status === 'active');

  function save(silent) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); if (!silent) toast('💾 Jogo salvo.'); }
    catch (e) { toast('Não consegui salvar neste navegador.'); }
  }
  function load() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) { const parsed = JSON.parse(raw); if (parsed && parsed.version === '5.2') return parsed; } } catch (e) {}
    return null;
  }
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
  }
  function modal(title, bodyHtml, actions) {
    $('#modalTitle').innerHTML = title;
    $('#modalBody').innerHTML = bodyHtml;
    const box = $('#modalActions'); box.innerHTML = '';
    (actions && actions.length ? actions : [{ label: 'Fechar' }]).forEach(a => {
      const b = document.createElement('button');
      b.className = 'btn ' + (a.cls || ''); b.innerHTML = a.label;
      b.onclick = () => { SFX.click(); if (a.fn) a.fn(); if (!a.keep) closeModal(); };
      box.appendChild(b);
    });
    $('#modalBg').classList.remove('hidden');
  }
  function closeModal() { $('#modalBg').classList.add('hidden'); }
  $('#modalBg').addEventListener('click', e => { if (e.target.id === 'modalBg') closeModal(); });

  /* ---------- início: escolha seu herói ---------- */
  function randomHero(genre) {
    const first = DATA.heroFirst[genre][Math.floor(Math.random() * DATA.heroFirst[genre].length)];
    const last = DATA.heroLast[Math.floor(Math.random() * DATA.heroLast.length)];
    return { name: `${first} ${last}`, genre,
      archetype: {super:'Super-Herói',fantasy:'Fantasia Medieval',scifi:'Ficção Científica',noir:'Detetive Noir',indie:'Aventureiro'}[genre],
      power: DATA.powers[Math.floor(Math.random() * DATA.powers.length)] };
  }
  function startScreen() {
    st = Core.newGame('Cômico Edições');
    const genres = ['super','fantasy','scifi','noir','indie'].sort(() => Math.random() - .5).slice(0, 3);
    const heroes = genres.map(randomHero);
    renderChrome();
    $('#pageTitle').textContent = 'Funde sua editora';
    $('#pageContent').innerHTML = `
      <div class="card">
        <div class="cardTitle">Você, uma prancheta e R$ 10.000.</div>
        <div class="cardText">Escolha o herói da sua primeira revista. A capa já nasce pronta — depois é publicar, vender,
        contratar gente boa, cancelar o que flopar e virar a <b>maior editora de quadrinhos do país</b>:
        Prestígio 60, 40.000 fãs e o 1º lugar do ranking. Caixa negativo por 3 meses fecha as portas.</div>
        <label>Nome da editora</label>
        <input type="text" id="companyName" value="Cômico Edições" maxlength="34">
        <div class="hero-choices">
          ${heroes.map((h, i) => `
            <button class="hero-choice" data-hero="${i}">
              <img alt="Capa de ${esc(h.name)}" src="${Covers.coverSVG({baseTitle: h.name + ': Origem', genreId: h.genre, currentIssue: 0}, h, 'Cômico Edições')}">
              <b>${esc(h.name)}</b><small>${esc(h.archetype)} · ${esc(h.power)}</small>
            </button>`).join('')}
        </div>
        <div class="row" style="margin-top:14px">
          <button class="btn" id="btnCustomHero">✏️ Criar meu próprio herói</button>
          <button class="btn" id="btnReroll">🎲 Outros heróis</button>
        </div>
      </div>`;
    document.querySelectorAll('[data-hero]').forEach(btn => btn.onclick = () => {
      const h = heroes[+btn.dataset.hero];
      beginGame(h);
    });
    $('#btnReroll').onclick = () => { SFX.page(); startScreen(); };
    $('#btnCustomHero').onclick = () => characterModal(true);
  }
  function beginGame(hero) {
    const nameInput = $('#companyName');
    st.companyName = (nameInput && nameInput.value.trim()) || 'Cômico Edições';
    const c = Core.createCharacter(st, hero.name, hero.archetype, hero.power, hero.genre);
    if (!c.ok) { toast(c.msg); return; }
    const s = Core.launchSeries(st, hero.name + ': Origem', c.char.id, hero.genre, 'revista', 'monthly');
    st.started = true;
    SFX.create();
    Core.log(st, `🏢 A ${st.companyName} abriu as portas! "${s.series.baseTitle}" sai em 2 dias.`);
    afterAction();
    modal('Sua editora nasceu! 🎉', `
      <div class="row" style="align-items:flex-start">
        <img class="result-cover" src="${cover(s.series)}" alt="Capa">
        <div style="flex:1;min-width:200px">
          <p><b>${esc(s.series.baseTitle)}</b> está em produção e fica pronta em <b>2 dias</b>.</p>
          <p style="margin-top:8px">Aperte <b>▶</b> no topo pra o tempo andar, ou avance a semana.
          Quando a edição ficar pronta, o botão de publicar acende na aba <b>Revistas</b>.</p>
          <p style="margin-top:8px">Meta: <b>Prestígio 60 + 40.000 fãs + 1º no ranking</b>.</p>
        </div>
      </div>`, [{ label: 'Bora publicar! ▶', cls: 'primary', fn: () => setPlaying(true) }]);
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    $('#date').textContent = `Dia ${st.day} · ${MONTHS[st.month - 1]} · ${st.year}`;
    const rank = Core.ranking(st).findIndex(r => r.you) + 1;
    $('#statusbar').innerHTML = `
      <span class="chip">💰 Caixa <b class="${st.money < 0 ? 'neg' : 'pos'}">${BRL(st.money)}</b></span>
      <span class="chip">👥 Fãs <b>${NUM(st.fans)}</b></span>
      <span class="chip">⭐ Prestígio <b>${st.prestige}</b></span>
      <span class="chip">📈 Popularidade <b>${st.popularity}</b></span>
      <span class="chip">🏆 Ranking <b>${rank}º</b></span>
      <span class="chip">🏠 ${esc(Core.sede(st).name)}</span>
      <span class="chip">📈 Tendência <b>${esc((DATA.genres.find(g => g.id === st.trend.genre) || {}).name || '')} ${st.trend.mult > 1 ? '▲' : '▼'}</b></span>`;
    const readyCount = activeSeries().filter(s => s.production >= Core.prodNeeded(st, s)).length;
    $('#menu').innerHTML = PAGES.map(([id, label]) =>
      `<button class="menuButton ${page === id ? 'active' : ''}" data-page="${id}">${label}${id === 'comics' && readyCount ? `<span class="badge">${readyCount}</span>` : ''}</button>`).join('');
    document.querySelectorAll('.menuButton').forEach(b => b.onclick = () => { page = b.dataset.page; SFX.page(); render(); });
    // lateral
    $('#objectiveCard').innerHTML = `<h3>🎯 Objetivo</h3>
      <p>Maior editora do país: Prestígio <b>${st.prestige}/60</b> · Fãs <b>${NUM(st.fans)}/40.000</b> · Ranking <b>${rank}º/1º</b></p>
      <div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, (st.prestige / 60 + st.fans / 40000) / 2 * 100)}%"></i></div>
      ${st.negativeMonths ? `<p style="color:var(--red);margin-top:7px">🚨 Caixa negativo há ${st.negativeMonths} mês(es). 3 meses = falência.</p>` : ''}`;
    const nextQuests = Core.QUESTS.filter(q => !st.quests[q.id]).slice(0, 3);
    $('#questCard').innerHTML = `<h3>🏁 Próximas metas</h3><ul>${
      Core.QUESTS.filter(q => st.quests[q.id]).slice(-2).map(q => `<li class="done">✔ ${esc(q.text)}</li>`).join('') +
      nextQuests.map(q => `<li>▸ ${esc(q.text)}${q.reward ? ` <small>(+${BRL(q.reward)})</small>` : ''}</li>`).join('') || '<li>Todas as metas cumpridas. Lenda.</li>'
    }</ul>`;
    $('#rankCard').innerHTML = `<h3>🏆 Ranking de editoras</h3>` + Core.ranking(st).slice(0, 6).map((r, i) =>
      `<p style="${r.you ? 'color:var(--yellow);font-weight:800' : ''}">${i + 1}. <span class="dot" style="background:${r.color}"></span>${esc(r.name)} · ⭐${r.prestige}</p>`).join('');
    $('#feedContent').innerHTML = st.log.slice(0, 30).map(l =>
      `<div class="feedItem"><small>${esc(l.d)}</small> ${esc(l.text)}</div>`).join('') || '<div class="feedItem">Nada ainda. Publique alguma coisa!</div>';
    $('#btnSound').textContent = SFX.enabled ? '🔊' : '🔇';
  }

  function render() {
    if (!st.started) { renderChrome(); return; }
    renderChrome();
    const titles = { dashboard:'🏠 Painel', comics:'📖 Revistas', characters:'📜 Personagens', team:'📌 Equipe',
                     marketing:'📣 Marketing', company:'🏢 Editora', ranking:'🏆 Ranking' };
    $('#pageTitle').textContent = titles[page] || page;
    ({ dashboard: pageDashboard, comics: pageComics, characters: pageCharacters, team: pageTeam,
       marketing: pageMarketing, company: pageCompany, ranking: pageRanking }[page] || pageDashboard)();
  }
  function afterAction() {
    const done = Core.checkQuests(st);
    if (done.length) { SFX.quest(); toast('🎯 Meta cumprida: ' + done[done.length - 1].text); }
    Core.recalc(st); save(true); render();
    if (st.won && !st._wonShown) { st._wonShown = true; SFX.milestone();
      modal('👑 VOCÊ VENCEU!', `<p>A <b>${esc(st.companyName)}</b> é a maior editora de quadrinhos do país:
        Prestígio ${st.prestige}, ${NUM(st.fans)} fãs e o topo do ranking.</p>
        <p style="margin-top:8px">Continue jogando pelo império — ou funde outra editora na aba Editora.</p>`,
        [{ label: 'Continuar o império', cls: 'primary' }]); }
    if (st.over && !st._overShown) { st._overShown = true; setPlaying(false); SFX.flop();
      modal('💸 FALÊNCIA', `<p>A <b>${esc(st.companyName)}</b> fechou as portas com ${BRL(st.money)} no caixa,
        ${NUM(st.fans)} fãs e ${st.totalEditions} edições publicadas.</p>
        <p style="margin-top:8px">Quadrinhos é amor, mas a gráfica cobra. Tente de novo: cancele série fraca cedo,
        não contrate além do caixa e guarde reserva pra impressão.</p>`,
        [{ label: 'Fundar outra editora', cls: 'primary', fn: () => { localStorage.removeItem(SAVE_KEY); location.reload(); } }]); }
  }

  /* ---------- painel ---------- */
  function pageDashboard() {
    const ready = activeSeries().filter(s => s.production >= Core.prodNeeded(st, s));
    const shelf = st.series.slice().sort((a, b) => (b.history.length - a.history.length)).slice(0, 10);
    $('#pageContent').innerHTML = `
      ${ready.length ? `<div class="card" style="border-color:var(--yellow)">
        <div class="cardTitle">🔥 ${ready.length} edição(ões) pronta(s) pra publicar!</div>
        <div class="cardText">${ready.map(s => `<b>${esc(s.baseTitle)} #${s.currentIssue + 1}</b>`).join(' · ')}</div>
        <div class="row" style="margin-top:10px"><button class="btn primary glow" id="goPublish">Ir publicar →</button></div></div>` : ''}
      <div class="card">
        <div class="spread"><div class="cardTitle">🗞️ Sua banca</div>
        <button class="btn small" id="goComics">Gerenciar revistas</button></div>
        ${shelf.length ? `<div class="shelf">${shelf.map(s => `
          <div class="cover-wrap"><img src="${cover(s, Math.max(1, s.currentIssue))}" alt="Capa de ${esc(s.baseTitle)}">
          <small><b>${esc(s.baseTitle)}</b><br>${s.status === 'cancelled' ? 'cancelada' : '#' + s.currentIssue + ' · pop. ' + s.pop}</small></div>`).join('')}</div>`
        : '<div class="cardText">Nenhuma revista ainda.</div>'}
      </div>
      <div class="grid">
        <div class="card"><div class="cardTitle">💰 Caixa</div><div class="big-num">${BRL(st.money)}</div>
          <div class="cardText">${st.history.length ? `Último fechamento: receita ${BRL(st.history[0].income)} · despesas ${BRL(st.history[0].expenses)}` : 'Sem fechamento ainda. Avance um mês.'}</div>
          <canvas class="chart" id="chartMoney" width="520" height="120"></canvas></div>
        <div class="card"><div class="cardTitle">👥 Fãs</div><div class="big-num">${NUM(st.fans)}</div>
          <div class="cardText">Edições publicadas: <b>${st.totalEditions}</b> · Cópias vendidas: <b>${NUM(st.totalCopies)}</b><br>
          Tendência: <b>${esc((DATA.genres.find(g => g.id === st.trend.genre) || {}).name)}</b> ${st.trend.mult > 1 ? 'em alta ▲' : 'em baixa ▼'} (${st.trend.months} meses)</div>
          <canvas class="chart" id="chartFans" width="520" height="120"></canvas></div>
      </div>
      <div class="card"><div class="cardTitle">🎮 Como o jogo anda</div>
        <div class="cardText">1. Aperte <b>▶</b> e deixe os dias passarem. 2. Quando a barra de produção encher, <b>publique</b> e escolha a tiragem
        (a previsão mostra a demanda; imprimir demais vira encalhe). 3. Reinvista: equipe melhor = qualidade maior = vende mais.
        4. Série fraca 3 edições seguidas entra <b>em risco</b>: cancele, relance ou mude o foco. 5. A cada 6 edições, um <b>arco novo</b> muda o destino da série.</div></div>`;
    const gp = $('#goPublish'); if (gp) gp.onclick = () => { page = 'comics'; SFX.page(); render(); };
    $('#goComics').onclick = () => { page = 'comics'; SFX.page(); render(); };
    drawChart($('#chartMoney'), st.history.slice().reverse().map(h => h.balance), '#ffd60a');
    drawChart($('#chartFans'), st.history.slice().reverse().map(h => h.fans), '#00c98a');
  }
  function drawChart(canvas, data, color) {
    if (!canvas || data.length < 2) return;
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const min = Math.min(...data, 0), max = Math.max(...data, 1);
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.beginPath();
    ctx.moveTo(0, H - 8 - (0 - min) / (max - min) * (H - 20)); ctx.lineTo(W, H - 8 - (0 - min) / (max - min) * (H - 20)); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
    data.forEach((v, i) => { const x = i / (data.length - 1) * (W - 12) + 6, y = H - 8 - (v - min) / (max - min) * (H - 20); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.stroke();
    ctx.fillStyle = color;
    const lx = W - 6, ly = H - 8 - (data[data.length - 1] - min) / (max - min) * (H - 20);
    ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, 7); ctx.fill();
  }

  /* ---------- revistas ---------- */
  function seriesCard(s) {
    const needed = Core.prodNeeded(st, s);
    const pct = Math.min(100, Math.round(s.production / needed * 100));
    const ready = s.production >= needed;
    const last = s.history[s.history.length - 1];
    const genre = DATA.genres.find(g => g.id === s.genreId) || {};
    const format = Core.fmt(s.formatId), period = Core.per(s.periodId);
    const focusBtn = (id, label) => `<button data-focus="${id}" data-series="${s.id}" class="${s.focus === id ? 'on' : ''}">${label}</button>`;
    return `<div class="card" style="border-left:5px solid ${s.atRisk ? 'var(--red)' : 'var(--green)'}">
      <div class="series-head">
        <img src="${cover(s)}" alt="Capa da próxima edição de ${esc(s.baseTitle)}">
        <div class="series-info">
          <div class="spread"><div class="cardTitle" style="margin:0">${esc(s.baseTitle)}
            ${s.atRisk ? '<span class="tag bad">⚠️ EM RISCO</span>' : ''}${s.arcBoost > 0 ? '<span class="tag good">🔥 arco bombando</span>' : ''}</div>
            <div class="row">
              <button class="btn ${ready ? 'primary glow' : ''} small" data-publish="${s.id}">${ready ? '🔥 Publicar' : 'Publicar'} #${s.currentIssue + 1}</button>
              ${s.currentIssue - (s.lastCollected || 0) >= 6 ? `<button class="btn small" data-collect="${s.id}">📚 Coletânea</button>` : ''}
              <button class="btn danger small" data-cancel="${s.id}">Cancelar série</button>
            </div></div>
          <div class="statline">
            <span>${genre.icon || ''} <b>${esc(genre.name || '')}</b></span><span>${esc(format.name)} ${esc(period.name.toLowerCase())}</span>
            <span>Herói: <b>${esc(s.character)}</b></span><span>Popularidade <b>${s.pop}</b></span>
            <span>Vendas totais <b>${NUM(s.totalSales)}</b></span>
            <span>Lucro total <b style="color:${s.totalProfit >= 0 ? 'var(--green)' : 'var(--red)'}">${BRL(s.totalProfit)}</b></span>
          </div>
          ${last ? `<div class="cardText">Última edição: qualidade <b>${last.quality}</b> · vendeu <b>${NUM(last.sales)}</b>${last.tiragem ? ' de ' + NUM(last.tiragem) : ' leitores'} · ${last.profit >= 0 ? 'lucro' : 'prejuízo'} <b>${BRL(Math.abs(last.profit))}</b>${last.soldOut ? ' · 🔥 esgotou' : ''}</div>` : '<div class="cardText">Estreia a caminho. A primeira edição define o tom.</div>'}
          <div style="margin-top:9px"><div class="spread"><small>${ready ? '✅ Edição pronta!' : `✏️ Produzindo #${s.currentIssue + 1}: ${Math.floor(s.production)}/${needed} dias`}</small>
            <label style="margin:0;display:flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" data-auto="${s.id}" ${s.auto ? 'checked' : ''}> publicar sozinha</label></div>
            <div class="bar"><i style="width:${pct}%"></i></div></div>
          <div class="focus-btns"><span class="tag">Foco da edição:</span>
            ${focusBtn('roteiro','✍️ Roteiro +qualidade')}${focusBtn('arte','🎨 Arte equilibrada')}${focusBtn('capa','🖼️ Capa +demanda')}${focusBtn('marketing','📣 Barulho +demanda')}
          </div>
        </div>
      </div></div>`;
  }
  function pageComics() {
    const active = activeSeries(), cancelled = st.series.filter(s => s.status === 'cancelled');
    $('#pageContent').innerHTML = `
      <div class="card"><div class="spread">
        <div><div class="cardTitle">Suas revistas (${active.length}/${Core.sede(st).series})</div>
        <div class="cardText">Publique quando a produção encher. Tiragem perto da previsão = lucro; ganância vira encalhe.</div></div>
        <button class="btn primary" id="btnLaunch">🚀 Lançar nova série</button></div></div>
      ${active.length ? active.map(seriesCard).join('') : '<div class="card"><div class="cardText">Nenhuma série ativa. Lance uma!</div></div>'}
      ${cancelled.length ? `<div class="card"><div class="cardTitle">🪦 Histórico (canceladas)</div>
        <div class="shelf">${cancelled.map(s => `<div class="cover-wrap">
          <img src="${cover(s, Math.max(1, s.currentIssue))}" alt="Capa de ${esc(s.baseTitle)}">
          <small><b>${esc(s.baseTitle)}</b><br>${s.currentIssue} edições · ${NUM(s.totalSales)} cópias</small>
          <button class="btn small" data-relaunch="${s.id}" style="margin-top:6px">♻️ Relançar</button></div>`).join('')}</div></div>` : ''}`;
    $('#btnLaunch').onclick = () => launchModal();
    document.querySelectorAll('[data-publish]').forEach(b => b.onclick = () => publishModal(b.dataset.publish));
    document.querySelectorAll('[data-cancel]').forEach(b => b.onclick = () => cancelModal(b.dataset.cancel));
    document.querySelectorAll('[data-collect]').forEach(b => b.onclick = () => {
      const r = Core.collect(st, b.dataset.collect);
      if (!r.ok) { SFX.error(); toast(r.msg); return; }
      SFX.cash(); toast(`📚 Coletânea: ${r.profit >= 0 ? 'lucro' : 'prejuízo'} de ${BRL(Math.abs(r.profit))}`); afterAction();
    });
    document.querySelectorAll('[data-relaunch]').forEach(b => b.onclick = () => {
      const r = Core.relaunch(st, b.dataset.relaunch);
      if (!r.ok) { SFX.error(); toast(r.msg); return; }
      SFX.create(); afterAction();
    });
    document.querySelectorAll('[data-auto]').forEach(cb => cb.onchange = () => {
      const s = st.series.find(x => x.id === cb.dataset.auto); if (s) { s.auto = cb.checked; save(true); }
    });
    document.querySelectorAll('[data-focus]').forEach(b => b.onclick = () => {
      const s = st.series.find(x => x.id === b.dataset.series); if (s) { s.focus = b.dataset.focus; SFX.click(); render(); }
    });
  }
  function launchModal() {
    if (!st.characters.length) { characterModal(false, () => launchModal()); return; }
    const chars = st.characters.map(c => `<option value="${c.id}">${esc(c.name)} (${esc(c.archetype)})</option>`).join('');
    modal('🚀 Lançar nova série', `
      <label>Título</label><input type="text" id="lsTitle" maxlength="42">
      <label>Personagem</label><select id="lsChar">${chars}</select>
      <label>Gênero</label><select id="lsGenre">${DATA.genres.map(g => `<option value="${g.id}">${g.icon} ${g.name}</option>`).join('')}</select>
      <label>Formato</label><select id="lsFormat">${DATA.formats.map(f => `<option value="${f.id}">${f.name} — ${esc(f.desc)}</option>`).join('')}</select>
      <label>Periodicidade</label><select id="lsPeriod">${DATA.periods.map(p => `<option value="${p.id}" ${p.id === 'monthly' ? 'selected' : ''}>${p.name}</option>`).join('')}</select>
      <p style="margin-top:10px">Custo de lançamento: <b>${activeSeries().length ? 'R$ 400' : 'grátis (primeira série)'}</b>. A equipe é alocada automaticamente: os melhores de cada função.</p>
      <div id="lsCover" style="text-align:center;margin-top:12px"></div>`,
      [{ label: 'Cancelar' }, { label: '🚀 Lançar!', cls: 'primary', fn: () => {
        const r = Core.launchSeries(st, $('#lsTitle').value, $('#lsChar').value, $('#lsGenre').value, $('#lsFormat').value, $('#lsPeriod').value);
        if (!r.ok) { SFX.error(); toast(r.msg); return; }
        SFX.create(); page = 'comics'; afterAction();
      } }]);
    const sync = () => {
      const ch = st.characters.find(c => c.id === $('#lsChar').value) || st.characters[0];
      if (!$('#lsTitle').value) $('#lsTitle').placeholder = ch.name + ': Origem';
      $('#lsGenre').value = ch.genre || 'super';
      $('#lsCover').innerHTML = `<img class="result-cover" src="${Covers.coverSVG({baseTitle: $('#lsTitle').value || ch.name + ': Origem', genreId: $('#lsGenre').value, currentIssue: 0}, ch, st.companyName)}" alt="Prévia da capa">`;
    };
    ['lsTitle','lsChar','lsGenre'].forEach(id => document.getElementById(id).addEventListener('input', sync));
    sync();
  }
  function publishModal(seriesId) {
    const s = st.series.find(x => x.id === seriesId); if (!s) return;
    const f = Core.fmt(s.formatId), fc = Core.forecast(st, s), suggested = Core.suggestedPrint(st, s);
    const needed = Core.prodNeeded(st, s), ready = s.production >= needed;
    if (f.id === 'web') {
      modal(`Publicar ${esc(s.baseTitle)} #${s.currentIssue + 1}`, `
        <div class="row" style="align-items:flex-start"><img class="result-cover" src="${cover(s)}" alt="Capa">
        <div style="flex:1;min-width:200px"><p>Webcomic: sem custo de impressão, receita de anúncio.</p>
        <p style="margin-top:8px">Previsão: <b>${NUM(fc.low)}–${NUM(fc.high)} leitores</b> · qualidade estimada <b>${fc.quality}</b></p>
        ${ready ? '' : '<p style="color:#ffb703;margin-top:8px">⚠️ Ainda em produção: publicar agora corta a qualidade em 20%.</p>'}</div></div>`,
        [{ label: 'Voltar' }, { label: '🌐 Publicar!', cls: 'primary', fn: () => doPublish(seriesId, 0) }]);
      return;
    }
    modal(`Publicar ${esc(s.baseTitle)} #${s.currentIssue + 1}`, `
      <div class="row" style="align-items:flex-start">
        <img class="result-cover" src="${cover(s)}" alt="Capa da edição">
        <div style="flex:1;min-width:220px">
          <p>Previsão de demanda: <b>${NUM(fc.low)}–${NUM(fc.high)} cópias</b><br>
          Qualidade estimada: <b>${fc.quality}</b> · Preço de capa ${BRL(f.price)} (você fica com 55%)</p>
          ${ready ? '' : '<p style="color:#ffb703;margin-top:7px">⚠️ Ainda em produção: publicar agora corta a qualidade em 20%.</p>'}
          <label>Tiragem: <b id="runLabel">${NUM(suggested)}</b> cópias · custo <b id="runCost">${BRL(suggested * f.cost)}</b></label>
          <input type="range" id="runRange" min="100" max="${Math.max(2000, suggested * 3)}" step="50" value="${suggested}" style="width:100%;accent-color:var(--yellow)">
          <div class="row"><button class="btn small" data-run="0.7">Conservador</button>
          <button class="btn small" data-run="1">Na previsão</button>
          <button class="btn small" data-run="1.6">Apostar alto 🔥</button></div>
          <p style="margin-top:9px" id="runHint"></p>
        </div>
      </div>`,
      [{ label: 'Voltar' }, { label: '🗞️ Mandar pra banca!', cls: 'primary', fn: () => doPublish(seriesId, +$('#runRange').value) }]);
    const range = $('#runRange');
    const sync = () => {
      const v = +range.value;
      $('#runLabel').textContent = NUM(v); $('#runCost').textContent = BRL(v * f.cost);
      $('#runHint').innerHTML = v < fc.low ? 'Tiragem enxuta: provável <b>esgotar</b> (ótimo pra fama, perde venda).'
        : v > fc.high * 1.25 ? 'Tiragem ousada: risco de <b>encalhe</b> comendo o lucro.'
        : 'Tiragem equilibrada com a previsão.';
    };
    range.addEventListener('input', sync); sync();
    document.querySelectorAll('[data-run]').forEach(b => b.onclick = () => { range.value = Math.round(suggested * +b.dataset.run / 50) * 50; sync(); });
  }
  function doPublish(seriesId, run) {
    const r = Core.publish(st, seriesId, run, Math.random, { rush: true });
    if (!r.ok) { SFX.error(); toast(r.msg); return; }
    const s = r.series;
    if (r.soldOut) SFX.soldout(); else if (r.profit > 0) { SFX.publish(); setTimeout(() => SFX.cash(), 260); } else SFX.flop();
    const stars = '★★★★★'.slice(0, Math.max(1, Math.round(r.quality / 20))) + '☆☆☆☆☆'.slice(0, 5 - Math.max(1, Math.round(r.quality / 20)));
    const verdict = r.soldOut ? '🔥 ESGOTOU NAS BANCAS!' : r.profit > 800 ? 'Sucesso de banca!' : r.profit > 0 ? 'Vendeu bem.' : r.sellThrough < 0.35 ? 'Encalhou feio…' : 'Prejuízo nesta edição.';
    modal(`${esc(s.baseTitle)} #${s.currentIssue}`, `
      <div class="row" style="align-items:flex-start">
        <img class="result-cover" src="${cover(s, s.currentIssue)}" alt="Capa publicada">
        <div style="flex:1;min-width:210px">
          <div class="stars">${stars}</div>
          <p><b>${verdict}</b></p>
          <p style="margin-top:8px">Qualidade <b>${r.quality}</b> · Vendeu <b>${NUM(r.sales)}</b>${r.printRun ? ' de ' + NUM(r.printRun) : ' leitores'}<br>
          Receita <b>${BRL(r.revenue)}</b> · Impressão <b>${BRL(r.cost)}</b><br>
          ${r.profit >= 0 ? 'Lucro' : 'Prejuízo'} <b style="color:${r.profit >= 0 ? 'var(--green)' : 'var(--red)'}">${BRL(Math.abs(r.profit))}</b> · +${NUM(r.fansGain)} fãs</p>
          ${s.atRisk ? '<p style="color:#ff8fa3;margin-top:8px">⚠️ Série em risco de cancelamento: edições fracas seguidas. Mude o foco, faça marketing ou cancele e relance.</p>' : ''}
        </div>
      </div>`,
      [{ label: 'Continuar', cls: 'primary', fn: () => { if (r.arcDue) arcModal(s); } }]);
    afterAction();
  }
  function arcModal(s) {
    SFX.event();
    modal(`🌟 Novo arco: ${esc(s.baseTitle)}`, `
      <p>Seis edições de história. É hora de virar a página — escolha o próximo arco:</p>`,
      [
        { label: '🦹 Novo vilão (+demanda, risco)', fn: () => { s.arcBoost = 3; s.arcQuality = -4; Core.log(st, `🦹 Novo vilão estreia em "${s.baseTitle}"! Demanda em alta, qualidade sob pressão.`); afterAction(); } },
        { label: '🤝 Crossover (custa R$ 1.500, +fãs)', fn: () => { if (st.money >= 1500) { st.money -= 1500; st.fans += 600 + s.pop * 12; s.arcBoost = 2; } Core.log(st, `🤝 Crossover de "${s.baseTitle}" agitou as bancas!`); SFX.cash(); afterAction(); } },
        { label: '🔍 Origem secreta (+qualidade)', fn: () => { s.arcQuality = 8; s.arcBoost = 1; Core.log(st, `🔍 A origem secreta de ${esc(s.character)} emociona os leitores.`); afterAction(); } },
        { label: '♻️ Reboot #1 (zera fadiga)', fn: () => { s.currentIssue = 0; s.pop = Math.max(8, s.pop - 5); s.arcBoost = 3; s.arcQuality = 0; Core.log(st, `♻️ "${s.baseTitle}" recomeça do #1 com nova equipe criativa!`); afterAction(); } },
      ]);
  }
  function cancelModal(seriesId) {
    const s = st.series.find(x => x.id === seriesId); if (!s) return;
    const fanLoss = Math.floor(Math.min(st.fans * 0.25, s.pop * s.currentIssue * 1.6));
    modal(`Cancelar ${esc(s.baseTitle)}?`, `
      <div class="row" style="align-items:flex-start"><img class="result-cover" src="${cover(s, Math.max(1, s.currentIssue))}" alt="Capa">
      <div style="flex:1;min-width:200px">
        <p>${s.currentIssue} edições · ${NUM(s.totalSales)} cópias · lucro total <b>${BRL(s.totalProfit)}</b></p>
        <p style="margin-top:8px">Cancelar libera a vaga de série ativa e para a publicação automática.
        O histórico fica na banca. ${fanLoss ? `Os fãs vão sentir: <b>-${NUM(fanLoss)} fãs</b>.` : 'Quase ninguém vai perceber.'}</p>
        <p style="margin-top:8px">Depois dá pra <b>relançar</b> com fadiga zerada.</p>
      </div></div>`,
      [{ label: 'Manter a série' },
       { label: '🚫 Cancelar de vez', cls: 'danger', fn: () => { Core.cancelSeries(st, seriesId); SFX.cancel(); afterAction(); } }]);
  }

  /* ---------- personagens ---------- */
  function pageCharacters() {
    $('#pageContent').innerHTML = `
      <div class="card"><div class="spread"><div><div class="cardTitle">Seus heróis (${st.characters.length})</div>
      <div class="cardText">Personagem popular puxa a série junto. Novo personagem custa R$ 250 (o primeiro foi grátis).</div></div>
      <button class="btn primary" id="btnNewChar">✏️ Criar personagem</button></div></div>
      <div class="grid">${st.characters.map(c => {
        const series = st.series.filter(s => s.charId === c.id);
        return `<div class="card"><div class="series-head">
          <img src="${Covers.coverSVG({baseTitle: c.name, genreId: c.genre, currentIssue: 0}, c, st.companyName)}" alt="${esc(c.name)}" style="width:88px;height:124px">
          <div class="series-info"><div class="cardTitle">${esc(c.name)}</div>
          <div class="statline"><span>${esc(c.archetype)}</span><span>⚡ ${esc(c.power)}</span><span>Popularidade <b>${c.pop}</b></span></div>
          <div class="cardText">${series.length ? series.map(s => `${esc(s.baseTitle)} (${s.status === 'active' ? 'ativa, #' + s.currentIssue : 'cancelada'})`).join('<br>') : 'Sem série ainda.'}</div>
          </div></div></div>`;
      }).join('') || '<div class="card"><div class="cardText">Nenhum personagem.</div></div>'}</div>`;
    $('#btnNewChar').onclick = () => characterModal(false);
  }
  function characterModal(isFirst, then) {
    const genreOpts = DATA.genres.map(g => `<option value="${g.id}">${g.icon} ${g.name}</option>`).join('');
    modal(isFirst ? '✏️ Crie seu herói' : '✏️ Novo personagem', `
      <div class="row" style="align-items:flex-start">
        <div style="flex:1;min-width:220px">
          <label>Nome do herói</label>
          <div class="row"><input type="text" id="chName" maxlength="34" style="flex:1" placeholder="Ex: Capitã Aurora">
          <button class="btn small" id="chDice">🎲</button></div>
          <label>Gênero</label><select id="chGenre">${genreOpts}</select>
          <label>Arquétipo</label><select id="chArch">${DATA.archetypes.map(a => `<option>${a}</option>`).join('')}</select>
          <label>Poder</label><select id="chPower">${DATA.powers.map(p => `<option>${p}</option>`).join('')}</select>
          ${isFirst ? '<label>Nome da editora</label><input type="text" id="chCompany" value="Cômico Edições" maxlength="34">' : ''}
        </div>
        <div id="chCover" style="text-align:center"></div>
      </div>`,
      [{ label: 'Voltar' }, { label: isFirst ? 'Fundar editora! 🚀' : 'Criar personagem', cls: 'primary', fn: () => {
        const hero = { name: $('#chName').value.trim(), genre: $('#chGenre').value, archetype: $('#chArch').value, power: $('#chPower').value };
        if (!hero.name) { SFX.error(); toast('Dê um nome ao herói.'); return; }
        if (isFirst) {
          const cn = $('#chCompany'); if (cn && cn.value.trim()) st.companyName = cn.value.trim();
          const keep = $('#companyName'); if (keep) keep.value = st.companyName;
          beginGame(hero);
        } else {
          const r = Core.createCharacter(st, hero.name, hero.archetype, hero.power, hero.genre);
          if (!r.ok) { SFX.error(); toast(r.msg); return; }
          SFX.create(); afterAction(); if (then) then();
        }
      } }]);
    const sync = () => {
      const name = $('#chName').value.trim() || 'Seu Herói';
      $('#chCover').innerHTML = `<img class="result-cover" src="${Covers.coverSVG({baseTitle: name + ': Origem', genreId: $('#chGenre').value, currentIssue: 0},
        { name, power: $('#chPower').value, archetype: $('#chArch').value }, st.companyName)}" alt="Prévia da capa">
        <small style="display:block;color:var(--muted);margin-top:6px">capa ao vivo</small>`;
    };
    ['chName','chGenre','chArch','chPower'].forEach(id => document.getElementById(id).addEventListener('input', sync));
    $('#chDice').onclick = () => {
      const h = randomHero($('#chGenre').value);
      $('#chName').value = h.name; $('#chArch').value = h.archetype; $('#chPower').value = h.power; SFX.click(); sync();
    };
    sync();
  }

  /* ---------- equipe ---------- */
  function pageTeam() {
    const roleName = id => (DATA.roles.find(r => r.id === id) || {}).name || id;
    const roleIcon = id => (DATA.roles.find(r => r.id === id) || {}).icon || '';
    $('#pageContent').innerHTML = `
      <div class="card"><div class="spread"><div><div class="cardTitle">Equipe (${st.employees.length}/${Core.sede(st).team})</div>
      <div class="cardText">Você (diretor) faz de tudo no começo. Contratar gente boa sobe a <b>qualidade</b> e a <b>velocidade</b> de produção.
      Salários saem no fechamento do mês: folha atual <b>${BRL(st.employees.reduce((s, e) => s + e.salary, 0))}/mês</b>.</div></div>
      <button class="btn primary" id="btnCandidates">🔎 Procurar talentos (R$ 300)</button></div>
      <div id="candBox" style="margin-top:12px"></div></div>
      <div class="grid">
        <div class="card"><div class="cardTitle">👑 Você, diretor</div>
          <div class="cardText">Roteiro, arte, edição e café. Qualidade base da casa enquanto não há equipe.</div></div>
        ${st.employees.map(e => `<div class="card">
          <div class="spread"><div class="cardTitle" style="margin:0">${roleIcon(e.role)} ${esc(e.name)}</div>
          <button class="btn danger small" data-fire="${e.id}">Demitir</button></div>
          <div class="statline"><span>${esc(roleName(e.role))}</span><span>Talento <b>${e.talent}</b></span>
          <span>Velocidade <b>${e.speed}</b></span><span>Ego <b>${e.ego}</b></span><span>Salário <b>${BRL(e.salary)}/mês</b></span></div>
          <div class="bar"><i style="width:${e.talent}%"></i></div>
          ${e.talent >= 82 ? '<div class="cardText" style="margin-top:7px">⭐ Criador estrela: rivais de olho nele.</div>' : ''}
        </div>`).join('')}
      </div>`;
    $('#btnCandidates').onclick = () => {
      if (st.money < 300) { SFX.error(); toast('Sem caixa pra procurar talentos (R$ 300).'); return; }
      st.money -= 300; candidatesCache = Core.candidates(st); SFX.page(); save(true); renderChrome();
      $('#candBox').innerHTML = `<div class="grid">${candidatesCache.map((c, i) => `<div class="card" style="margin:0">
        <div class="cardTitle">${roleIcon(c.role)} ${esc(c.name)}</div>
        <div class="statline"><span>${esc(roleName(c.role))}</span><span>Talento <b>${c.talent}</b></span><span>Velocidade <b>${c.speed}</b></span><span>Ego <b>${c.ego}</b></span></div>
        <div class="bar"><i style="width:${c.talent}%"></i></div>
        <div class="spread" style="margin-top:10px"><b>${BRL(c.salary)}/mês</b>
        <button class="btn green small" data-hire="${i}">Contratar</button></div></div>`).join('')}</div>`;
      document.querySelectorAll('[data-hire]').forEach(b => b.onclick = () => {
        const r = Core.hire(st, candidatesCache[+b.dataset.hire]);
        if (!r.ok) { SFX.error(); toast(r.msg); return; }
        SFX.hire(); candidatesCache = null; afterAction();
      });
    };
    document.querySelectorAll('[data-fire]').forEach(b => b.onclick = () => {
      const e = st.employees.find(x => x.id === b.dataset.fire);
      modal(`Demitir ${esc(e.name)}?`, `<p>Ele sai da equipe hoje. A qualidade das próximas edições pode cair.</p>`,
        [{ label: 'Manter' }, { label: 'Demitir', cls: 'danger', fn: () => { Core.fire(st, e.id); SFX.cancel(); afterAction(); } }]);
    });
  }

  /* ---------- marketing unificado ---------- */
  function pageMarketing() {
    const social = st.employees.find(e => e.role === 'social');
    const used = st.marketingMonth === `${st.year}-${st.month}`;
    $('#pageContent').innerHTML = `
      <div class="card"><div class="cardTitle">📣 Marketing (um sistema só)</div>
      <div class="cardText">Uma ação por mês. Comece barato; campanha grande destrava com sede melhor ou Social Media
      ${social ? `— e você tem <b>${esc(social.name)}</b> (talento ${social.talent}) multiplicando o efeito.` : '— contratar um <b>Social Media</b> multiplica o efeito.'}
      ${used ? '<br><b>Você já fez marketing este mês.</b>' : ''}
      ${st.campaign ? `<br>Campanha ativa: <b>${esc(st.campaign.name)}</b> em "${esc((st.series.find(s => s.id === st.campaign.seriesId) || {}).baseTitle || '')}" (+${Math.round((st.campaign.mult - 1) * 100)}% demanda, ${st.campaign.months} mês(es)).` : ''}</div></div>
      <div class="grid">${Core.MARKETING.map(a => {
        const cost = Core.marketingCost(st, a);
        const locked = a.gate && st.sedeLevel < 2 && !social;
        return `<div class="card"><div class="cardTitle">${a.icon} ${a.name}</div>
          <div class="cardText">${esc(a.desc)}${locked ? '<br><span style="color:#ffb703">🔒 Exige sala comercial ou Social Media.</span>' : ''}</div>
          ${a.series ? `<label>Série alvo</label><select id="mkt-${a.id}">${activeSeries().map(s => `<option value="${s.id}">${esc(s.baseTitle)}</option>`).join('') || '<option value="">Sem série ativa</option>'}</select>` : ''}
          <div class="spread" style="margin-top:12px"><b>${BRL(cost)}</b>
          <button class="btn primary small" data-mkt="${a.id}" ${used || locked ? 'disabled' : ''}>Fazer</button></div></div>`;
      }).join('')}</div>`;
    document.querySelectorAll('[data-mkt]').forEach(b => b.onclick = () => {
      const sel = document.getElementById('mkt-' + b.dataset.mkt);
      const r = Core.doMarketing(st, b.dataset.mkt, sel ? sel.value : null);
      if (!r.ok) { SFX.error(); toast(r.msg); return; }
      if (r.viral) SFX.soldout(); else SFX.cash();
      toast(r.gain ? `📣 +${NUM(r.gain)} fãs!` : '📣 Campanha no ar!');
      afterAction();
    });
  }

  /* ---------- editora / economia / sede ---------- */
  function pageCompany() {
    const cur = Core.sede(st), next = DATA.sedes[st.sedeLevel + 1];
    const salaries = st.employees.reduce((s, e) => s + e.salary, 0);
    $('#pageContent').innerHTML = `
      <div class="grid">
        <div class="card"><div class="cardTitle">🏢 ${esc(st.companyName)}</div>
          <div class="cardText">Sede: <b>${esc(cur.name)}</b> — ${esc(cur.desc)}<br>
          Séries ativas até <b>${cur.series}</b> · equipe até <b>${cur.team}</b> · custo <b>${BRL(cur.upkeep)}/mês</b></div>
          ${next ? `<div style="margin-top:12px"><div class="cardText">Próxima sede: <b>${esc(next.name)}</b> (${BRL(next.cost)}) —
            ${next.series} séries, ${next.team} funcionários, ${BRL(next.upkeep)}/mês, mais prestígio e distribuição.</div>
            <button class="btn primary" id="btnSede" style="margin-top:9px" ${st.money < next.cost ? 'disabled' : ''}>Mudar pra ${esc(next.name)}</button></div>`
          : '<div class="cardText" style="margin-top:10px">🏙️ Você está no topo: a Torre Cômico.</div>'}
        </div>
        <div class="card"><div class="cardTitle">💰 Economia</div>
          <div class="big-num">${BRL(st.money)}</div>
          <table>
            <tr><td>Receita do mês até agora</td><td class="num">${BRL(st.monthIncome || 0)}</td></tr>
            <tr><td>Impressão do mês</td><td class="num">${BRL(st.monthPrint || 0)}</td></tr>
            <tr><td>Salários (fechamento)</td><td class="num">${BRL(salaries)}</td></tr>
            <tr><td>Sede (fechamento)</td><td class="num">${BRL(cur.upkeep)}</td></tr>
            ${st.loan ? `<tr><td>Empréstimo (${st.loan.left} parcelas)</td><td class="num">${BRL(st.loan.monthly)}/mês</td></tr>` : ''}
          </table>
          <div class="row" style="margin-top:11px">
            ${st.loan ? `<button class="btn" id="btnPayLoan">Quitar empréstimo (${BRL(st.loan.monthly * st.loan.left)})</button>`
                      : '<button class="btn" id="btnLoan">🏦 Empréstimo de R$ 8.000</button>'}
          </div>
          <div class="cardText" style="margin-top:8px">Empréstimo: R$ 8.000 agora, 12 parcelas de R$ 780. Salva do vermelho, cobra depois.</div>
        </div>
      </div>
      <div class="card"><div class="cardTitle">🧾 Últimos fechamentos</div>
        ${st.history.length ? `<table><tr><th>Mês</th><th class="num">Receita</th><th class="num">Despesas</th><th class="num">Caixa</th><th class="num">Fãs</th></tr>
          ${st.history.slice(0, 8).map(h => `<tr><td>${esc(h.period)}</td><td class="num">${BRL(h.income)}</td><td class="num">${BRL(h.expenses)}</td><td class="num">${BRL(h.balance)}</td><td class="num">${NUM(h.fans)}</td></tr>`).join('')}</table>`
        : '<div class="cardText">Avance um mês pra ver o primeiro fechamento.</div>'}
      </div>
      <div class="card"><div class="cardTitle">⚙️ Jogo</div>
        <div class="row">
          <button class="btn" id="btnExport">⬇️ Exportar save</button>
          <button class="btn" id="btnImport">⬆️ Importar save</button>
          <button class="btn danger" id="btnReset">🗑️ Recomeçar do zero</button>
        </div>
        <div class="cardText" style="margin-top:8px">O jogo salva sozinho no navegador a cada ação e fechamento de mês.</div>
      </div>`;
    const bs = $('#btnSede'); if (bs) bs.onclick = () => {
      if (st.money < next.cost) return;
      st.money -= next.cost; st.sedeLevel++;
      Core.log(st, `🏢 Mudança! A ${st.companyName} agora fica em: ${next.name}.`);
      SFX.milestone(); afterAction();
    };
    const bl = $('#btnLoan'); if (bl) bl.onclick = () => {
      st.money += 8000; st.loan = { monthly: 780, left: 12 };
      Core.log(st, '🏦 Empréstimo de R$ 8.000 aprovado. 12 parcelas de R$ 780.');
      SFX.cash(); afterAction();
    };
    const bp = $('#btnPayLoan'); if (bp) bp.onclick = () => {
      const total = st.loan.monthly * st.loan.left;
      if (st.money < total) { SFX.error(); toast('Sem caixa pra quitar.'); return; }
      st.money -= total; st.loan = null; Core.log(st, '🎉 Empréstimo quitado à vista.'); SFX.cash(); afterAction();
    };
    $('#btnExport').onclick = () => {
      const blob = new Blob([JSON.stringify(st)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'comico-save.json'; a.click(); URL.revokeObjectURL(a.href);
    };
    $('#btnImport').onclick = () => {
      const input = document.createElement('input'); input.type = 'file'; input.accept = '.json';
      input.onchange = () => { const f = input.files[0]; if (!f) return;
        f.text().then(t => { try { const parsed = JSON.parse(t);
          if (parsed.version !== '5.2') throw new Error('versão');
          st = parsed; save(true); afterAction(); toast('Save importado!');
        } catch (e) { SFX.error(); toast('Arquivo de save inválido.'); } }); };
      input.click();
    };
    $('#btnReset').onclick = () => modal('Recomeçar do zero?',
      '<p>Apaga a editora atual e volta pra escolha do herói. Sem volta.</p>',
      [{ label: 'Manter minha editora' }, { label: '🗑️ Apagar tudo', cls: 'danger', fn: () => { localStorage.removeItem(SAVE_KEY); location.reload(); } }]);
  }

  /* ---------- ranking ---------- */
  function pageRanking() {
    const rows = Core.ranking(st);
    $('#pageContent').innerHTML = `
      <div class="card"><div class="cardTitle">🏆 Quem manda nas bancas</div>
      <div class="cardText">Rivais lançam, crescem e de olho nos seus artistas. Pra vencer: <b>1º lugar + Prestígio 60 + 40.000 fãs</b>.</div>
      <table style="margin-top:10px"><tr><th>#</th><th>Editora</th><th>Carro-chefe</th><th class="num">Prestígio</th><th class="num">Fãs</th></tr>
      ${rows.map((r, i) => `<tr class="${r.you ? 'you' : ''}"><td>${i + 1}º</td>
        <td><span class="dot" style="background:${r.color}"></span>${esc(r.name)}${r.you ? ' (você)' : ''}</td>
        <td>${esc(r.title)}</td><td class="num">⭐ ${r.prestige}</td><td class="num">${NUM(r.fans)}</td></tr>`).join('')}
      </table></div>`;
  }

  /* ---------- eventos mensais ---------- */
  const EVENTS = [
    { title:'📱 Painel viralizou', text:'Um quadro da sua revista explodiu nas redes. Um patrocinador quer impulsionar.',
      a:['Impulsionar (R$ 800)', () => { if (st.money < 800) return 'Sem caixa.'; st.money -= 800; st.fans += 700; return '+700 fãs!'; }],
      b:['Deixar rolar', () => { st.fans += 220; return '+220 fãs no orgânico.'; }] },
    { title:'🎨 Rival de olho no seu artista', text:'Uma editora rival fez proposta pro seu criador mais talentoso.',
      a:['Cobrir a proposta (R$ 1.200)', () => { if (st.money < 1200) return 'Sem caixa. Ele ficou, de cara feia.'; st.money -= 1200; return 'Ele ficou. Lealdade comprada.'; }],
      b:['Deixar ir', () => { const star = [...st.employees].sort((x, y) => y.talent - x.talent)[0];
        if (star && star.talent >= 70) { st.employees = st.employees.filter(e => e.id !== star.id); return `${star.name} foi pra rival. Doeu.`; }
        st.popularity = Math.max(0, st.popularity - 2); return 'A equipe sentiu. Popularidade -2.'; }] },
    { title:'🗞️ Papel mais caro', text:'A gráfica avisou: o papel subiu. Dá pra estocar agora.',
      a:['Estocar (R$ 1.000)', () => { if (st.money < 1000) return 'Sem caixa.'; st.money -= 1000; return 'Estoque garantido.'; }],
      b:['Segurar o caixa', () => { st.money -= 450; return 'Pagou o reajuste na marra: -R$ 450.'; }] },
    { title:'🎪 Feira de quadrinhos', text:'Vai ter feira na cidade. Mesa de artista custa, mas vende e faz fã.',
      a:['Montar mesa (R$ 600)', () => { if (st.money < 600) return 'Sem caixa.'; st.money -= 600; const g = 420 + Math.floor(Math.random() * 700); st.fans += g; return `Mesa lotada: +${NUM(g)} fãs!`; }],
      b:['Ficar na editora', () => 'Mês tranquilo, sem gasto.'] },
    { title:'⚖️ Polêmica na revista', text:'Um quadro gerou polêmica. O barulho pode virar venda — ou processo.',
      a:['Dobrar a aposta', () => { if (Math.random() < .62) { st.fans += 650; return 'O barulho vendeu: +650 fãs!'; } st.money -= 900; return 'Virou processo: -R$ 900.'; }],
      b:['Pedir desculpas', () => { st.fans = Math.max(0, st.fans - 140); return 'Poeira baixou, -140 fãs.'; }] },
    { title:'🏆 Prêmio de quadrinhos', text:'Sua série mais popular foi indicada a um prêmio nacional.',
      a:['Fazer campanha (R$ 900)', () => { if (st.money < 900) return 'Sem caixa.'; st.money -= 900;
        if (Math.random() < .55) { st.fans += 900; return 'GANHOU! +900 fãs e prestígio na veia.'; } return 'Não levou, mas a indicação rendeu respeito.'; }],
      b:['Torcer de casa', () => 'A indicação já é uma vitória moral.'] },
  ];
  function maybeEvent() {
    if (!st.started || st.over || Math.random() > 0.55) return;
    if (!st.series.some(s => s.history.length)) return;
    const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    SFX.event();
    modal(ev.title, `<p>${esc(ev.text)}</p>`, [ev.a, ev.b].map(([label, fn]) => ({
      label, fn: () => { const result = fn(); Core.log(st, `${ev.title} — ${result}`); toast(result); afterAction(); }
    })));
  }
  function riskSuggestion() {
    const s = activeSeries().find(x => x.atRisk && x.lossStreak >= 4 && (x.riskSnooze || 0) < st.year * 12 + st.month);
    if (!s) return;
    SFX.rival();
    modal(`⚠️ A banca sugere cancelar "${esc(s.baseTitle)}"`, `
      <p>São <b>${s.lossStreak} edições fracas</b> seguidas. A distribuidora quer o espaço da prateleira de volta.</p>
      <p style="margin-top:8px">Cancelar libera a vaga pra uma série nova. Dar mais uma chance mantém a série, mas ela precisa reagir.</p>`,
      [{ label: 'Dar mais uma chance', fn: () => { s.riskSnooze = st.year * 12 + st.month + 3; s.lossStreak = 2; afterAction(); } },
       { label: '🚫 Cancelar a série', cls: 'danger', fn: () => { Core.cancelSeries(st, s.id, 'sugestão da banca'); SFX.cancel(); afterAction(); } }]);
  }

  /* ---------- tempo ---------- */
  function setPlaying(on) {
    playing = on;
    $('#btnPlay').textContent = playing ? '⏸' : '▶';
    clearInterval(timer);
    if (playing) timer = setInterval(tick, 900 / speed);
  }
  function tick() {
    const events = Core.nextDay(st);
    handleEvents(events);
    if (!$('#modalBg').classList.contains('hidden')) setPlaying(false);
    afterAction();
  }
  function advance(days) {
    SFX.page();
    for (let i = 0; i < days; i++) {
      const events = Core.nextDay(st);
      handleEvents(events, true);
      if (st.over) break;
    }
    afterAction();
  }
  function handleEvents(events, silent) {
    (events || []).forEach(ev => {
      if (ev.type === 'autoPublish') {
        const r = ev.result;
        if (r.soldOut) SFX.soldout(); else if (r.profit > 0) SFX.cash(); else SFX.flop();
        if (!silent) toast(`🤖 "${r.series.baseTitle}" #${r.series.currentIssue} publicada: ${NUM(r.sales)} cópias, ${r.profit >= 0 ? 'lucro' : 'prejuízo'} ${BRL(Math.abs(r.profit))}`);
        if (r.arcDue) setTimeout(() => arcModal(r.series), 350);
      }
      if (ev.type === 'month') {
        SFX.month();
        setTimeout(() => { riskSuggestion(); if ($('#modalBg').classList.contains('hidden')) maybeEvent(); }, 300);
      }
    });
  }

  /* ---------- init ---------- */
  function init() {
    const saved = load();
    $('#btnPlay').onclick = () => { if (!st.started) return; SFX.click(); setPlaying(!playing); };
    $('#btnSpeed').onclick = () => { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; $('#btnSpeed').textContent = speed + '×'; SFX.click(); if (playing) setPlaying(true); };
    $('#btnWeek').onclick = () => { if (st.started) advance(7); };
    $('#btnMonth').onclick = () => { if (st.started) advance(31); };
    $('#btnSave').onclick = () => { SFX.click(); save(false); };
    $('#btnSound').onclick = () => { const on = SFX.toggle(); $('#btnSound').textContent = on ? '🔊' : '🔇'; };
    const vol = $('#volRange'); vol.value = Math.round(SFX.volume * 100);
    vol.addEventListener('input', () => SFX.setVolume(vol.value / 100));
    document.addEventListener('keydown', e => {
      if (e.code === 'Space' && st && st.started && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault(); setPlaying(!playing);
      }
    });
    if (saved && saved.started) { st = saved; Core.recalc(st); render(); }
    else startScreen();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
