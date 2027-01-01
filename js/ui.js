/*
==========================================================
 CÔMICO - UI CORE ENGINE v4.0
==========================================================
*/

const UI = {
    pages: {},
    playing: false,
    wasPlayingBeforeModal: false,
    timer: null,
    activePage: null,
    activePageParams: null,

    init: function() {
        this.setupMenu();
        this.setupButtons();
        UIPages.registerAll(this); // Delegate page registration

        // --- FIX: Adiciona uma regra de estilo global para corrigir o layout da grade de funcionários ---
        const style = document.createElement('style');
        style.id = 'grid-layout-fix';
        style.innerHTML = `
            /* Força qualquer container de grade dentro do conteúdo da página a ocupar 100% da largura. */
            /* Isso corrige o problema de um espaço vazio aparecer à direita em layouts de grade. */
            #pageContent div[class*="grid"] {
                width: 100%;
            }
        `;
        document.head.appendChild(style);

        this.showPage("dashboard");
        this.refresh();
    },

    setupMenu: function() {
        document.querySelectorAll(".menuButton").forEach(button => {
            button.onclick = () => {
                const pageId = button.getAttribute("data-page");
                if(pageId) this.showPage(pageId);
                
                document.querySelectorAll(".menuButton").forEach(b => b.classList.remove("active"));
                button.classList.add("active");
            };
        });
    },

    setupButtons: function() {
        const btnWeek = document.getElementById("btnWeek");
        if(btnWeek) {
            btnWeek.onclick = () => {
                Game.nextWeek();
            };
        }

        const btnMonth = document.getElementById("btnMonth");
        if(btnMonth) {
            btnMonth.onclick = () => {
                Game.nextMonth();
            };
        }

        const btnPlay = document.getElementById("btnPlay");
        if(btnPlay) {
            btnPlay.onclick = () => {
                if (this.playing) {
                    this.pause();
                } else {
                    this.play();
                }
            };
        }

        const btnSave = document.getElementById("btnSave");
        if(btnSave) {
            btnSave.onclick = () => Game.saveGame();
        }

        const closeModalBtn = document.getElementById("closeModal");
        if(closeModalBtn) {
            closeModalBtn.addEventListener("click", () => this.closeModal());
        }
    },

    play: function() {
        if (this.playing) return;
        this.playing = true;
        const btnPlay = document.getElementById("btnPlay");
        if (btnPlay) btnPlay.innerHTML = "⏸";
        this.timer = setInterval(() => Game.nextDay(), Game.config.dayDuration);
    },

    pause: function() {
        if (!this.playing) return;
        this.playing = false;
        const btnPlay = document.getElementById("btnPlay");
        if (btnPlay) btnPlay.innerHTML = "▶";
        clearInterval(this.timer);
    },

    registerPage: function(id, callback) {
        this.pages[id] = callback;
    },

    showPage: function(id, params = {}) {
        this.activePage = id;
        this.activePageParams = params;
        const title = document.getElementById("pageTitle");
        const content = document.getElementById("pageContent");

        if(!this.pages[id]) {
            if(title) title.innerHTML = "Em breve";
            if(content) content.innerHTML = `<div class="card"><div class="cardText"><i>Esta página ainda está em construção.</i></div></div>`;
            return;
        }

        if(content) {
            content.innerHTML = "";
            this.pages[id](content, title, params);
        }

        // Rola a área de conteúdo principal para o topo
        const mainContentArea = document.getElementById('content');
        if (mainContentArea) {
            mainContentArea.scrollTop = 0;
        }
    },

    refresh: function() {
        this.updateDate();
        this.updateInspector();
        this.updateFeed();
        this.updateMenuLocks();

        if (this.activePage && this.pages[this.activePage]) {
            const content = document.getElementById("pageContent");
            const title = document.getElementById("pageTitle");
            if (content) {
                this.pages[this.activePage](content, title, this.activePageParams);
            }
        }
    },

    updateMenuLocks: function() {
        // Reverted: This feature is being undone to fix application instability.
        document.querySelectorAll(".menuButton").forEach(button => {
            button.disabled = false;
            button.style.color = '';
            button.style.cursor = 'pointer';
        });
    },

    updateDate: function() {
        const dateEl = document.getElementById("date");
        if(!dateEl) return;
        const months = [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
        ];
        dateEl.innerHTML = `Dia ${Game.time.day} • ${months[Game.time.month - 1]} • ${Game.time.year}`;
    },

    updateInspector: function() {
        const c = Game.company;
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if(el) el.innerHTML = val;
        };

        const activeEmpCount = EmployeeManager.getActiveEmployees().length;

        setVal("money", "R$ " + c.money.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
        setVal("prestige", c.prestige);
        setVal("popularity", c.popularity);
        setVal("employeeCount", activeEmpCount);
        setVal("characterCount", c.characters.length);

        // Atualiza o painel de tendências
        const activeTrends = (typeof TrendsManager !== 'undefined') ? TrendsManager.getActiveTrends() : [];
        if (activeTrends.length > 0) {
            const trend = activeTrends[0];
            setVal("currentTrendName", trend.name);

            const effectSymbol = trend.multiplier > 1 ? '▲' : '▼';
            const effectColor = trend.multiplier > 1 ? '#00b37e' : '#f75a68';
            const effectPercentage = Math.abs((trend.multiplier - 1) * 100).toFixed(0);
            let effectText = '';

            if (trend.type === 'genre') {
                const genre = (typeof ComicsManager !== 'undefined') ? ComicsManager.genres.find(g => g.id === trend.affectedGenre) : null;
                effectText = `Vendas de ${genre ? `<b>${genre.name}</b>` : 'Gênero'}: <b style="color: ${effectColor};">${effectSymbol} ${effectPercentage}%</b>`;
            } else { // global
                effectText = `Vendas Globais: <b style="color: ${effectColor};">${effectSymbol} ${effectPercentage}%</b>`;
            }
            
            setVal("currentTrendEffect", effectText);
            setVal("currentTrendDuration", `(Restam ${trend.monthsLeft} meses)`);
        } else {
            setVal("currentTrendName", "Nenhuma");
            setVal("currentTrendEffect", "");
            setVal("currentTrendDuration", "");
        }
    },

    updateFeed: function() {
        const feed = document.getElementById("feedContent");
        if(!feed) return;
        feed.innerHTML = "";

        const showCompetitorLogs = (Game.company.settings && Game.company.settings.showCompetitorLogs !== undefined) 
            ? Game.company.settings.showCompetitorLogs 
            : true;

        let logsToDisplay = Game.logs;
        if (!showCompetitorLogs) {
            logsToDisplay = Game.logs.filter(log => !log.text.includes('[COMP]'));
        }

        logsToDisplay.forEach(log => {
            const div = document.createElement("div");
            div.className = "feedItem";
            // Remove a tag [COMP] antes de exibir
            const cleanText = log.text.replace('[COMP] ', '');
            div.innerHTML = `<b>${log.day}/${log.month}/${log.year}</b> - ${cleanText}`;
            feed.appendChild(div);
        });
    },

    /**
     * Opens a modal dialog.
     * @param {string} title - The title of the modal.
     * @param {string} html - The HTML content for the modal body.
     * @param {object} [options] - Optional configuration for the modal.
     * @param {string} [options.width] - Custom width for the modal (e.g., '600px', '80%').
     * @param {string} [options.maxWidth] - Custom max-width for the modal (e.g., '90vw').
     * @returns {HTMLElement} The modal content element.
     */
    openModal: function(title, html, options = {}) {
        // Pausa o jogo se estiver rodando automaticamente
        if (this.playing) {
            this.wasPlayingBeforeModal = true;
            this.pause();
        }

        const bg = document.getElementById("modalBackground");
        const modal = document.getElementById("modal");

        // Apply custom width if provided, otherwise reset to default (from CSS)
        if (options.width) {
            modal.style.width = options.width;
            modal.style.maxWidth = options.maxWidth || '90vw'; // Default max-width if not provided
        } else {
            modal.style.width = ''; // Reset to CSS default
            modal.style.maxWidth = ''; // Reset to CSS default
        }
        document.getElementById("modalHeader").innerHTML = title;
        document.getElementById("modalBody").innerHTML = html;
        if(bg) bg.classList.remove("hidden");
        return modal;
    },

    closeModal: function() {
        const bg = document.getElementById("modalBackground");
        if(bg) bg.classList.add("hidden");

        // Descongela o tempo se ele estava rodando antes do modal abrir
        if (this.wasPlayingBeforeModal) {
            this.play();
            this.wasPlayingBeforeModal = false;
        }
    },

    openPriorityPopup: function(title, html) {
        if (this.playing) {
            this.wasPlayingBeforeModal = true;
            this.pause();
        }

        const bg = document.getElementById("priorityPopupBackground");
        const header = document.getElementById("priorityPopupHeader");
        const body = document.getElementById("priorityPopupBody");
        
        if (bg && header && body) {
            header.innerHTML = title;
            body.innerHTML = html;
            bg.classList.remove("hidden");
            return body.parentElement; // Retorna o elemento .modal-content
        }
        return null;
    },

    closePriorityPopup: function() {
        const bg = document.getElementById("priorityPopupBackground");
        if(bg) bg.classList.add("hidden");

        if (this.wasPlayingBeforeModal) {
            this.play();
            this.wasPlayingBeforeModal = false;
        }
    },

    showGameOver: function(title, message) {
        this.pause();
        const gameOverEl = document.getElementById("gameOverScreen");
        if (gameOverEl) {
            gameOverEl.querySelector("#gameOverTitle").innerHTML = title;
            gameOverEl.querySelector("#gameOverMessage").innerHTML = message;
            gameOverEl.classList.remove("hidden");
        }

        // Assumes a button with this ID exists in the game over screen
        const restartBtn = document.getElementById("btnRestartGame");
        if (restartBtn) {
            restartBtn.onclick = () => {
                Game.deleteSave(true); // This reloads the page without confirmation
            };
        }
    },

};