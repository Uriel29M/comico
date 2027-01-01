/* ==========================================================
   CÔMICO 5.1 — Correções de economia, balanceamento e bugs
   Carregado por último: sobrescreve as funções quebradas
   mantendo a estrutura e a identidade do jogo original.
   ========================================================== */
(function () {
    'use strict';
    const BRL = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const daysOf = t => (t.year * 372) + (t.month * 31) + t.day;

    /* ---------- Som (WebAudio, sem arquivos) ---------- */
    let audioCtx = null, soundOn = localStorage.getItem('comico-sound') !== 'off';
    function beep(freq, dur, type, gain, when) {
        if (!soundOn) return;
        try {
            audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
            const o = audioCtx.createOscillator(), g = audioCtx.createGain();
            o.type = type || 'sine'; o.frequency.value = freq;
            g.gain.setValueAtTime(gain || 0.06, audioCtx.currentTime + (when || 0));
            g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (when || 0) + dur);
            o.connect(g).connect(audioCtx.destination);
            o.start(audioCtx.currentTime + (when || 0)); o.stop(audioCtx.currentTime + (when || 0) + dur);
        } catch (e) { /* sem som, sem erro */ }
    }
    const sfx = {
        publish: () => { beep(660, .12, 'triangle', .07); beep(880, .16, 'triangle', .07, .09); beep(1320, .2, 'sine', .05, .18); },
        cash: () => { beep(1568, .09, 'square', .03); beep(2093, .14, 'square', .03, .07); },
        bad: () => beep(196, .3, 'sawtooth', .05),
        click: () => beep(520, .05, 'sine', .025)
    };
    window.ComicoSfx = sfx;

    /* ---------- Saneamento de save antigo / NaN ---------- */
    function sanitize() {
        const c = Game.company; if (!c) return;
        const num = (v, d) => (typeof v === 'number' && isFinite(v)) ? v : d;
        c.money = num(c.money, 10000);
        c.prestige = clamp(num(c.prestige, 0), 0, 99);
        c.popularity = clamp(num(c.popularity, 0), 0, 99);
        c.fans = Math.max(0, num(c.fans, 0));
        c.employees = Array.isArray(c.employees) ? c.employees : [];
        c.characters = Array.isArray(c.characters) ? c.characters : [];
        c.ongoingSeries = Array.isArray(c.ongoingSeries) ? c.ongoingSeries : [];
        c.monthIncome = num(c.monthIncome, 0); c.monthPrintCost = num(c.monthPrintCost, 0);
        c.monthEditions = num(c.monthEditions, 0); c.monthCopies = num(c.monthCopies, 0);
        c.negativeMonths = num(c.negativeMonths, 0);
        c.milestones = Array.isArray(c.milestones) ? c.milestones : [];
        // Diretor não é um deus 9/10 em tudo: vira um profissional bom (6-7)
        const dir = c.employees.find(e => e.isDirector);
        if (dir && dir.stats && dir.stats.escrita >= 9 && !c._directorBalanced) {
            Object.assign(dir.stats, { creativity: 7, productivity: 7, discipline: 6, leadership: 7, ego: 4, relationship: 7, escrita: 7, desenho: 6, coloracao: 6 });
            if (dir.baseStats) Object.assign(dir.baseStats, dir.stats);
            c._directorBalanced = true;
        }
        c.employees.forEach(e => { e.salary = Math.max(0, num(e.salary, 0)); if (e.experience != null) e.experience = Math.max(0, e.experience); });
        c.ongoingSeries.forEach(s => {
            s.popularity = clamp(num(s.popularity, 10), 0, 99);
            s.currentIssue = Math.max(0, num(s.currentIssue, 0));
            s.history = Array.isArray(s.history) ? s.history : [];
            if (s.production == null) s.production = 999; // séries antigas: edição pronta
        });
        // totais reais (Editora mostrava 0)
        c.totalEditions = c.ongoingSeries.reduce((a, s) => a + s.history.length, 0);
        c.totalCopies = c.ongoingSeries.reduce((a, s) => a + s.history.reduce((x, h) => x + (h.sales || 0), 0), 0);
    }

    /* ---------- Qualidade coerente (atributos são 0-10) ---------- */
    ComicsManager._calculateIssueQuality = function (series, team) {
        const getEmp = id => Game.company.employees.find(e => e.id === id);
        const stat = (emp, k) => { if (!emp || !emp.stats) return null; const v = emp.stats[k] || 0; return clamp(v > 10 ? v : v * 10, 0, 100); }; // funcionários 0-99, diretor 0-10
        const writer = getEmp(team.writerId), artist = getEmp(team.artistId),
              inker = getEmp(team.inkerId), colorist = getEmp(team.coloristId),
              cover = getEmp(team.coverArtistId), editor = getEmp(team.editorId);
        const avg = (...vals) => { const v = vals.filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 35; };
        const plot = avg(stat(writer, 'escrita'), stat(writer, 'creativity'));
        const dialogue = avg(stat(writer, 'escrita'), stat(writer, 'relationship'));
        const art = avg(stat(artist, 'desenho'), stat(artist, 'creativity'));
        const inking = inker ? avg(stat(inker, 'desenho'), stat(inker, 'discipline')) : art * 0.85;
        // Sem colorista = preto e branco assumido, não "50 grátis"
        const colors = colorist ? avg(stat(colorist, 'coloracao'), stat(colorist, 'creativity')) : Math.round(art * 0.55);
        const coverScore = cover ? avg(stat(cover, 'desenho'), stat(cover, 'creativity')) : art * 0.8;
        const editing = editor ? avg(stat(editor, 'discipline'), stat(editor, 'creativity')) : 40;
        const layout = avg(stat(editor, 'creativity'), stat(artist, 'creativity'));
        // Equipe completa e dedicada rende mais que uma pessoa fazendo tudo
        const distinct = new Set([team.writerId, team.artistId, team.editorId, team.coverArtistId].filter(Boolean)).size;
        const teamBonus = (distinct - 1) * 2;
        const final = plot * .2 + dialogue * .1 + art * .2 + inking * .1 + colors * .1 +
                      coverScore * .1 + editing * .1 + layout * .1 + teamBonus + (Math.random() * 8 - 4);
        return {
            finalQuality: clamp(Math.round(final), 5, 99),
            qualityScores: { plot: Math.round(plot), dialogue: Math.round(dialogue), art: Math.round(art),
                inking: Math.round(inking), colors: Math.round(colors), cover: Math.round(coverScore),
                editing: Math.round(editing), layout: Math.round(layout), synergy: teamBonus, genreAffinity: 0 }
        };
    };

    /* ---------- Produção: edição leva dias, não é instantânea ---------- */
    const PRODUCTION_DAYS = { daily: 1, weekly: 5, monthly: 14, 'semi-annually': 60, annually: 120 };
    function productionNeeded(series) { return PRODUCTION_DAYS[series.periodicityId] || 14; }
    ComicsManager.productionNeeded = productionNeeded;
    ComicsManager.suggestedPrintRun = function (series) {
        const last = series.history && series.history[series.history.length - 1];
        if (last && last.sales > 0) return clamp(Math.ceil(last.sales * 1.15 / 50) * 50, 200, 20000);
        return 650; // tiragem inicial sensata, não 5.000
    };

    /* ---------- Publicar: receita ENTRA no caixa ---------- */
    ComicsManager.publishPlayerIssue = function (seriesId, printRun, opts) {
        opts = opts || {};
        const c = Game.company;
        const series = c.ongoingSeries.find(s => s.id === seriesId);
        if (!series || series.status !== 'active' || series.isOutsourced) return false;
        const format = this.getFormatById(series.formatId); if (!format) return false;
        const isWeb = format.id === 'webcomic';
        const team = series.creativeTeam || {};
        const getEmp = id => c.employees.find(e => e.id === id);
        if (!getEmp(team.writerId) || !getEmp(team.artistId)) {
            if (!opts.silent) UIPages.openInfoModal('Equipe incompleta', 'A série precisa de roteirista e desenhista alocados para publicar.');
            return false;
        }
        // Produção
        const needed = productionNeeded(series);
        const ready = (series.production || 0) >= needed;
        if (!ready && !opts.rush) {
            if (!opts.silent) UIPages.openInfoModal('Em produção',
                `A edição #${series.currentIssue + 1} de "${series.baseTitle}" ainda está sendo produzida: ${Math.floor(series.production || 0)}/${needed} dias. Avance o tempo ou publique apressado pelo botão da série (qualidade -20%).`);
            return false;
        }
        let printingCost = 0;
        if (!isWeb) {
            printRun = parseInt(printRun, 10);
            if (isNaN(printRun) || printRun <= 0) printRun = this.suggestedPrintRun(series);
            printingCost = Math.round(printRun * format.cost);
            if (c.money < printingCost) {
                if (!opts.silent) UIPages.openInfoModal('Dinheiro insuficiente',
                    `Imprimir ${printRun.toLocaleString('pt-BR')} cópias custa ${BRL(printingCost)} e o caixa tem ${BRL(c.money)}. Reduza a tiragem.`);
                return false;
            }
        }
        const { finalQuality, qualityScores } = this._calculateIssueQuality(series, team);
        let quality = finalQuality;
        if (!ready) quality = Math.max(5, Math.floor(quality * 0.8));

        // Demanda: qualidade e popularidade mandam; preço alto espanta
        let potential = 120 + series.popularity * 30 + (c.fans / 30) + quality * 4 + c.popularity * 8;
        if (typeof TrendsManager !== 'undefined') {
            potential *= TrendsManager.getGenreMultiplier(series.genreId) || 1;
            potential *= TrendsManager.getGlobalMultiplier() || 1;
        }
        potential *= 0.85 + Math.random() * 0.3;
        const sales = isWeb ? Math.floor(potential * 2.2) : Math.min(printRun, Math.floor(potential));
        const soldOut = !isWeb && sales >= printRun && potential > printRun;
        // Banca/distribuidora fica com 45%; webcomic monetiza por anúncio
        const revenue = Math.round(isWeb ? sales * 0.35 : sales * format.price * 0.55);
        const profit = revenue - printingCost;

        c.money += profit;                       // <-- o conserto central
        c.monthIncome = (c.monthIncome || 0) + revenue;
        c.monthPrintCost = (c.monthPrintCost || 0) + printingCost;
        c.monthEditions = (c.monthEditions || 0) + 1;
        c.monthCopies = (c.monthCopies || 0) + sales;
        c.totalEditions = (c.totalEditions || 0) + 1;
        c.totalCopies = (c.totalCopies || 0) + sales;

        const fansGain = Math.floor(sales * (quality >= 70 ? 0.65 : 0.45));
        c.fans += fansGain;
        const popGain = (quality >= 75 ? 3 : quality >= 55 ? 2 : 1) + (soldOut ? 2 : 0);
        series.popularity = clamp(series.popularity + popGain, 0, 99);
        const char = c.characters.find(ch => ch.name === series.character || ch.id === series.characterId);
        if (char) char.popularity = clamp((char.popularity || 0) + popGain, 0, 99);

        series.currentIssue++;
        series.production = 0;
        series.lastPublishedDate = { ...Game.time };
        series.isLate = false;
        series.history = series.history || [];
        series.history.push({ issue: series.currentIssue, quality, sales, tiragem: isWeb ? 0 : printRun,
            revenue, cost: printingCost, profit, netRevenue: profit, isSoldOut: soldOut, qualityScores });
        series.totalSales = (series.totalSales || 0) + sales;
        c.lastPublicationDate = { ...Game.time };

        Game.log(`📖 "${series.baseTitle}" #${series.currentIssue} nas bancas! Qualidade ${quality}, vendeu ${sales.toLocaleString('pt-BR')}${isWeb ? ' leitores' : ' de ' + printRun.toLocaleString('pt-BR')} · Receita ${BRL(revenue)} · ${profit >= 0 ? 'Lucro' : 'Prejuízo'} ${BRL(profit)} · +${fansGain} fãs${soldOut ? ' · 🔥 ESGOTOU!' : ''}`);
        if (profit > 0) sfx.cash(); else sfx.publish();
        checkMilestones();
        if (typeof UI !== 'undefined') UI.refresh();
        return true;
    };

    /* ---------- Coletânea também credita receita ---------- */
    const _origCollected = ComicsManager.createCollectedEdition;
    if (_origCollected) ComicsManager.createCollectedEdition = function (seriesId, title, printRun) {
        const before = Game.company.money;
        const ok = _origCollected.call(this, seriesId, title, printRun);
        if (ok) { // original só debitava custo; devolve receita estimada da venda registrada
            const s = Game.company.ongoingSeries.find(x => x.id === seriesId);
            const last = s && s.history[s.history.length - 1];
            if (last && last.revenue) Game.company.money += last.revenue;
        }
        return ok;
    };

    /* ---------- Fechamento mensal de verdade ---------- */
    EconomyManager.calculateMonthlyTotals = function () {
        const c = Game.company;
        const salaries = c.employees.filter(e => !e.isDirector && !e.isFreelancer)
            .reduce((a, e) => a + (e.salary || 0), 0);
        const upkeep = this.calculateMonthlyUpkeep();
        const loan = c.loan ? c.loan.monthlyPayment : 0;
        // Receita estimada = último mês real de vendas (não mais R$ 0 eterno)
        const income = c.lastMonthIncome != null ? c.lastMonthIncome : (c.monthIncome || 0);
        return { income, expenses: salaries + upkeep + loan, salaries, upkeep, loan,
                 net: income - salaries - upkeep - loan };
    };
    EconomyManager.processMonthlyClose = function () {
        const c = Game.company;
        const salariesList = c.employees.filter(e => !e.isDirector && !e.isFreelancer && (e.salary || 0) > 0);
        const salaries = salariesList.reduce((a, e) => a + e.salary, 0);
        const upkeep = Math.round(this.calculateMonthlyUpkeep());
        let loanPay = 0;
        if (c.loan) {
            loanPay = c.loan.monthlyPayment;
            c.loan.remainingPayments--;
            if (c.loan.remainingPayments <= 0) { c.loan = null; Game.log('🎉 Empréstimo quitado!'); }
        }
        const passive = (typeof StudioManager !== 'undefined' && StudioManager.studioHasFeature && StudioManager.studioHasFeature('loja_fisica')) ? 5000 : 0;
        const income = (c.monthIncome || 0) + passive;
        const expenses = salaries + upkeep + loanPay + (c.monthPrintCost || 0);
        c.money += passive - salaries - upkeep - loanPay;
        salariesList.forEach(e => { e.monthsOwed = 0; }); // salário pago no fechamento, sem dívida dupla
        Game.log(`🧾 Fechamento do mês: receita ${BRL(income)} · salários ${BRL(salaries)} · sede ${BRL(upkeep)}${loanPay ? ' · empréstimo ' + BRL(loanPay) : ''} · impressão ${BRL(c.monthPrintCost || 0)} · ${c.monthEditions || 0} edições, ${(c.monthCopies || 0).toLocaleString('pt-BR')} cópias vendidas · Caixa ${BRL(c.money)}`);
        this.finances.history.unshift({ period: `${Game.time.month}/${Game.time.year}`, income, expenses,
            net: income - expenses, balanceAfter: c.money });
        this.finances.history = this.finances.history.slice(0, 12);
        this.finances.currentBalance = c.money;
        c.lastMonthIncome = c.monthIncome || 0;
        c.monthIncome = 0; c.monthPrintCost = 0; c.monthEditions = 0; c.monthCopies = 0;

        // Atraso/falência com consequência
        if (c.money < 0) {
            c.negativeMonths = (c.negativeMonths || 0) + 1;
            sfx.bad();
            Game.log(`🚨 Caixa negativo (${BRL(c.money)}) há ${c.negativeMonths} ${c.negativeMonths === 1 ? 'mês' : 'meses'}. ${c.negativeMonths >= 2 ? 'A equipe está perdendo a paciência!' : 'Publique, corte custos ou pegue empréstimo.'}`);
            if (c.negativeMonths >= 2) {
                const victim = salariesList.sort((a, b) => b.salary - a.salary)[0];
                if (victim) {
                    c.employees = c.employees.filter(e => e.id !== victim.id);
                    Game.log(`💔 ${victim.name} pediu demissão por falta de pagamento.`);
                }
            }
            if (c.negativeMonths >= 3 || c.money < -15000) return gameOver();
        } else c.negativeMonths = 0;
        maybeChoiceEvent();
        checkMilestones();
        try { localStorage.setItem('comico_save_v2', JSON.stringify({time:Game.time,company:c,logs:Game.logs})); } catch(e){}
    };

    function gameOver() {
        Game.isOver = true; sfx.bad();
        const d = document.createElement('div');
        d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:999;display:flex;align-items:center;justify-content:center';
        d.innerHTML = `<div style="background:#1d1d22;color:#fff;padding:32px;border-radius:14px;max-width:440px;text-align:center;border:2px solid #e63946">
            <h1 style="margin:0 0 8px">💸 FALÊNCIA</h1>
            <p>A ${Game.company.name} fechou as portas com ${BRL(Game.company.money)} no caixa, ${(Game.company.fans||0).toLocaleString('pt-BR')} fãs e ${Game.company.totalEditions||0} edições publicadas. Quadrinhos é amor, mas a gráfica cobra.</p>
            <button id="btnRestart" style="background:#ffd60a;border:0;padding:12px 22px;border-radius:8px;font-weight:700;cursor:pointer">Fundar outra editora</button></div>`;
        document.body.appendChild(d);
        d.querySelector('#btnRestart').onclick = () => { localStorage.removeItem('comico_save_v2'); location.reload(); };
    }

    /* ---------- Objetivo / marcos ---------- */
    const MILESTONES = [
        { id: 'fans1k', test: c => c.fans >= 1000, msg: '🎉 1.000 fãs! A banca da esquina já sabe seu nome.', bonus: 500 },
        { id: 'fans10k', test: c => c.fans >= 10000, msg: '🔥 10.000 fãs! Fila em lançamento e gente pedindo versus.', bonus: 3000 },
        { id: 'prest25', test: c => c.prestige >= 25, msg: '⭐ Prestígio 25: a crítica começou a levar a editora a sério.', bonus: 2000 },
        { id: 'prest50', test: c => c.prestige >= 50, msg: '🏆 Prestígio 50: editora respeitada no país inteiro.', bonus: 8000 },
        { id: 'win', test: c => c.prestige >= 60 && c.fans >= 25000, msg: '👑 VOCÊ VENCEU: maior editora de quadrinhos do país! Continue jogando pelo império.', bonus: 20000 }
    ];
    function checkMilestones() {
        const c = Game.company; c.milestones = c.milestones || [];
        MILESTONES.forEach(m => {
            if (!c.milestones.includes(m.id) && m.test(c)) {
                c.milestones.push(m.id); c.money += m.bonus;
                Game.log(`${m.msg} (+${BRL(m.bonus)} de patrocínio)`);
                sfx.publish();
            }
        });
    }
    window.ComicoObjective = () => {
        const c = Game.company;
        return `Objetivo: virar a maior editora do país — Prestígio 60 (atual ${c.prestige}) e 25.000 fãs (atual ${(c.fans||0).toLocaleString('pt-BR')}). Caixa negativo por 3 meses = falência.`;
    };

    /* ---------- Eventos com escolha (mensal, arcade) ---------- */
    const CHOICE_EVENTS = [
        { title: '📱 Viral no celular', text: 'Um painel da sua revista viralizou. Um patrocinador oferece impulsionar.',
          a: ['Impulsionar (R$ 800)', c => { if (c.money < 800) return 'Sem caixa pra impulsionar.'; c.money -= 800; c.fans += 900; return '+900 fãs!'; }],
          b: ['Deixar rolar', c => { c.fans += 250; return '+250 fãs no orgânico.'; }] },
        { title: '🎨 Concorrente de olho no seu artista', text: 'Uma editora rival fez proposta pro seu desenhista mais bem pago.',
          a: ['Cobrir a proposta (R$ 1.200)', c => { if (c.money < 1200) return 'Sem caixa. Ele ficou, mas de cara feia.'; c.money -= 1200; return 'Ele ficou. Lealdade comprada.'; }],
          b: ['Deixar ir', c => { c.popularity = Math.max(0, c.popularity - 2); return 'A equipe sentiu. Popularidade -2.'; }] },
        { title: '🗞️ Papel mais caro', text: 'A gráfica avisou: papel subiu. Dá pra estocar agora.',
          a: ['Estocar papel (R$ 1.000)', c => { if (c.money < 1000) return 'Sem caixa pra estocar.'; c.money -= 1000; c.fans += 100; return 'Estoque garantido e gráfica amiga (+100 fãs da equipe).'; }],
          b: ['Segurar o caixa', c => { c.money -= 400; return 'Pagou o reajuste na marra: -R$ 400.'; }] },
        { title: '🎪 Evento de quadrinhos', text: 'Vai ter feira de quadrinhos na cidade. Mesa de artista custa, mas vende.',
          a: ['Montar mesa (R$ 600)', c => { if (c.money < 600) return 'Sem caixa pra mesa.'; c.money -= 600; const g = 500 + Math.floor(Math.random() * 900); c.fans += g; return `Mesa lotada: +${g} fãs!`; }],
          b: ['Ficar na editora', c => 'Mês tranquilo, sem gasto.'] },
        { title: '⚖️ Polêmica na revista', text: 'Um quadro gerou polêmica nas redes. O barulho pode virar venda ou processo.',
          a: ['Dobrar a aposta', c => { if (Math.random() < 0.6) { c.fans += 700; return 'O barulho vendeu: +700 fãs!'; } c.money -= 900; return 'Virou processo: -R$ 900.'; }],
          b: ['Pedir desculpas', c => { c.fans = Math.max(0, c.fans - 150); return 'Poeira baixou, -150 fãs.'; }] }
    ];
    function maybeChoiceEvent() {
        if (Game.isOver || Math.random() > 0.5) return;
        if (!Game.company.ongoingSeries.some(s => s.history && s.history.length)) return;
        const ev = CHOICE_EVENTS[Math.floor(Math.random() * CHOICE_EVENTS.length)];
        const d = document.createElement('div');
        d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:998;display:flex;align-items:center;justify-content:center';
        d.innerHTML = `<div style="background:#1d1d22;color:#fff;padding:26px;border-radius:14px;max-width:440px;border:2px solid #ffd60a">
            <h2 style="margin:0 0 8px">${ev.title}</h2><p>${ev.text}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button data-k="a" style="flex:1;background:#ffd60a;border:0;padding:11px;border-radius:8px;font-weight:700;cursor:pointer">${ev.a[0]}</button>
            <button data-k="b" style="flex:1;background:#333;color:#fff;border:1px solid #555;padding:11px;border-radius:8px;cursor:pointer">${ev.b[0]}</button></div></div>`;
        document.body.appendChild(d);
        d.querySelectorAll('button').forEach(btn => btn.onclick = () => {
            const result = ev[btn.dataset.k][1](Game.company);
            Game.log(`${ev.title} — ${result}`); sfx.click();
            d.remove(); if (typeof UI !== 'undefined') UI.refresh();
        });
    }

    /* ---------- Dia a dia: produção + publicação automática sensata ---------- */
    const _nextDay = Game.nextDay.bind(Game);
    Game.nextDay = function (silent) {
        _nextDay(silent);
        if (Game.isOver) return;
        const c = Game.company;
        (c.ongoingSeries || []).filter(s => s.status === 'active' && !s.isOutsourced).forEach(series => {
            series.production = (series.production || 0) + 1;
            const needed = productionNeeded(series);
            const per = ComicsManager.getPeriodicityById(series.periodicityId);
            const sinceLast = series.lastPublishedDate ? daysOf(Game.time) - daysOf(series.lastPublishedDate) : 999;
            const due = sinceLast >= (per ? per.days : 30);
            // Automática: pronta + no prazo + caixa aguenta mantendo reserva. 1 edição por período.
            if (series.autoPublish !== false && series.production >= needed && due && series.currentIssue > 0) {
                const format = ComicsManager.getFormatById(series.formatId);
                const run = ComicsManager.suggestedPrintRun(series);
                const cost = format ? run * format.cost : 0;
                if (c.money - cost >= 500) {
                    Game.log(`🤖 Publicação automática de "${series.baseTitle}" (tiragem ${run.toLocaleString('pt-BR')}).`);
                    ComicsManager.publishPlayerIssue(series.id, run, { silent: true });
                } else if (!series._warnedNoCash) {
                    series._warnedNoCash = true;
                    Game.log(`⚠️ "${series.baseTitle}" está pronta, mas o caixa não aguenta imprimir mantendo reserva. Publique manualmente com tiragem menor.`);
                }
            }
            if (series.production >= needed) series._warnedNoCash = series._warnedNoCash && false;
        });
    };
    // Assistente não publica mais em excesso: quem manda é o calendário da série
    if (typeof AssistantManager !== 'undefined') AssistantManager.autoPublish = function () { return false; };

    /* ---------- Log sem inundação de concorrentes ---------- */
    const _log = Game.log.bind(Game);
    let rivalLogCount = 0, rivalLogDay = '';
    Game.log = function (text) {
        const today = `${Game.time.day}/${Game.time.month}/${Game.time.year}`;
        if (today !== rivalLogDay) { rivalLogDay = today; rivalLogCount = 0; }
        const isRival = /concorrente|rival|editora (rival|concorrente)/i.test(text) && !/você|sua editora/i.test(text);
        if (isRival && ++rivalLogCount > 2) return; // no máximo 2 notícias de rival por dia
        _log(text);
    };

    /* ---------- Hack vira cheat discreto com confirmação ---------- */
    const _hack = Game.applyHack && Game.applyHack.bind(Game);
    if (_hack) Game.applyHack = function () {
        if (confirm('Cheat de teste: isso quebra o balanceamento da partida. Usar mesmo assim?')) _hack();
    };



    /* ---------- Criar personagem/série custa (1º personagem grátis) ---------- */
    window.ComicoAddCharacter = function (ch) {
        const c = Game.company;
        if (c.characters.length >= 1) {
            if (c.money < 250) { UIPages.openInfoModal('Sem caixa', 'Desenvolver um personagem novo custa R$ 250 (arte, registro, testes).'); return false; }
            c.money -= 250;
        }
        if (c.characters.some(x => x.name.toLowerCase() === ch.name.toLowerCase())) {
            let n = 2; while (c.characters.some(x => x.name === `${ch.name} ${n}`)) n++;
            ch.name = `${ch.name} ${n}`;
            Game.log(`📜 Já existia um personagem com esse nome: virou "${ch.name}".`);
        }
        c.characters.push(ch); return true;
    };
    const _launch = ComicsManager.launchNewSeries.bind(ComicsManager);
    ComicsManager.launchNewSeries = function (title, genre, formatId, periodicityId, character, w, a, e, cov, col, ink, studioId, incentiveId) {
        const c = Game.company;
        if (c.ongoingSeries.some(s => s.status === 'active' && s.baseTitle.toLowerCase() === String(title).trim().toLowerCase())) {
            UIPages.openInfoModal('Título repetido', 'Já existe uma série ativa com esse título.'); return false;
        }
        const cost = 400;
        if (c.money < cost) { UIPages.openInfoModal('Sem caixa', `Lançar uma série custa ${BRL(cost)} (piloto, registro, divulgação inicial).`); return false; }
        const ok = _launch(title, genre, formatId, periodicityId, character, w, a, e, cov, col, ink, studioId, incentiveId);
        if (ok) {
            c.money -= cost;
            const s = c.ongoingSeries[c.ongoingSeries.length - 1];
            if (s) { s.production = 0; s.autoPublish = true; }
            Game.log(`💸 Lançamento de "${title}": -${BRL(cost)}. Primeira edição em produção.`);
        }
        return ok;
    };

    /* ---------- Capas geradas (SVG) ---------- */
    const GENRE_ART = {
        super: ['#e63946','#ffd60a','💥'], fantasy: ['#7209b7','#4cc9f0','🐉'],
        scifi: ['#03045e','#00f5d4','🚀'], noir: ['#212529','#adb5bd','🕵️'], indie: ['#f72585','#ffea00','🎨']
    };
    function coverSVG(series) {
        const [bg, fg, icon] = GENRE_ART[series.genreId] || ['#4361ee','#ffd60a','📖'];
        const title = (series.baseTitle || 'Sem título').replace(/[<>&"]/g, '');
        const words = title.split(' '); const lines = [];
        let cur = '';
        words.forEach(w => { if ((cur + ' ' + w).trim().length > 14) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; });
        if (cur.trim()) lines.push(cur.trim());
        const tspans = lines.slice(0,3).map((l,i)=>`<text x="60" y="${34+i*17}" text-anchor="middle" font-family="Arial Black,Arial" font-size="14" font-weight="900" fill="${fg}" stroke="#000" stroke-width="0.6">${l.toUpperCase()}</text>`).join('');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="170" viewBox="0 0 120 170">
            <rect width="120" height="170" fill="${bg}"/>
            ${Array.from({length:6},(_,i)=>`<circle cx="${10+i*20}" cy="150" r="14" fill="#000" opacity="0.14"/>`).join('')}
            <rect x="4" y="4" width="112" height="162" fill="none" stroke="#fff" stroke-width="2"/>
            ${tspans}
            <text x="60" y="118" text-anchor="middle" font-size="52">${icon}</text>
            <rect x="0" y="140" width="120" height="18" fill="#000"/>
            <text x="60" y="153" text-anchor="middle" font-family="Arial" font-size="10" font-weight="bold" fill="#fff">EDIÇÃO #${(series.currentIssue||0)+1} · ${Game.company.name.replace(/[<>&"]/g,'').toUpperCase().slice(0,18)}</text>
        </svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    }
    window.ComicoCover = coverSVG;

    /* ---------- Páginas: objetivo, ranking real, marketing útil, capas ---------- */
    const _registerAll = UIPages.registerAll.bind(UIPages);
    UIPages.registerAll = function (uiCore) {
        _registerAll(uiCore);
        const wrap = (id, after) => {
            const orig = uiCore.pages[id]; if (!orig) return;
            uiCore.pages[id] = (content, title, params) => { orig(content, title, params); after(content); };
        };
        wrap('dashboard', content => {
            const c = Game.company;
            const div = document.createElement('div');
            div.className = 'card';
            div.innerHTML = `<div class="cardTitle">🎯 Objetivo</div><div class="cardText">
                ${window.ComicoObjective()}<br><br>
                👥 Fãs: <b>${(c.fans||0).toLocaleString('pt-BR')}</b> · 📖 Edições: <b>${c.totalEditions||0}</b> · 📦 Cópias vendidas: <b>${(c.totalCopies||0).toLocaleString('pt-BR')}</b><br>
                💡 Fluxo que funciona: crie personagem → lance série → espere a produção (barra no card) → publique com tiragem perto da demanda → receita entra no caixa, salário e sede saem no fechamento do mês.</div>`;
            content.appendChild(div);
        });
        wrap('comics', content => {
            // injeta capa + produção + auto-publicação em cada card de série ativa
            Game.company.ongoingSeries.forEach(series => {
                const cards = [...content.querySelectorAll('.card')];
                const card = cards.find(el => el.textContent.includes(series.baseTitle) && !el.dataset.coverDone);
                if (!card) return;
                card.dataset.coverDone = '1';
                const needed = productionNeeded(series);
                const pct = clamp(Math.round((series.production || 0) / needed * 100), 0, 100);
                const head = document.createElement('div');
                head.style.cssText = 'display:flex;gap:14px;align-items:flex-start;margin-bottom:8px';
                head.innerHTML = `<img src="${coverSVG(series)}" alt="Capa de ${series.baseTitle}" style="width:92px;height:130px;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.5);flex:none">
                    <div style="flex:1;min-width:0">
                      <div style="font-weight:700;margin-bottom:4px">${pct >= 100 ? '✅ Edição pronta pra publicar' : `✏️ Produzindo edição #${series.currentIssue+1}: ${Math.floor(series.production||0)}/${needed} dias`}</div>
                      <div style="height:10px;background:#333;border-radius:5px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${pct>=100?'#00b37e':'#ffd60a'}"></div></div>
                      <label style="display:block;margin-top:8px;cursor:pointer"><input type="checkbox" class="autoPubToggle" ${series.autoPublish !== false ? 'checked' : ''}> Publicação automática no prazo (respeita o caixa)</label>
                    </div>`;
                card.prepend(head);
                head.querySelector('.autoPubToggle').onchange = e => { series.autoPublish = e.target.checked; };
            });
        });
        wrap('economy', content => {
            const c = Game.company, t = EconomyManager.calculateMonthlyTotals();
            const div = document.createElement('div'); div.className = 'card';
            const rows = (EconomyManager.finances.history || []).map(h =>
                `<tr><td>${h.period}</td><td>${BRL(h.income)}</td><td>${BRL(h.expenses)}</td><td style="color:${h.net>=0?'#00b37e':'#f75a68'}">${BRL(h.net)}</td><td>${BRL(h.balanceAfter)}</td></tr>`).join('');
            div.innerHTML = `<div class="cardTitle">🧾 Fechamento mensal (automático)</div><div class="cardText">
                Receita do mês até agora: <b>${BRL(c.monthIncome||0)}</b> · Impressão: <b>${BRL(c.monthPrintCost||0)}</b><br>
                No virar do mês saem sozinhos: salários <b>${BRL(t.salaries)}</b> + sede <b>${BRL(t.upkeep||0)}</b>${t.loan ? ' + empréstimo <b>'+BRL(t.loan)+'</b>' : ''}.<br>
                ${window.ComicoObjective()}
                ${rows ? `<table style="margin-top:10px;width:100%"><tr><th>Mês</th><th>Receita</th><th>Despesas</th><th>Saldo</th><th>Caixa</th></tr>${rows}</table>` : '<br><i>Sem fechamentos ainda: avance um mês.</i>'}
                </div>`;
            content.appendChild(div);
        });
        wrap('events', content => {
            const c = Game.company;
            const div = document.createElement('div'); div.className = 'card';
            div.innerHTML = `<div class="cardTitle">📣 Divulgação simples (sem precisar de cargo)</div>
                <div class="cardText">Marketing de banca e rede social, direto ao ponto:</div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
                  <button id="mktBanca" style="padding:10px 14px;border-radius:8px;border:0;background:#ffd60a;font-weight:700;cursor:pointer">Cartaz nas bancas · R$ 300</button>
                  <button id="mktSocial" style="padding:10px 14px;border-radius:8px;border:0;background:#4cc9f0;font-weight:700;cursor:pointer">Impulsionar nas redes · R$ 800</button>
                </div>`;
            content.appendChild(div);
            const act = (cost, base, label) => {
                if (c.money < cost) { UIPages.openInfoModal('Sem caixa', `Precisa de ${BRL(cost)}.`); return; }
                if (c._lastMarketing === `${Game.time.month}/${Game.time.year}`) { UIPages.openInfoModal('Já divulgou este mês', 'Uma ação simples de marketing por mês.'); return; }
                c._lastMarketing = `${Game.time.month}/${Game.time.year}`;
                c.money -= cost;
                const gain = Math.floor(base * (1 + c.popularity / 50) * (0.8 + Math.random() * 0.5));
                c.fans += gain;
                Game.log(`📣 ${label}: +${gain.toLocaleString('pt-BR')} fãs (-${BRL(cost)}).`);
                sfx.cash(); UI.refresh();
            };
            div.querySelector('#mktBanca').onclick = () => act(300, 220, 'Cartaz nas bancas');
            div.querySelector('#mktSocial').onclick = () => act(800, 650, 'Impulsionar nas redes');
        });
        uiCore.pages['ranking'] = (content, title) => {
            if (title) title.innerHTML = '🏆 Ranking';
            const c = Game.company;
            const series = [...c.ongoingSeries].sort((a,b)=>(b.totalSales||0)-(a.totalSales||0));
            const chars = [...c.characters].sort((a,b)=>(b.popularity||0)-(a.popularity||0));
            const rivals = (typeof CompaniesDatabase !== 'undefined' && CompaniesDatabase.list ? CompaniesDatabase.list : [])
                .map(r => ({ name: r.name, prestige: (c.competitorState && c.competitorState[r.id] && c.competitorState[r.id].prestige) || r.prestige || 0 }))
                .sort((a,b)=>b.prestige-a.prestige).slice(0,8);
            content.innerHTML = `
              <div class="card"><div class="cardTitle">🏆 Sua editora</div><div class="cardText">
                ${c.name} · Prestígio <b>${c.prestige}</b> · Popularidade <b>${c.popularity}</b> · Fãs <b>${(c.fans||0).toLocaleString('pt-BR')}</b><br>${window.ComicoObjective()}</div></div>
              <div class="card"><div class="cardTitle">📖 Séries mais vendidas</div><div class="cardText">
                ${series.length ? series.map((s,i)=>`${i+1}. <b>${s.baseTitle}</b> — ${(s.totalSales||0).toLocaleString('pt-BR')} cópias · popularidade ${s.popularity}`).join('<br>') : 'Nenhuma série ainda.'}</div></div>
              <div class="card"><div class="cardTitle">🦸 Personagens mais populares</div><div class="cardText">
                ${chars.length ? chars.slice(0,8).map((ch,i)=>`${i+1}. <b>${ch.name}</b> — popularidade ${ch.popularity||0}`).join('<br>') : 'Nenhum personagem ainda.'}</div></div>
              <div class="card"><div class="cardTitle">🗯 Editoras rivais (prestígio)</div><div class="cardText">
                ${rivals.length ? rivals.map((r,i)=>`${i+1}. ${r.name} — ${Math.round(r.prestige)}`).join('<br>') : 'Sem rivais registrados.'}</div></div>`;
        };
    };

    window.ComicoFix = { sanitize, sfx, BRL, productionNeeded };
    document.addEventListener('DOMContentLoaded', () => {
        sanitize();
        // Botão de som no topo
        const controls = document.getElementById('controls');
        if (controls && !document.getElementById('btnSound')) {
            const b = document.createElement('button');
            b.id = 'btnSound'; b.textContent = soundOn ? '🔊' : '🔇'; b.title = 'Som';
            b.onclick = () => { soundOn = !soundOn; localStorage.setItem('comico-sound', soundOn ? 'on' : 'off'); b.textContent = soundOn ? '🔊' : '🔇'; sfx.click(); };
            controls.appendChild(b);
        }
        if (typeof UI !== 'undefined' && UI.refresh) UI.refresh();
    });
})();
