/* CÔMICO 5.2 — núcleo de simulação (do zero, testável fora do navegador) */
const Core = (() => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = id => DATA.formats.find(f => f.id === id) || DATA.formats[0];
  const per = id => DATA.periods.find(p => p.id === id) || DATA.periods[2];
  const sede = st => DATA.sedes[st.sedeLevel] || DATA.sedes[0];
  let uid = 1;
  const id = p => p + '_' + (uid++) + '_' + Math.floor(Math.random() * 1e6);

  function newGame(companyName) {
    uid = 1;
    return {
      version: '5.2', companyName: companyName || 'Cômico Edições',
      day: 1, month: 1, year: 2026,
      money: 10000, fans: 0, prestige: 0, popularity: 0, sedeLevel: 0,
      characters: [], employees: [], series: [],
      rivals: DATA.rivals.map((r, i) => ({ ...r, prestige: 22 + i * 4, fans: 9000 + i * 5200, sales: 0, pop: 34 + i * 5 })),
      trend: { genre: 'super', mult: 1.12, months: 6 },
      campaign: null, marketingMonth: '',
      log: [], quests: {}, milestones: [], negativeMonths: 0,
      totalEditions: 0, totalCopies: 0, history: [], started: false, over: false, won: false,
      loan: null,
    };
  }
  function log(st, text) { st.log.unshift({ d: `${st.day}/${st.month}/${st.year}`, text }); st.log = st.log.slice(0, 90); }

  function createCharacter(st, name, archetype, power, genre) {
    const cost = st.characters.length ? 250 : 0;
    if (st.money < cost) return { ok: false, msg: 'Sem caixa: desenvolver personagem custa R$ 250.' };
    let finalName = String(name || '').trim();
    if (!finalName) return { ok: false, msg: 'Dê um nome ao personagem.' };
    if (st.characters.some(c => c.name.toLowerCase() === finalName.toLowerCase())) {
      let n = 2; while (st.characters.some(c => c.name === `${finalName} ${n}`)) n++;
      finalName = `${finalName} ${n}`;
    }
    st.money -= cost;
    const ch = { id: id('char'), name: finalName, archetype, power, genre, pop: 8 };
    st.characters.push(ch);
    log(st, `📜 ${ch.name} nasceu! (${archetype} · ${power})`);
    return { ok: true, char: ch };
  }

  function teamFor(st, role) {
    const pool = st.employees.filter(e => e.role === role);
    return pool.sort((a, b) => b.talent - a.talent)[0] || null;
  }
  function teamQuality(st) {
    const w = teamFor(st, 'writer'), a = teamFor(st, 'artist'), c = teamFor(st, 'colorist'), e = teamFor(st, 'editor');
    const director = 58;
    const parts = [
      [w ? w.talent : director, .32], [a ? a.talent : director - 2, .34],
      [c ? c.talent : 42, .14], [e ? e.talent : director - 6, .20],
    ];
    return parts.reduce((s, [v, wt]) => s + v * wt, 0);
  }
  function teamSpeed(st) {
    const team = st.employees.filter(e => e.role !== 'social');
    if (!team.length) return 0.85;
    return clamp(0.7 + team.reduce((s, e) => s + e.speed, 0) / team.length / 130, 0.75, 1.45);
  }

  function launchSeries(st, title, charId, genre, formatId, periodId) {
    const active = st.series.filter(s => s.status === 'active');
    if (active.length >= sede(st).series) return { ok: false, msg: `Sua sede comporta ${sede(st).series} séries ativas. Cancele uma ou melhore a sede.` };
    const cost = active.length ? 400 : 0;
    if (st.money < cost) return { ok: false, msg: 'Sem caixa: lançar série custa R$ 400.' };
    const ch = st.characters.find(c => c.id === charId);
    if (!ch) return { ok: false, msg: 'Crie um personagem primeiro.' };
    let t = String(title || '').trim() || ch.name;
    if (active.some(s => s.baseTitle.toLowerCase() === t.toLowerCase())) return { ok: false, msg: 'Já existe série ativa com esse título.' };
    st.money -= cost;
    const s = {
      id: id('series'), baseTitle: t, charId, character: ch.name, genreId: genre,
      formatId, periodId, status: 'active', currentIssue: 0, pop: 18,
      production: 0, auto: true, history: [], totalSales: 0, totalProfit: 0,
      lossStreak: 0, atRisk: false, riskSnooze: 0, arcBoost: 0, arcQuality: 0,
      editionsThisMonth: 0, lastCollected: 0, focus: 'arte',
    };
    s.production = Math.max(0, prodNeeded(st, s) - 2); // primeira edição quase pronta: diversão rápida
    st.series.push(s);
    log(st, `🚀 "${t}" foi lançada! Primeira edição em produção.`);
    return { ok: true, series: s };
  }
  function prodNeeded(st, s) {
    return Math.max(1, Math.round(per(s.periodId).prodDays * fmt(s.formatId).prod / teamSpeed(st)));
  }
  function fatigue(s) {
    if (s.currentIssue <= 36) return 1;
    return Math.max(0.62, 1 - (s.currentIssue - 36) * 0.004);
  }
  function demand(st, s, quality) {
    const f = fmt(s.formatId), p = per(s.periodId);
    let potential = (75 + s.pop * 8 + 80 * Math.log10(1 + st.fans) + st.popularity * 3) * (0.55 + quality / 95) * [1,1.08,1.18,1.32,1.5,1.75][st.sedeLevel];
    potential *= f.demand * p.demand;
    potential *= Math.pow(0.72, Math.min(10, s.editionsThisMonth || 0));      // saturação no mês
    potential *= fatigue(s);
    if (st.trend && st.trend.genre === s.genreId) potential *= st.trend.mult;
    if (st.campaign && st.campaign.seriesId === s.id) potential *= st.campaign.mult;
    if (s.arcBoost > 0) potential *= 1.28;
    if (s.focus === 'capa') potential *= 1.14;
    if (s.focus === 'marketing') potential *= 1.10;
    return potential;
  }
  function forecast(st, s) {
    const q = clamp(teamQuality(st) + (s.arcQuality || 0), 5, 99);
    const mid = demand(st, s, q);
    return { low: Math.floor(mid * 0.8), mid: Math.floor(mid), high: Math.floor(mid * 1.2), quality: Math.round(q) };
  }
  function suggestedPrint(st, s) {
    if (s.formatId === 'web') return 0;
    const fc = forecast(st, s);
    return clamp(Math.ceil(fc.mid * 1.08 / 50) * 50, 100, 30000);
  }

  function absDay(st) { return st.year * 372 + st.month * 31 + st.day; }
  function publish(st, seriesId, printRun, rand, opts) {
    rand = rand || Math.random; opts = opts || {};
    const s = st.series.find(x => x.id === seriesId);
    if (!s || s.status !== 'active') return { ok: false, msg: 'Série não está ativa.' };
    const f = fmt(s.formatId);
    const isWeb = f.id === 'web';
    const needed = prodNeeded(st, s);
    const ready = s.production >= needed;
    const sinceLast = s.lastAbsDay == null ? 9999 : absDay(st) - s.lastAbsDay;
    const dueIn = Math.ceil(per(s.periodId).days * 0.8) - sinceLast;
    if (s.currentIssue > 0 && dueIn > 0 && !opts.rush) return { ok: false, msg: `Próxima edição de "${s.baseTitle}" só em ${dueIn} dia(s) (periodicidade ${per(s.periodId).name.toLowerCase()}).`, dueIn };
    let cost = 0;
    if (!isWeb) {
      printRun = parseInt(printRun, 10);
      if (!printRun || printRun <= 0) printRun = suggestedPrint(st, s);
      cost = Math.round(printRun * f.cost);
      if (st.money < cost) return { ok: false, msg: `Imprimir ${printRun.toLocaleString('pt-BR')} custa R$ ${cost.toLocaleString('pt-BR')} e o caixa tem R$ ${Math.round(st.money).toLocaleString('pt-BR')}.` };
    }
    let quality = teamQuality(st) + (s.arcQuality || 0) + (rand() * 10 - 5);
    if (s.focus === 'roteiro') quality += 6;
    if (s.focus === 'arte') quality += 4;
    if (!ready) quality *= 0.8;
    quality = clamp(Math.round(quality), 5, 99);

    let potential = demand(st, s, quality) * (0.85 + rand() * 0.3);
    let sales = isWeb ? Math.floor(Math.min(potential, 5000 + st.fans * 0.55)) : Math.min(printRun, Math.floor(potential));
    const soldOut = !isWeb && sales >= printRun && potential > printRun * 1.05;
    const revenue = Math.round(isWeb ? sales * 0.18 : sales * f.price * 0.55);
    const profit = revenue - cost;
    st.money += profit;
    st.monthIncome = (st.monthIncome || 0) + revenue;
    st.monthPrint = (st.monthPrint || 0) + cost;
    st.monthEditions = (st.monthEditions || 0) + 1;

    const fansGain = Math.floor(sales * f.conv / (1 + st.fans / 70000) * (quality >= 70 ? 1.15 : quality < 45 ? 0.6 : 1));
    st.fans += fansGain;
    const sellThrough = isWeb ? 1 : sales / Math.max(1, printRun);
    let popDelta = 0;
    if (quality >= 66 && sellThrough > 0.6) popDelta = 1;
    if (quality >= 82 && (soldOut || sellThrough > 0.85)) popDelta = 2;
    if (quality < 45 || sellThrough < 0.22) popDelta = -1;
    s.pop = clamp(s.pop + popDelta, 1, 88);
    const ch = st.characters.find(c => c.id === s.charId);
    if (ch) ch.pop = clamp(ch.pop + popDelta, 1, 95);

    s.currentIssue++; s.production = 0; s.lastAbsDay = absDay(st); s.editionsThisMonth = (s.editionsThisMonth || 0) + 1;
    s.totalSales += sales; s.totalProfit += profit;
    s.history.push({ issue: s.currentIssue, quality, sales, tiragem: isWeb ? 0 : printRun, revenue, cost, profit, soldOut });
    st.totalEditions++; st.totalCopies += sales;
    if (s.arcBoost > 0) s.arcBoost--;
    // risco de cancelamento
    if (profit < 0 || sellThrough < 0.35) s.lossStreak++; else s.lossStreak = 0;
    const wasRisk = s.atRisk;
    s.atRisk = s.lossStreak >= 3 && s.currentIssue >= 3;
    if (s.atRisk && !wasRisk) log(st, `⚠️ "${s.baseTitle}" está em risco: ${s.lossStreak} edições fracas seguidas. A banca sugere cancelar ou relançar.`);
    log(st, `📖 "${s.baseTitle}" #${s.currentIssue} nas bancas! Qualidade ${quality} · vendeu ${sales.toLocaleString('pt-BR')}${isWeb ? ' leitores' : ' de ' + printRun.toLocaleString('pt-BR')} · ${profit >= 0 ? 'lucro' : 'prejuízo'} R$ ${Math.abs(profit).toLocaleString('pt-BR')} · +${fansGain.toLocaleString('pt-BR')} fãs${soldOut ? ' · 🔥 ESGOTOU!' : ''}`);
    recalc(st);
    return { ok: true, series: s, quality, sales, printRun: isWeb ? 0 : printRun, revenue, cost, profit, fansGain, soldOut, sellThrough, arcDue: s.currentIssue % 6 === 0 };
  }

  function cancelSeries(st, seriesId, reason) {
    const s = st.series.find(x => x.id === seriesId);
    if (!s || s.status !== 'active') return { ok: false };
    s.status = 'cancelled'; s.auto = false; s.cancelledAt = `${st.month}/${st.year}`;
    const fanLoss = Math.floor(Math.min(st.fans * 0.25, s.pop * s.currentIssue * 1.6));
    st.fans = Math.max(0, st.fans - fanLoss);
    const ch = st.characters.find(c => c.id === s.charId);
    if (ch) ch.pop = clamp(ch.pop - 3, 1, 95);
    log(st, `🚫 "${s.baseTitle}" foi cancelada na edição #${s.currentIssue}${reason ? ' (' + reason + ')' : ''}. ${fanLoss ? `Os fãs sentiram: -${fanLoss.toLocaleString('pt-BR')} fãs.` : 'Quase ninguém percebeu.'} Vaga de série liberada.`);
    recalc(st);
    return { ok: true, series: s, fanLoss };
  }
  function relaunch(st, seriesId) {
    const old = st.series.find(x => x.id === seriesId);
    if (!old || old.status !== 'cancelled') return { ok: false, msg: 'Só série cancelada relança.' };
    const r = launchSeries(st, old.baseTitle + ': Nova Era', old.charId, old.genreId, old.formatId, old.periodId);
    if (r.ok) { r.series.pop = clamp(Math.round(old.pop * 0.65) + 6, 5, 95); log(st, `♻️ Relançamento! "${r.series.baseTitle}" volta com fadiga zerada e fãs antigos de olho.`); }
    return r;
  }
  function collect(st, seriesId) {
    const s = st.series.find(x => x.id === seriesId);
    if (!s || s.currentIssue - (s.lastCollected || 0) < 6) return { ok: false, msg: 'Coletânea precisa de 6 edições desde a última.' };
    const cost = 1200 + s.pop * 30;
    if (st.money < cost) return { ok: false, msg: `Coletânea custa R$ ${cost.toLocaleString('pt-BR')}.` };
    const revenue = Math.round((900 + s.pop * 55 + st.fans * 0.012) * (0.85 + Math.random() * 0.4));
    st.money += revenue - cost; s.lastCollected = s.currentIssue;
    st.fans += Math.floor(s.pop * 4);
    log(st, `📚 Coletânea de "${s.baseTitle}" nas livrarias: receita R$ ${revenue.toLocaleString('pt-BR')}, custo R$ ${cost.toLocaleString('pt-BR')}.`);
    return { ok: true, revenue, cost, profit: revenue - cost };
  }

  function candidates(st, rand) {
    rand = rand || Math.random;
    return [0, 1, 2].map(() => {
      const role = DATA.roles[Math.floor(rand() * DATA.roles.length)];
      const talent = Math.round(38 + rand() * 52);
      return {
        id: id('cand'), name: DATA.firstNames[Math.floor(rand() * DATA.firstNames.length)] + ' ' + DATA.lastNames[Math.floor(rand() * DATA.lastNames.length)],
        role: role.id, talent, speed: Math.round(35 + rand() * 60), ego: Math.round(rand() * 90),
        salary: Math.round((350 + talent * 11 + rand() * 200) / 10) * 10,
      };
    });
  }
  function hire(st, cand) {
    if (st.employees.length >= sede(st).team) return { ok: false, msg: `Sua sede comporta ${sede(st).team} funcionários. Melhore a sede.` };
    if (st.money < cand.salary) return { ok: false, msg: 'Sem caixa pro primeiro salário.' };
    st.money -= cand.salary;
    const emp = { ...cand, id: id('emp'), happy: 70 };
    st.employees.push(emp);
    log(st, `📌 ${emp.name} entrou pra equipe (${(DATA.roles.find(r => r.id === emp.role) || {}).name}, talento ${emp.talent}).`);
    return { ok: true, emp };
  }
  function fire(st, empId) {
    const e = st.employees.find(x => x.id === empId);
    if (!e) return { ok: false };
    st.employees = st.employees.filter(x => x.id !== empId);
    log(st, `👋 ${e.name} saiu da editora.`);
    return { ok: true };
  }

  const MARKETING = [
    { id:'cartaz',  name:'Cartaz nas bancas',   icon:'🪧', base:300,  desc:'Fãs novos da vizinhança. Simples e honesto.' },
    { id:'social',  name:'Post que viraliza?',  icon:'📱', base:700,  desc:'Post nas redes. Social Media na equipe multiplica.' },
    { id:'anuncio', name:'Anúncio da série',    icon:'💻', base:2500, desc:'+35% de demanda numa série por 2 meses.', series:true, mult:1.35, months:2 },
    { id:'impresso',name:'Campanha impressa',   icon:'📰', base:8000, desc:'+70% de demanda numa série por 3 meses. Exige sede melhor ou Social Media.', series:true, mult:1.70, months:3, gate:true },
  ];
  function marketingCost(st, action) { return Math.round(action.base * (1 + st.fans / 90000) / 50) * 50; }
  function doMarketing(st, actionId, seriesId, rand) {
    rand = rand || Math.random;
    const action = MARKETING.find(a => a.id === actionId);
    if (!action) return { ok: false };
    const key = `${st.year}-${st.month}`;
    if (st.marketingMonth === key) return { ok: false, msg: 'Uma ação de marketing por mês. Mês que vem tem mais.' };
    const social = teamFor(st, 'social');
    if (action.gate && st.sedeLevel < 2 && !social) return { ok: false, msg: 'Campanha impressa exige sala comercial ou um Social Media.' };
    const cost = marketingCost(st, action);
    if (st.money < cost) return { ok: false, msg: `Precisa de R$ ${cost.toLocaleString('pt-BR')}.` };
    st.money -= cost; st.marketingMonth = key;
    if (action.series) {
      const s = st.series.find(x => x.id === seriesId && x.status === 'active');
      if (!s) { st.money += cost; st.marketingMonth = ''; return { ok: false, msg: 'Escolha uma série ativa.' }; }
      st.campaign = { seriesId: s.id, mult: action.mult * (social ? 1 + social.talent / 400 : 1), months: action.months, name: action.name };
      log(st, `📣 ${action.name} de "${s.baseTitle}" no ar por ${action.months} meses (-R$ ${cost.toLocaleString('pt-BR')}).`);
      return { ok: true, cost };
    }
    let gain = action.id === 'cartaz' ? 90 + st.popularity * 3 : 160 + (social ? social.talent * 3.5 : 40);
    let viral = false;
    if (action.id === 'social' && rand() < (social ? social.talent / 320 : 0.05)) { gain *= 3; viral = true; }
    gain = Math.floor(gain * (0.85 + rand() * 0.4) / (1 + st.fans / 90000));
    st.fans += gain;
    log(st, `${viral ? '⭐ VIRAL! ' : '📣 '}${action.name}: +${gain.toLocaleString('pt-BR')} fãs (-R$ ${cost.toLocaleString('pt-BR')}).`);
    return { ok: true, cost, gain, viral };
  }

  function recalc(st) {
    const topChars = [...st.characters].sort((a, b) => b.pop - a.pop).slice(0, 3);
    const ip = topChars.length ? topChars.reduce((s, c) => s + c.pop, 0) / topChars.length : 0;
    const recent = st.series.filter(s => s.history.length).map(s => s.history[s.history.length - 1].quality);
    const qual = recent.length ? recent.reduce((a, b) => a + b, 0) / recent.length : 0;
    const brand = 9 * Math.log10(1 + st.fans);
    st.prestige = clamp(Math.round((ip + qual + sede(st).prestige + brand) / 4), 0, 99);
    const topSeries = st.series.filter(s => s.status === 'active').sort((a, b) => b.pop - a.pop).slice(0, 3);
    const sp = topSeries.length ? topSeries.reduce((s, x) => s + x.pop, 0) / topSeries.length : 0;
    st.popularity = clamp(Math.round(sp * 0.72 + Math.min(28, st.fans / 1800)), 0, 99);
    return st;
  }
  function ranking(st) {
    const rows = st.rivals.map(r => ({ name: r.name, color: r.color, title: r.title, prestige: Math.round(r.prestige), fans: Math.round(r.fans), sales: Math.round(r.sales), you: false }));
    rows.push({ name: st.companyName, color: '#ffd60a', title: (st.series.find(s => s.status === 'active') || {}).baseTitle || '—', prestige: st.prestige, fans: Math.round(st.fans), sales: st.monthCopies || 0, you: true });
    return rows.sort((a, b) => (b.prestige * 1000 + b.fans / 60) - (a.prestige * 1000 + a.fans / 60));
  }

  function monthlyClose(st, rand) {
    rand = rand || Math.random;
    const salaries = st.employees.reduce((s, e) => s + e.salary, 0);
    const upkeep = sede(st).upkeep;
    let loanPay = 0;
    if (st.loan) { loanPay = st.loan.monthly; st.loan.left--; if (st.loan.left <= 0) { st.loan = null; log(st, '🎉 Empréstimo quitado!'); } }
    st.money -= salaries + upkeep + loanPay;
    // fãs: churn
    const published = (st.monthEditions || 0) > 0;
    const churnRate = published ? 0.022 : 0.04;
    const churn = Math.floor(st.fans * churnRate);
    st.fans = Math.max(0, st.fans - churn);
    // rivais se mexem
    st.rivals.forEach(r => {
      r.sales = Math.max(200, (r.sales || 1500) * (0.9 + rand() * 0.25) + r.pop * 14);
      r.fans = Math.max(0, r.fans * 0.985 + r.sales * 0.16);
      r.prestige = clamp(r.prestige + (rand() * 1.9 - 0.95), 8, 76);
      r.pop = clamp(r.pop + (rand() * 3 - 1.4), 10, 92);
    });
    // tendência gira
    if (st.trend) { st.trend.months--; if (st.trend.months <= 0) {
      const g = DATA.genres[Math.floor(rand() * DATA.genres.length)];
      st.trend = { genre: g.id, mult: rand() > .35 ? 1.14 : 0.86, months: 5 + Math.floor(rand() * 5) };
      log(st, `📈 Tendência: ${g.name} ${st.trend.mult > 1 ? 'em alta (+14% demanda)' : 'em baixa (-14% demanda)'} pelos próximos meses.`);
    } }
    if (st.campaign) { st.campaign.months--; if (st.campaign.months <= 0) { log(st, `📣 Campanha "${st.campaign.name}" terminou.`); st.campaign = null; } }
    st.series.forEach(s => { s.editionsThisMonth = 0; });
    log(st, `🧾 Fechamento: receita R$ ${(st.monthIncome || 0).toLocaleString('pt-BR')} · impressão R$ ${(st.monthPrint || 0).toLocaleString('pt-BR')} · salários R$ ${salaries.toLocaleString('pt-BR')} · sede R$ ${upkeep.toLocaleString('pt-BR')}${loanPay ? ' · empréstimo R$ ' + loanPay.toLocaleString('pt-BR') : ''} · fãs -${churn.toLocaleString('pt-BR')} (churn) · caixa R$ ${Math.round(st.money).toLocaleString('pt-BR')}`);
    st.history.unshift({ period: `${st.month}/${st.year}`, income: st.monthIncome || 0, expenses: (st.monthPrint || 0) + salaries + upkeep + loanPay, balance: Math.round(st.money), fans: Math.round(st.fans) });
    st.history = st.history.slice(0, 24);
    st.monthIncome = 0; st.monthPrint = 0; st.monthEditions = 0; st.monthCopies = 0;
    if (st.money < 0) {
      st.negativeMonths++;
      log(st, `🚨 Caixa negativo há ${st.negativeMonths} ${st.negativeMonths === 1 ? 'mês' : 'meses'}. ${st.negativeMonths >= 3 ? '' : 'Publique, cancele série fraca ou pegue empréstimo na Editora.'}`);
      if (st.negativeMonths === 2 && st.employees.length) {
        const victim = [...st.employees].sort((a, b) => b.salary - a.salary)[0];
        st.employees = st.employees.filter(e => e.id !== victim.id);
        log(st, `💔 ${victim.name} pediu demissão por falta de pagamento.`);
      }
      if (st.negativeMonths >= 3 || st.money < -15000) st.over = true;
    } else st.negativeMonths = 0;
    recalc(st);
    const rank = ranking(st).findIndex(r => r.you) + 1;
    if (!st.won && st.prestige >= 60 && st.fans >= 40000 && rank === 1) st.won = true;
    return { salaries, upkeep, churn, rank };
  }

  function nextDay(st, rand) {
    rand = rand || Math.random;
    if (st.over) return [];
    const events = [];
    st.day++;
    st.series.filter(s => s.status === 'active').forEach(s => {
      s.production++;
      if (s.auto && s.currentIssue > 0 && s.production >= prodNeeded(st, s)) {
        const run = suggestedPrint(st, s);
        const cost = run * fmt(s.formatId).cost;
        if (st.money - cost >= 400) {
          const r = publish(st, s.id, run, rand);
          if (r.ok) events.push({ type: 'autoPublish', result: r });
        }
      }
    });
    if (st.day > 30) {
      st.day = 1; st.month++;
      if (st.month > 12) { st.month = 1; st.year++; }
      const close = monthlyClose(st, rand);
      events.push({ type: 'month', close });
    }
    return events;
  }

  const QUESTS = [
    { id:'char',   text:'Crie seu primeiro personagem', reward:0,    test: st => st.characters.length >= 1 },
    { id:'series', text:'Lance sua primeira série',     reward:150,  test: st => st.series.length >= 1 },
    { id:'pub1',   text:'Publique a edição #1',         reward:250,  test: st => st.totalEditions >= 1 },
    { id:'fans1k', text:'Alcance 1.000 fãs',            reward:400,  test: st => st.fans >= 1000 },
    { id:'hire',   text:'Contrate seu primeiro funcionário', reward:300, test: st => st.employees.length >= 1 },
    { id:'pub6',   text:'Publique 6 edições',           reward:700, test: st => st.totalEditions >= 6 },
    { id:'fans10k',text:'Alcance 10.000 fãs',           reward:2000, test: st => st.fans >= 10000 },
    { id:'sede',   text:'Melhore sua sede',             reward:700, test: st => st.sedeLevel >= 1 },
    { id:'series3',text:'Tenha 3 séries ativas',        reward:2500, test: st => st.series.filter(s => s.status === 'active').length >= 3 },
    { id:'fans50k',text:'Alcance 50.000 fãs',           reward:7000,test: st => st.fans >= 50000 },
  ];
  function checkQuests(st) {
    const done = [];
    QUESTS.forEach(q => {
      if (!st.quests[q.id] && q.test(st)) {
        st.quests[q.id] = true;
        if (q.reward) st.money += q.reward;
        log(st, `🎯 Meta cumprida: ${q.text}${q.reward ? ` (+R$ ${q.reward.toLocaleString('pt-BR')} de patrocínio)` : ''}`);
        done.push(q);
      }
    });
    return done;
  }

  return { absDay, newGame, log, createCharacter, launchSeries, prodNeeded, forecast, suggestedPrint, publish,
           cancelSeries, relaunch, collect, candidates, hire, fire, MARKETING, marketingCost, doMarketing,
           recalc, ranking, monthlyClose, nextDay, QUESTS, checkQuests, fmt, per, sede, clamp };
})();
if (typeof module !== 'undefined') module.exports = Core;
