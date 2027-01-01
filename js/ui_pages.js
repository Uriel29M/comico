/*
==========================================================
 CÔMICO - UI PAGES & MODALS v1.0
==========================================================
*/

const UIPages = {
    registerAll: function(uiCore) {
        // --- Botão para expandir a área de Acontecimentos ---
        try {
            const feedContainer = document.getElementById('feed');
            const feedHeader = document.getElementById('feedTitle');

            // Botão de silenciar concorrentes
            if (feedContainer && feedHeader && !feedHeader.querySelector('.btn-mute-feed')) {
                if (Game.company.settings === undefined) {
                    Game.company.settings = {};
                }
                if (Game.company.settings.showCompetitorLogs === undefined) {
                    Game.company.settings.showCompetitorLogs = true;
                }

                const muteBtn = document.createElement('button');
                // O ícone representa o ESTADO ATUAL. 🔊 para "som ativado" (mostrando logs), 🔇 para "silenciado" (escondendo logs).
                muteBtn.innerHTML = Game.company.settings.showCompetitorLogs ? '🔊' : '🔇';
                muteBtn.className = 'btn-mute-feed';
                muteBtn.title = 'Silenciar/Exibir Acontecimentos dos Concorrentes';

                muteBtn.style.cssText = `
                    position: absolute;
                    right: 25px; /* Posiciona à esquerda do botão de expandir */
                    top: 50%;
                    transform: translateY(-50%);
                    padding: 0px 5px;
                    cursor: pointer;
                    border: 1px solid #323238;
                    background: #29292e;
                    color: #fff;
                    border-radius: 4px;
                `;

                feedHeader.appendChild(muteBtn);

                muteBtn.addEventListener('click', () => {
                    Game.company.settings.showCompetitorLogs = !Game.company.settings.showCompetitorLogs;
                    muteBtn.innerHTML = Game.company.settings.showCompetitorLogs ? '🔊' : '🔇';
                    UI.updateFeed();
                });

                // [PATCH] Corrige o bug de filtragem do botão de silenciar.
                // A função original `UI.updateFeed` usa `log.startsWith('- ')`, o que não funciona
                // porque o log completo começa com uma data (ex: "01/01/2026 - - Mensagem...").
                // Esta correção substitui a função para filtrar corretamente a parte da mensagem.
                if (typeof UI !== 'undefined' && typeof UI.updateFeed === 'function' && !UI.updateFeed.isPatched) {
                    const originalUpdateFeed = UI.updateFeed;

                    UI.updateFeed = function() {
                        const feedContainer = document.getElementById('feed');
                        // A lista de acontecimentos é o primeiro <ul> dentro do container #feed.
                        const feedList = feedContainer ? feedContainer.querySelector('ul') : null;

                        // Se a estrutura do DOM for inesperada, recorre à função original para evitar quebrar a UI.
                        if (!feedList) {
                            return originalUpdateFeed.apply(this, arguments);
                        }

                        const showCompetitorLogs = Game.company.settings.showCompetitorLogs;

                        // A filtragem agora usa uma expressão regular para identificar precisamente os logs de concorrentes.
                        // O padrão `competitorLogPattern` procura por logs que começam com "DATA - - ", que é o formato
                        // padrão para todas as mensagens que devem ser silenciadas.
                        const competitorLogPattern = /^\d{1,2}\/\d{1,2}\/\d{4}\s-\s-\s/;

                        const filteredFeed = Game.feed.filter(log => {
                            if (showCompetitorLogs) return true; // Mostra tudo se não estiver silenciado.
                            return !competitorLogPattern.test(log); // Esconde o log se o padrão de concorrente for encontrado.
                        });

                        // Recria a lista de acontecimentos com os itens filtrados.
                        feedList.innerHTML = filteredFeed.map(log => `<li>${log}</li>`).join('');
                    };
                    UI.updateFeed.isPatched = true; // Evita que o patch seja aplicado múltiplas vezes.
                    UI.updateFeed(); // Executa a função corrigida uma vez para atualizar a exibição inicial.
                }
            }
            
            // Verifica se os elementos existem e se o botão ainda não foi adicionado
            if (feedContainer && feedHeader && !feedHeader.querySelector('.btn-expand-feed')) {
                const expandBtn = document.createElement('button');
                expandBtn.innerHTML = '↑';
                expandBtn.className = 'btn-expand-feed';
                expandBtn.title = 'Expandir/Recolher Acontecimentos';
                
                // Estilos para o botão
                expandBtn.style.cssText = `
                    position: absolute;
                    right: -2px;
                    top: 50%;
                    transform: translateY(-50%);
                    padding: 0px 5px;
                    cursor: pointer;
                    border: 1px solid #323238;
                    background: #29292e;
                    color: #fff;
                    border-radius: 4px;
                `;

                feedHeader.appendChild(expandBtn);

                expandBtn.addEventListener('click', () => {
                    feedContainer.classList.toggle('expanded');
                    expandBtn.innerHTML = feedContainer.classList.contains('expanded') ? '↓' : '↑';
                });

                // Injeta o CSS necessário para a expansão, caso ainda não exista
                if (!document.getElementById('feed-expander-style')) {
                    const style = document.createElement('style');
                    style.id = 'feed-expander-style';
                    style.innerHTML = `
                        #feed { transition: height 0.3s ease-in-out; }
                        #feed.expanded { height: 400px; }
                        #feedTitle { position: relative; }
                    `;
                    document.head.appendChild(style);
                }
            }
        } catch (e) {
            console.error("Erro ao adicionar botão de expandir feed:", e);
        }
        // --- Fim da lógica do botão ---

        uiCore.registerPage("dashboard", (content, title, params) => {
            if(title) title.innerHTML = "🏠 Painel";
            const currentStudio = StudioManager.getActiveStudioData(); // Correctly gets active physical location
            const unassignedEmps = CreativeStudioManager.getUnassignedEmployees();
            const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
            
            let studioDisplay = currentStudio ? `📍 Sede Atual: ${currentStudio.name}` : `📍 Sede Atual: Nenhuma (Compre um estúdio na aba Estúdios)`;
            let capacityDisplay = currentStudio 
                ? `<b>Capacidade Total da Instalação:</b> ${currentStudio.capacity}<br>
                   <b>Vagas para Não Alocados:</b> ${unassignedEmps.length} / ${unassignedCapacity}` 
                : `0 / 0`;

            content.innerHTML = `
                <div class="card">
                    <div class="cardTitle">🎭 Cômico</div>
                    <div class="cardText">Bem-vindo de volta! Gerencie sua editora, crie quadrinhos icônicos e contrate os melhores talentos.</div>
                </div>
                <div class="card">
                    <div class="cardTitle">${studioDisplay}</div>
                    <div class="cardText">${currentStudio ? currentStudio.description : 'Você ainda não possui um espaço de trabalho ativo. Vá até a aba Estúdios para adquirir a Garagem da Família.'}<br><br>${capacityDisplay}</div>
                </div>
            `;
        });

        uiCore.registerPage("company", (content, title, params) => { // This whole function is replaced for clarity and correctness
            if(title) title.innerHTML = "🏢 Editora";
            const c = Game.company;
            const currentStudio = StudioManager.getActiveStudioData();
            const totalIssuesPublished = c.comics.length;

            // Adiciona uma verificação de segurança para evitar erro se ValuationManager não existir.
            let valuation = { total: 0 }; // Valor padrão
            if (typeof ValuationManager !== 'undefined' && ValuationManager.calculateCompanyValue) {
                valuation = ValuationManager.calculateCompanyValue();
            }

            const companyInfoHtml = `
                <div class="card">
                    <div class="cardTitle" style="display: flex; align-items: center; gap: 15px;">
                        <img src="${c.logo || ''}" alt="Logo da ${c.name}" style="width: 50px; height: 50px; border-radius: 8px; background: #fff; padding: 2px;">
                        <span>${c.name}</span>
                    </div>
                    <div class="cardText" style="margin-top: 10px;">Diretor(a): <b>${c.director}</b> • Fundada em ${c.founded}</div>
                    <br>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <button id="btnRenameCompany" style="padding: 6px 12px; cursor: pointer;">✏️ Renomear Editora</button>
                        <button id="btnSetCompanyLogo" style="padding: 6px 12px; cursor: pointer;">✏️ Mudar Logo</button>
                        <button id="btnRenameDirector" style="padding: 6px 12px; cursor: pointer;">✏️ Mudar Nome do Diretor</button>
                        <button id="btnSetDirectorPhoto" style="padding: 6px 12px; cursor: pointer;">🖼️ Definir Foto</button>
                        <button id="btnHack" style="padding: 6px 12px; cursor: pointer; background-color: #8257e5; color: white; border: none; border-radius: 4px;">🤑 Hack</button>
                        <button id="btnDeleteSave" style="padding: 6px 12px; cursor: pointer; background-color: #f75a68; color: white; border: none; border-radius: 4px;">🗑️ Apagar Save</button>
                    </div>
                </div>
                <div class="card">
                    <div class="cardTitle">Estatísticas Gerais</div>
                    <table>
                        <tr><td>💰 Caixa</td><td>R$ ${c.money.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td></tr>
                        <tr><td>🏦 Valor da Empresa</td><td>
                            <b>R$ ${valuation.total.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b>
                        </td></tr>
                        <tr><td>🏢 Sede Ativa</td><td>${currentStudio ? currentStudio.name : 'Nenhuma'}</td></tr>
                        <tr><td>⭐ Prestígio</td><td>${c.prestige}</td></tr>
                        <tr><td>📈 Popularidade</td><td>${c.popularity}</td></tr>
                        <tr><td>📖 Edições Publicadas</td><td>${totalIssuesPublished}</td></tr>
                        <tr><td>👥 Fãs</td><td>${c.fans}</td></tr>
                    </table>
                </div>
            `;

            // --- Centro de Treinamento ---
            const trainingSlots = Game.company.trainingSlots;
            const trainingCost = 250;
            const maxTrainingSlots = 4;
            let trainingHtml = `
                <div class="card" style="margin-top: 20px;">
                    <div class="cardTitle">Centro de Treinamento (${trainingSlots.length} / ${maxTrainingSlots} vagas)</div>
                    <div class="cardText">Envie funcionários para cursos intensivos para aprimorar atributos específicos. Funcionários em treinamento ficam indisponíveis para projetos.</div>
                    <div style="margin-top: 10px;">
                        ${trainingSlots.length > 0 ? `
                            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px;">
                                ${trainingSlots.map(slot => {
                                    const employee = Game.company.employees.find(e => e.id === slot.employeeId);
                                    if (!employee) return '';
                                    const attributeName = Attributes.getNameById(slot.attribute);
                                    return `
                                        <li style="display: flex; justify-content: space-between; align-items: center; background: #202024; padding: 8px; border-radius: 4px;">
                                            <span><b>${employee.name}</b> treinando <b>${attributeName}</b></span>
                                            <button class="btn-remove-from-training" data-empid="${employee.id}" style="padding: 4px 8px; background: #f75a68; color: white; border: none; border-radius: 4px; cursor: pointer;">Remover</button>
                                        </li>
                                    `;
                                }).join('')}
                            </ul>
                            <div style="margin-top: 10px; text-align: right; font-size: 0.9em; color: #c4c4cc;">Custo Semanal por Treinamento: R$ ${trainingCost.toLocaleString('pt-BR')}</div>
                        ` : `
                            <div style="text-align: center; color: #8d8d99;"><i>Nenhum funcionário em treinamento.</i></div>
                        `}
                        <br>
                        ${trainingSlots.length < maxTrainingSlots ? `
                            <button id="btnAssignToTraining" style="padding: 8px 14px; background: #00b37e; border: none; color: #fff; font-weight: bold;">Designar para Treinamento</button>
                        ` : `
                            <button style="padding: 8px 14px; background: #323238; border: none; color: #6c6c80; font-weight: bold;" disabled>Vagas de Treinamento Cheias</button>
                        `}
                    </div>
                </div>
            `;

            // --- Assistente Pessoal ---
            let assistantHtml = '';
            const assistant = (typeof AssistantManager !== 'undefined') ? AssistantManager.getAssistant() : null;
            const assistantData = Game.company.personalAssistant;

            if (assistant) {
                const fee = AssistantManager.FEE + (assistant.salary * 0.5);
                assistantHtml = `
                    <div class="card" style="margin-top: 20px; border-left: 4px solid #8257e5;">
                        <div class="cardTitle">Assistente Pessoal</div>
                        <div class="cardText">
                            <b>${assistant.name}</b> está gerenciando as operações do dia a dia.
                            <br><b>Status:</b> <span style="color: ${assistantData.isActive ? '#00b37e' : '#f75a68'}; font-weight: bold;">${assistantData.isActive ? 'Ativo' : 'Inativo'}</span>
                            <br><b>Custo Mensal do Serviço:</b> R$ ${fee.toLocaleString('pt-BR')}
                        </div>
                        <br>
                        <div style="display: flex; gap: 10px;">
                            <button id="btnToggleAssistant" style="padding: 6px 12px;">${assistantData.isActive ? 'Pausar IA' : 'Ativar IA'}</button>
                            <button id="btnRemoveAssistant" style="padding: 6px 12px; background: #f75a68; color: white; border: none;">Remover Assistente</button>
                        </div>
                    </div>
                `;
            } else {
                assistantHtml = `
                    <div class="card" style="margin-top: 20px;">
                        <div class="cardTitle">Assistente Pessoal</div>
                        <div class="cardText">Nomeie um funcionário de confiança para ser seu assistente pessoal. Ele(a) tomará decisões diárias para otimizar a editora, buscando lucro e crescimento, em troca de uma taxa de serviço mensal.</div>
                        <br>
                        <button id="btnAppointAssistant" style="padding: 8px 14px; background: #00b37e; border: none; color: #fff; font-weight: bold;">Nomear Assistente</button>
                    </div>
                `;
            }
            
            // --- Render all HTML at once ---
            content.innerHTML = companyInfoHtml + trainingHtml + assistantHtml;

            // --- Attach Event Listeners (AFTER HTML is rendered) ---
            document.getElementById("btnRenameCompany").onclick = () => {
                UIPages.openRenameCompanyModal();
            };

            document.getElementById("btnSetCompanyLogo").onclick = () => {
                UIPages.openSetCompanyLogoModal();
            };

            document.getElementById("btnRenameDirector").onclick = () => {
                UIPages.openRenameDirectorModal();
            };

            document.getElementById("btnSetDirectorPhoto").onclick = () => {
                // This now opens a custom modal instead of using confirm/prompt
                UIPages.openSetDirectorPhotoModal();
            };

            document.getElementById("btnDeleteSave").onclick = () => {
                Game.deleteSave();
            };

            document.getElementById("btnHack").onclick = () => {
                UIPages.openConfirmationModal(
                    "🤑 Ativar Hack",
                    "Isso adicionará R$ 1.000.000.000,00 ao seu caixa e maximizará os atributos do(a) diretor(a). Deseja continuar?",
                    () => {
                        Game.applyHack();
                    },
                    { confirmText: 'Hackear!', confirmClass: 'primary' }
                );
            };

            if (assistant) {
                document.getElementById('btnToggleAssistant').onclick = () => AssistantManager.toggleActivity();
                document.getElementById('btnRemoveAssistant').onclick = () => {
                    UIPages.openConfirmationModal(
                        "Remover Assistente",
                        `Deseja remover ${assistant.name} do cargo de Assistente Pessoal?`,
                        () => AssistantManager.removeAssistant()
                    );
                };
            } else if (document.getElementById('btnAppointAssistant')) {
                document.getElementById('btnAppointAssistant').onclick = () => UIPages.openAppointAssistantModal();
            }

            // Event listeners for training section
            if (trainingSlots.length < maxTrainingSlots) {
                const btnAssign = document.getElementById('btnAssignToTraining');
                if (btnAssign) btnAssign.onclick = () => UIPages.openTrainingModal();
            }
            content.querySelectorAll('.btn-remove-from-training').forEach(btn => {
                btn.onclick = (e) => {
                    const employeeId = e.target.getAttribute('data-empid');
                    EmployeeManager.removeFromTraining(employeeId);
                };
            });
        });

        uiCore.registerPage("locations", (content, title, params) => {
            if(title) title.innerHTML = "🏭 Instalações";

            let html = `
                <div class="card">
                    <div class="cardTitle">Gerenciamento de Instalações</div>
                    <div class="cardText">Sua sede define quantos funcionários você pode abrigar e acelera a produção com bônus criativos.</div>
                </div>

                <div class="card" style="border-left: 4px solid #f1ac45;">
                    <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                        <span>🏢 Modo de Trabalho Remoto</span>
                        <button id="btnToggleHomeOffice" style="padding: 6px 12px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; font-weight: bold;">
                            ${Game.company.isHomeOfficeMode ? 'Desativar' : 'Ativar'}
                        </button>
                    </div>
                    <div class="cardText">
                        Permita que sua equipe trabalhe de casa. Isso afeta a empresa globalmente.<br><br>
                        <table class="studio-stats-table">
                            <tr>
                                <td style="color: #00b37e;">+50% Capacidade na Sede</td>
                                <td style="color: #f75a68;">-15% Produtividade Geral</td>
                            </tr>
                            <tr>
                                <td style="color: #00b37e;">-40% Custo de Manutenção</td>
                                <td style="color: #00b37e;">+5 Bônus de Felicidade (Reduz Estresse)</td>
                            </tr>
                        </table>
                    </div>
                </div>

                <hr style="border-color: #323238; margin: 20px 0;">
            `;

            StudioManager.catalog.forEach(studio => {
                const owned = Game.company.studios.some(s => s.id === studio.id);
                const active = Game.company.activeStudio === studio.id;

                let actionButton = "";
                if (owned && !active) {
                    actionButton = `<button class="btnUseStudio" data-id="${studio.id}" style="padding: 6px 12px; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; cursor: pointer;">Definir como Sede</button>`;
                } else if (!owned) {
                    actionButton = `<button class="btnBuyStudio" data-id="${studio.id}" style="padding: 6px 12px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Comprar (R$ ${studio.cost.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })})</button>`;
                }

                let featuresHtml = '';
                if (active) {
                    featuresHtml += `<div class="cardTitle" style="margin-top: 15px; font-size: 1rem;">Espaços Internos</div>`;
                    featuresHtml += '<div class="studio-features-grid">';
                    const potential = studio.potentialFeatures || [];
                    const unlocked = StudioManager.getActiveStudioData().unlockedFeatures || [];

                    // Display unlocked features first
                    potential.filter(fId => unlocked.includes(fId)).forEach(featureId => {
                         const featureData = StudioFeatures[featureId];
                         if (featureData) {
                            featuresHtml += `<div class="feature-chip feature-unlocked" title="${featureData.description}">${featureData.icon} ${featureData.name}</div>`;
                         }
                    });

                    // Display lockable features
                    potential.filter(fId => !unlocked.includes(fId)).forEach(featureId => {
                        const featureData = StudioFeatures[featureId];
                        if (featureData) {
                           featuresHtml += `<div class="feature-chip feature-locked" title="Clique para construir: ${featureData.description} (Custo: R$ ${featureData.cost.toLocaleString('pt-BR')})" data-featureid="${featureId}">🔒 ${featureData.name}</div>`;
                        }
                   });

                    featuresHtml += '</div>';
                }

                html += `
                    <div class="card" style="border-left: 4px solid ${active ? '#00b37e' : '#323238'};">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                           <span>${studio.name} ${active ? '<span style="color: #00b37e; font-weight: bold; font-size: 0.9rem;"> (Sede Ativa)</span>' : ''}</span>
                           ${actionButton}
                        </div>
                        <div class="cardText">
                            ${studio.description}
                            <div style="display: flex; gap: 20px; margin-top: 12px; flex-wrap: wrap;">
                                <span>👥 <b>Capacidade:</b> ${studio.capacity}</span>
                                <span>💰 <b>Manutenção:</b> R$ ${studio.upkeep}/mês</span>
                                <span>💡 <b>Inspiração:</b> ${studio.inspiration}</span>
                            </div>
                        </div>
                        ${featuresHtml}
                    </div>
                `;
            });

            content.innerHTML = html;

            // Add event listeners for unlocking features
            content.querySelectorAll('.feature-locked').forEach(chip => {
                chip.onclick = () => StudioManager.unlockFeature(chip.getAttribute('data-featureid'));
            });

            const btnToggle = document.getElementById("btnToggleHomeOffice");
            if (btnToggle) {
                btnToggle.onclick = () => StudioManager.toggleHomeOfficeMode();
            }

            content.querySelectorAll(".btnBuyStudio").forEach(btn => {
                btn.onclick = () => StudioManager.buyStudio(btn.getAttribute("data-id"));
            });

            content.querySelectorAll(".btnUseStudio").forEach(btn => {
                btn.onclick = () => StudioManager.setActiveStudio(btn.getAttribute("data-id"));
            });
        });
        
        uiCore.registerPage("events", (content, title, params) => {
            if(title) title.innerHTML = "📢 Marketing & Comunidade";

            let html = `
                <div class="card">
                    <div class="cardTitle">Ações de Comunidade</div>
                    <div class="cardText">Utilize as instalações da sua sede para realizar eventos e criar conteúdo que aumente o engajamento com seus fãs.</div>
                </div>
            `;

            const fanEventCooldown = Game.company.eventCooldowns.fanEvent > 0;
            // Evento do Auditório
            if (StudioManager.studioHasFeature('auditorio')) {
                html += `
                    <div class="card">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                            <span>${StudioFeatures['auditorio'].icon} Realizar Evento com Fãs</span>
                            <button id="btnHostFanEvent" class="btn-action-primary" ${fanEventCooldown ? 'disabled' : ''}>
                                Realizar (R$ 15.000)
                            </button>
                        </div>
                        <div class="cardText">
                            Use o auditório para um encontro com fãs. Aumenta o <b>prestígio</b> e o <b>número de fãs</b> da editora.
                            ${fanEventCooldown ? `<br><small style="color: #f1ac45;">Aguarde mais ${Game.company.eventCooldowns.fanEvent} mes(es) para um novo evento.</small>` : ''}
                        </div>
                    </div>
                `;
            }

            // Podcast do Estúdio de Gravação
            if (StudioManager.studioHasFeature('estudio_gravacao')) {
                const podcastCooldown = Game.company.eventCooldowns.podcast > 0;
                html += `
                    <div class="card">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                            <span>${StudioFeatures['estudio_gravacao'].icon} Gravar Podcast</span>
                            <button id="btnRecordPodcast" class="btn-action-primary" ${podcastCooldown ? 'disabled' : ''}>
                                Gravar (R$ 8.000)
                            </button>
                        </div>
                        <div class="cardText">
                            Produza um podcast sobre suas séries. Aumenta a <b>popularidade</b> de uma série específica.
                            ${podcastCooldown ? `<br><small style="color: #f1ac45;">Aguarde mais ${Game.company.eventCooldowns.podcast} mes(es) para um novo podcast.</small>` : ''}
                        </div>
                    </div>
                `;
            }

            if (!StudioManager.studioHasFeature('auditorio') && !StudioManager.studioHasFeature('estudio_gravacao')) {
                 html += `<div class="card"><div class="cardText"><i>Sua sede atual não possui um Auditório ou Estúdio de Gravação. Construa um na aba Instalações para desbloquear ações especiais.</i></div></div>`;
            }

            // NEW SECTION: Marketing Campaigns
            html += `
                <hr style="border-color: #323238; margin: 20px 0;">
                <div class="card">
                    <div class="cardTitle">Campanhas de Marketing</div>
                    <div class="cardText">Invista em campanhas para aumentar sua base de fãs e impulsionar as vendas de suas séries. Requer um Social Media.</div>
                </div>
            `;

            const socialMediaManager = EmployeeManager.getManagementRole('social_media');
            const campaignsUsedThisMonth = Game.company.marketingCampaignsThisMonth || [];
            const activeSeries = Game.company.ongoingSeries.filter(s => s.status === 'active' && !s.isOutsourced);
            let seriesOptions = activeSeries.map(s => `<option value="${s.id}">${s.baseTitle}</option>`).join('');
            if (activeSeries.length === 0) {
                seriesOptions = `<option value="" disabled>Nenhuma série ativa</option>`;
            }

            // Social Media Post
            const socialPostOnCooldown = campaignsUsedThisMonth.includes('social_post');
            html += `
                <div class="card">
                    <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                        <span>📱 Post em Rede Social</span>
                        <button id="btnSocialPost" class="btn-action-primary" ${!socialMediaManager || socialPostOnCooldown ? 'disabled' : ''}>
                            Postar (R$ ${MarketingManager.campaignTypes['social_post'].cost.toLocaleString('pt-BR')})
                        </button>
                    </div>
                    <div class="cardText">
                        ${MarketingManager.campaignTypes['social_post'].description} A eficácia depende da Criatividade do seu Social Media.
                        ${!socialMediaManager ? '<br><small style="color: #f75a68;">Requer um Social Media.</small>' : ''}
                        ${socialPostOnCooldown ? '<br><small style="color: #f1ac45;">Campanha deste tipo já realizada este mês.</small>' : ''}
                    </div>
                </div>
            `;

            // Online Ad
            const onlineAdOnCooldown = campaignsUsedThisMonth.includes('online_ad');
            html += `
                <div class="card">
                    <div class="cardTitle">💻 Anúncio Online</div>
                    <div class="cardText">
                        ${MarketingManager.campaignTypes['online_ad'].description}
                        ${!socialMediaManager ? '<br><small style="color: #f75a68;">Requer um Social Media.</small>' : ''}
                        ${onlineAdOnCooldown ? '<br><small style="color: #f1ac45;">Campanha deste tipo já realizada este mês.</small>' : ''}
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 10px;">
                        <select id="selectOnlineAdSeries" style="flex-grow: 1; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" ${!socialMediaManager || activeSeries.length === 0 ? 'disabled' : ''}>
                            ${seriesOptions}
                        </select>
                        <button id="btnOnlineAd" class="btn-action-primary" ${!socialMediaManager || activeSeries.length === 0 || onlineAdOnCooldown ? 'disabled' : ''}>
                            Anunciar (R$ ${MarketingManager.campaignTypes['online_ad'].cost.toLocaleString('pt-BR')})
                        </button>
                    </div>
                </div>
            `;

            // Print Ad
            const printAdOnCooldown = campaignsUsedThisMonth.includes('print_ad');
            html += `
                <div class="card">
                    <div class="cardTitle">📰 Anúncio Impresso</div>
                    <div class="cardText">
                        ${MarketingManager.campaignTypes['print_ad'].description}
                        ${!socialMediaManager ? '<br><small style="color: #f75a68;">Requer um Social Media.</small>' : ''}
                        ${printAdOnCooldown ? '<br><small style="color: #f1ac45;">Campanha deste tipo já realizada este mês.</small>' : ''}
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 10px;">
                        <select id="selectPrintAdSeries" style="flex-grow: 1; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" ${!socialMediaManager || activeSeries.length === 0 ? 'disabled' : ''}>
                            ${seriesOptions}
                        </select>
                        <button id="btnPrintAd" class="btn-action-primary" ${!socialMediaManager || activeSeries.length === 0 || printAdOnCooldown ? 'disabled' : ''}>
                            Anunciar (R$ ${MarketingManager.campaignTypes['print_ad'].cost.toLocaleString('pt-BR')})
                        </button>
                    </div>
                </div>
            `;

            // Active Campaigns
            const activeCampaigns = Game.company.activeCampaigns || [];
            html += `
                <div class="card">
                    <div class="cardTitle">Campanhas Ativas (${activeCampaigns.length})</div>
                    <div class="cardText">
                        ${activeCampaigns.length === 0 ? '<i>Nenhuma campanha ativa no momento.</i>' : ''}
                        <ul style="list-style: none; padding: 0; margin-top: 10px; display: flex; flex-direction: column; gap: 5px;">
                            ${activeCampaigns.map(campaign => {
                                const campaignData = MarketingManager.campaignTypes[campaign.type];
                                const series = campaign.seriesId ? Game.company.ongoingSeries.find(s => s.id === campaign.seriesId) : null;
                                const target = series ? ` - ${series.baseTitle}` : '';
                                return `<li>📢 <b>${campaignData.name}</b>${target} (Duração: ${campaign.duration} meses)</li>`;
                            }).join('')}
                        </ul>
                    </div>
                </div>
            `;

            content.innerHTML = html;

            const btnHost = document.getElementById('btnHostFanEvent');
            if (btnHost) {
                btnHost.onclick = function() {
                    this.disabled = true;
                    const success = EventManager.hostFanEvent();
                    if (!success) {
                        this.disabled = false;
                    }
                };
            }

            const btnPodcast = document.getElementById('btnRecordPodcast');
            if (btnPodcast) {
                btnPodcast.onclick = function() {
                    // We don't disable this button, as it only opens a modal.
                    // The button inside the modal will be disabled.
                    UIPages.openPodcastModal();
                };
            }

            const btnSocial = document.getElementById('btnSocialPost');
            if (btnSocial) {
                btnSocial.onclick = function() {
                    this.disabled = true;
                    const success = MarketingManager.launchCampaign('social_post');
                    if (!success) {
                        this.disabled = false;
                    }
                };
            }

            const btnOnline = document.getElementById('btnOnlineAd');
            if (btnOnline) {
                btnOnline.onclick = function() {
                    this.disabled = true;
                    const seriesId = document.getElementById('selectOnlineAdSeries').value;
                    const success = seriesId ? MarketingManager.launchCampaign('online_ad', seriesId) : false;
                    if (!success) {
                        this.disabled = false;
                    }
                };
            }

            const btnPrint = document.getElementById('btnPrintAd');
            if (btnPrint) {
                btnPrint.onclick = function() {
                    this.disabled = true;
                    const seriesId = document.getElementById('selectPrintAdSeries').value;
                    const success = seriesId ? MarketingManager.launchCampaign('print_ad', seriesId) : false;
                    if (!success) {
                        this.disabled = false;
                    }
                };
            }
        });

        uiCore.registerPage("studios", (content, title, params) => {
            if(title) title.innerHTML = "🌙 Estúdios Criativos";
            const acquisitionsOpen = params.acquisitionsOpen || false;
            params.detailsState = params.detailsState || {};

            // [NOVO] Helpers para tooltips
            const createInfoSpan = (text, tooltip) => {
                if (!tooltip) return text;
                return `<span title="${tooltip}" style="text-decoration: underline dotted; cursor: help;">${text}</span>`;
            };

            const createEmployeeTooltip = (employee) => {
                if (!employee || !employee.stats) return 'Funcionário não encontrado ou sem atributos.';
                return `Função: ${UIPages.getEmployeeTitle(employee)}\n` +
                       `--------------------------\n` +
                       `Criatividade: ${employee.stats.creativity} | Produtividade: ${employee.stats.productivity}\n` +
                       `Disciplina: ${employee.stats.discipline} | Liderança: ${employee.stats.leadership}\n` +
                       `Ego: ${employee.stats.ego} | Relacionamento: ${employee.stats.relationship}\n` +
                       `--------------------------\n` +
                       `Escrita: ${employee.stats.escrita || 0} | Desenho: ${employee.stats.desenho || 0}\n` +
                       `Coloração: ${employee.stats.coloracao || 0} | Fama: ${employee.stats.fama || 0}`;
            };

        
            let html = `
                <div class="card">
                    <div class="cardTitle">Gerenciamento de Estúdios</div>
                    <div class="cardText">Estúdios criativos são equipes autônomas que produzem suas próprias revistas. Cada estúdio tem um líder, membros e seu próprio caixa.</div>
                    <br>
                    <button id="btnCreateCreativeStudio" style="padding: 8px 14px; cursor: pointer; background: #00b37e; border: none; color: #fff; border-radius: 4px; font-weight: bold;">🌙 Fundar Novo Estúdio</button>
                </div>
            `;

            // Acquisition Targets Section
            const acquiredStudioIds = new Set(Game.company.acquiredStudios || []);
            let availableTargets = [];
            if (typeof AcquisitionTargets !== 'undefined' && AcquisitionTargets.list) {
                // We map over the static list to generate logos on the fly, as they are not pre-generated for this list.
                availableTargets = AcquisitionTargets.list
                    .filter(target => !acquiredStudioIds.has(target.id))
                    .map(target => ({
                        ...target,
                        logo: target.logo || Game.generateLogoUrl(target.name, 'studio')
                    }));
            }

            let acquisitionHtml = `
                <div class="card">
                    <div class="cardText">Adquira estúdios independentes, coletivos e editoras menores para integrar suas equipes e séries à sua operação.</div>
                </div>
            `;
            if (availableTargets.length === 0) {
                acquisitionHtml += `<div class="card"><div class="cardText"><i>Todos os alvos de aquisição disponíveis já foram comprados.</i></div></div>`;
            } else {
                acquisitionHtml += availableTargets.map(target => {
                    const fans = target.fans || 0;
                    const prestige = target.prestige || 0;
                    const popularity = target.popularity || 0;
                    const characters = target.characters || [];
                    const series = target.series || [];

                    return `
                    <details class="card" open>
                        <summary class="cardTitle" style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <img src="${target.logo || ''}" alt="Logo de ${target.name}" style="width: 40px; height: 40px; border-radius: 6px; background: #fff; padding: 2px;">
                                <span>${createInfoSpan(target.name, target.description)}</span>
                            </div>
                            <button class="btn-acquire-studio" data-targetid="${target.id}" data-targetname="${target.name}" data-targetcost="${target.cost || 0}" style="padding: 6px 12px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">
                                Adquirir (R$ ${(target.cost || 0).toLocaleString("pt-BR")})
                            </button>
                        </summary>
                        <div style="padding-top: 15px;">
                            <div class="cardText" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div>
                                    ${target.description}
                                    <br><br>
                                    <b>${createInfoSpan('Equipe Inicial', 'Número de funcionários que serão integrados à sua editora com esta aquisição.')}:</b> ${target.employees.length} membro(s)
                                </div>
                                <div>
                                    <b>${createInfoSpan('Conteúdo do Catálogo', 'Propriedades intelectuais que vêm com o estúdio.')}:</b>
                                    <ul style="margin: 5px 0 0 15px; padding: 0; font-size: 0.9em;">
                                        <li>${characters.length} Personagens</li>
                                        <li>${series.length} Séries Ativas</li>
                                    </ul>
                                    <br>
                                    <b>${createInfoSpan('Bônus de Aquisição', 'Ganhos imediatos para sua editora ao concluir a compra.')}:</b>
                                    <ul style="margin: 5px 0 0 15px; padding: 0; font-size: 0.9em;">
                                        <li>+${fans.toLocaleString('pt-BR')} Fãs</li>
                                        <li>+${prestige} Prestígio</li>
                                        <li>+${popularity} Popularidade</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </details>
                `}).join('');
            }
            html += `
                <details id="acquisition-details" style="margin-top: 20px;" ${acquisitionsOpen ? 'open' : ''}>
                    <summary class="cardTitle" style="cursor: pointer; padding: 15px; background-color: #29292e; border-radius: 6px; margin-bottom: 10px;">🎯 Alvos de Aquisição</summary>
                    ${acquisitionHtml}
                </details>
            `;

            html += `<hr style="border-color: #323238; margin: 20px 0;">`;

        
            // Unassigned Employees Card
            const unassigned = CreativeStudioManager.getUnassignedEmployees();
            const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
            const hqName = StudioManager.getActiveStudioData().name;
            html += `
                <div class="card">
                    <div class="cardTitle">Funcionários Não Alocados (${unassigned.length} / ${unassignedCapacity}) - Sede: ${hqName}</div>
                    <div class="cardText">
                        ${unassigned.length > 0 ? 'Funcionários esperando para serem alocados em um estúdio.' : '<i>Nenhum funcionário não alocado no momento.</i>'}
                    </div>
                    <ul style="list-style: none; padding: 0; margin-top: 10px; display: flex; flex-direction: column; gap: 5px;">
                        ${unassigned.map(emp => `
                            <li style="display: flex; justify-content: space-between; align-items: center;">
                                <span>${createInfoSpan(emp.name, createEmployeeTooltip(emp))} (${UIPages.getEmployeeTitle(emp)})</span>
                                <button class="btn-assign-employee" data-empid="${emp.id}" style="padding: 4px 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Alocar</button>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        
            // Creative Studios List
            if (Game.company.creativeStudios.length === 0) {
                html += `<div class="card"><div class="cardText"><i>Nenhum estúdio criativo fundado ainda.</i></div></div>`;
            } else {
                if (typeof StudioSpecializations === 'undefined') {
                    html += `<div class="card" style="border-left: 4px solid #f75a68;"><div class="cardTitle">Erro de Carregamento</div><div class="cardText">Não foi possível carregar as especializações de estúdio. Verifique se o arquivo <b>database/specializations.js</b> existe e está correto.</div></div>`;
                } else {
                    Game.company.creativeStudios.forEach(studio => {
                        const members = CreativeStudioManager.getEmployeesForStudio(studio.id);
                        const leader = members.find(m => m.id === studio.leaderId);
                        const location = StudioManager.catalog.find(l => l.id === studio.locationId) || { name: 'N/A' };
                        const specialization = StudioSpecializations.getById(studio.specializationId) || { name: 'N/A' };
                        const culture = StudioCultures.getById(studio.cultureId) || { name: 'N/A', description: '' };

                        // [NOVO] Tooltip para a localização
                        const locationTooltip = `Capacidade: ${location.capacity}\nManutenção: R$ ${location.upkeep}/mês\nInspiração: ${location.inspiration}`;
                        const isStudioOpen = params.detailsState[studio.id] === undefined ? true : params.detailsState[studio.id];
            
                        html += `
                            <details class="card" ${isStudioOpen ? 'open' : ''} style="border-left: 4px solid #8257e5;" data-details-map="detailsState" data-details-key="${studio.id}">
                                <summary class="cardTitle" style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                                    <div style="display: flex; align-items: center; gap: 10px;">
                                        <img src="${studio.logo || ''}" alt="Logo de ${studio.name}" style="width: 40px; height: 40px; border-radius: 6px; background: #fff; padding: 2px;">
                                        <span>${createInfoSpan(studio.name, `Líder: ${leader ? leader.name : 'N/A'}`)}</span>
                                    </div>
                                    <div class="studio-summary-buttons">
                                        <button class="btn-manage-studio" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer;">Gerenciar</button>
                                        <button class="btn-change-leader" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; cursor: pointer; margin-left: 5px;">Mudar Líder</button>
                                        <button class="btn-dissolve-studio" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; margin-left: 5px;">Dissolver</button>
                                        <button class="btn-terminate-studio" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; margin-left: 5px;">Encerrar</button>
                                    </div>
                                </summary>
                                <div style="padding-top: 15px;">
                                    <div class="cardText">
                                        <b>Instalação:</b> ${createInfoSpan(location.name, locationTooltip)}<br>
                                        <b>Especialização:</b> ${createInfoSpan(specialization.name, specialization.description)}<br>
                                        <b>Cultura:</b> ${createInfoSpan(culture.name, culture.description)}<br>
                                        <b>Líder:</b> ${leader ? createInfoSpan(leader.name, createEmployeeTooltip(leader)) : 'N/A'}<br>
                                        <b>${createInfoSpan('Caixa do Estúdio', 'Dinheiro pertencente ao estúdio, usado para pagar salários e despesas internas.')}:</b> R$ ${studio.cash.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}<br>
                                        <b>${createInfoSpan('Repasse para Editora', 'Porcentagem do lucro de cada revista que é transferida para a editora principal.')}:</b> ${studio.revenueShare !== undefined ? (studio.revenueShare * 100).toFixed(0) : '20'}%<br>
                                        <b>${createInfoSpan('Qualidade do Estúdio', 'Uma média geral das habilidades dos membros do estúdio. Influencia a qualidade dos projetos.')}:</b> ${studio.prestige || 0} ⭐<br>
                                        <div style="margin-top: 8px;">
                                            <button class="btn-deposit-studio" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Depositar</button>
                                            <button class="btn-withdraw-studio" data-studioid="${studio.id}" style="font-size: 0.8rem; padding: 4px 8px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; margin-left: 5px;">Sacar</button>
                                        </div>
                                    </div>
                                    <div class="cardText" style="margin-top: 10px;">
                                        <b>Membros (${members.length} / ${CreativeStudioManager.getStudioCapacity(studio.id)}):</b>
                                        <ul style="list-style: none; padding: 0; margin-top: 5px; display: flex; flex-direction: column; gap: 5px;">
                                            ${members.map(emp => `
                                                <li style="display: flex; justify-content: space-between; align-items: center;">
                                                    <span>${createInfoSpan(emp.name, createEmployeeTooltip(emp))} (${emp.isDirector ? '<b>Diretor</b>' : UIPages.getEmployeeTitle(emp)}) ${emp.id === studio.leaderId ? '<b>(Líder)</b>' : ''}</span>
                                                    ${emp.id !== studio.leaderId ? `<button class="unassign-employee" data-empid="${emp.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Remover</button>` : ''}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </details>
                        `;
                    });
                }
            }
        
            content.innerHTML = html;
        
            // [NOVO] Adiciona um listener genérico para salvar o estado dos <details>
            if (!params.detailsListenerAttached) {
                content.addEventListener('toggle', (event) => {
                    const target = event.target;
                    if (target.tagName === 'DETAILS' && target.dataset.detailsKey && target.dataset.detailsMap) {
                        const key = target.dataset.detailsKey;
                        const mapName = target.dataset.detailsMap;
                        params[mapName] = params[mapName] || {};
                        params[mapName][key] = target.open;
                    }
                }, true);
                params.detailsListenerAttached = true;
            }

            document.getElementById('btnCreateCreativeStudio').onclick = () => UIPages.openCreateStudioModal();

            content.querySelectorAll('.btn-acquire-studio').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    const targetId = e.currentTarget.getAttribute('data-targetid');
                    Game.acquireStudio(targetId);
                };
            });

            content.querySelectorAll('.btn-dissolve-studio').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    CreativeStudioManager.dissolveStudio(e.target.getAttribute('data-studioid'));
                };
            });

            content.querySelectorAll('.btn-terminate-studio').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    CreativeStudioManager.terminateStudio(e.target.getAttribute('data-studioid'));
                };
            });

            content.querySelectorAll('.btn-manage-studio').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    UIPages.openManageStudioModal(e.target.getAttribute('data-studioid'));
                };
            });

            content.querySelectorAll('.btn-deposit-studio').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    UIPages.openTransferMoneyModal(e.target.getAttribute('data-studioid'), 'deposit');
                };
            });

            content.querySelectorAll('.btn-withdraw-studio').forEach(btn => {
                btn.onclick = (e) => UIPages.openTransferMoneyModal(e.target.getAttribute('data-studioid'), 'withdraw');
            });

            content.querySelectorAll('.btn-assign-employee').forEach(btn => {
                btn.onclick = (e) => UIPages.openAssignEmployeeModal(e.target.getAttribute('data-empid'));
            });
        
            content.querySelectorAll('.unassign-employee').forEach(btn => {
                btn.onclick = (e) => CreativeStudioManager.assignEmployee(e.target.getAttribute('data-empid'), 'unassigned');
            });
        
            content.querySelectorAll('.btn-change-leader').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation(); // Impede que o <details> feche
                    UIPages.openChangeLeaderModal(e.target.getAttribute('data-studioid'));
                };
            });

            const detailsElement = document.getElementById('acquisition-details');
            if (detailsElement) {
                detailsElement.addEventListener('toggle', (event) => {
                    params.acquisitionsOpen = event.target.open;
                });
            }
        });

        uiCore.registerPage("employees", (content, title, params) => {
            // Handles two-state view for the employee page (viewing team vs hiring candidates)
            if (Game.company.candidatesForHire && Game.company.candidatesForHire.length > 0) {
                // --- VIEW: HIRING CANDIDATES ---
                if (title) title.innerHTML = "🔎 Talentos Encontrados";
                let html = `
                    <div class="card">
                        <div class="cardTitle">Candidatos Disponíveis</div>
                        <div class="cardText">Analise os perfis abaixo e escolha quem se encaixa melhor na sua equipe. O custo da contratação é o primeiro salário adiantado.</div>
                        <br>
                        <div style="display: flex; gap: 10px;">
                            <button id="btnCancelSearch" style="padding: 8px 14px; cursor: pointer; background: #f75a68; border: none; color: #fff; border-radius: 4px; font-weight: bold;">Cancelar Busca</button> 
                            <button id="btnRefreshSearch" style="padding: 8px 14px; cursor: pointer; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px;">Atualizar Busca (R$ 250)</button>
                        </div>
                    </div>
                `;

                Game.company.candidatesForHire.forEach((cand, index) => {
                    const trait = TraitsDatabase.getTraitById(cand.traitId);

                    html += `
                        <div class="card employee-card">
                            <div class="employee-header" style="display: flex; gap: 15px; align-items: flex-start;">
                                <img src="${cand.faceImage}" alt="Rosto de ${cand.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';">
                                <div style="flex-grow: 1;">
                                    <div>
                                        <span class="employee-name">📌 ${cand.name}</span>, ${cand.age} anos<br>
                                        <span class="employee-role">✍️ ${UIPages.getEmployeeTitle(cand)}</span>
                                    </div>
                                    <div class="employee-actions" style="margin-top: 10px;">
                                        <button class="btn-hire" data-index="${index}">Contratar (R$ ${cand.salary.toLocaleString("pt-BR")})</button>
                                    </div>
                                </div>
                            </div>
                            <div class="employee-details" style="border-top: 1px solid #323238; margin-top: 15px; padding-top: 15px;">
                                <div class="employee-stats">
                                    <pre><code>Criatividade: ${cand.stats.creativity} / ${Math.min(99, (cand.stats.creativity || 0) + 20)}\nProdutividade: ${cand.stats.productivity} / ${Math.min(99, (cand.stats.productivity || 0) + 20)}\nDisciplina:   ${cand.stats.discipline} / ${Math.min(99, (cand.stats.discipline || 0) + 20)}\nLiderança:    ${cand.stats.leadership} / ${Math.min(99, (cand.stats.leadership || 0) + 20)}\nEgo:          ${cand.stats.ego} / ${Math.min(99, (cand.stats.ego || 0) + 20)}\nRelacionamento: ${cand.stats.relationship} / ${Math.min(99, (cand.stats.relationship || 0) + 20)}\nEscrita:      ${cand.stats.escrita || 0} / ${Math.min(99, (cand.stats.escrita || 0) + 20)}\nDesenho:      ${cand.stats.desenho || 0} / ${Math.min(99, (cand.stats.desenho || 0) + 20)}\nColoração:    ${cand.stats.coloracao || 0} / ${Math.min(99, (cand.stats.coloracao || 0) + 20)}\nFama:         ${cand.stats.fama || 0} / ${Math.min(99, (cand.stats.fama || 0) + 20)}</code></pre>
                                </div>
                                <div class="employee-info">
                                    <b>Personalidade:</b> ${trait.name}<br>
                                    <small>${trait.description}</small><br><br>
                                    <b>Experiência:</b> ${cand.experience} anos<br>
                                    <b>Salário Mensal:</b> R$ ${cand.salary.toLocaleString("pt-BR")}
                                </div>
                            </div>
                        </div>
                    `;
                });

                content.innerHTML = html;

                document.getElementById("btnCancelSearch").onclick = () => {
                    Game.company.candidatesForHire = [];
                    UI.refresh();
                };

                document.getElementById("btnRefreshSearch").onclick = () => {
                    const cost = 250;
                    if (Game.company.money < cost) {
                        UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost} para atualizar a busca.`);
                        return;
                    }
                    Game.company.money -= cost;
                    EmployeeManager.generateCandidates();
                };

                content.querySelectorAll('.btn-hire').forEach(btn => {
                    btn.onclick = () => EmployeeManager.hireEmployee(parseInt(btn.getAttribute('data-index')));
                });

            } else {
                // --- VIEW 1: VIEWING CURRENT TEAM ---
                if (title) title.innerHTML = "📌 Funcionários";

                // --- Data Integrity Check: Remove Duplicate Employees ---
                const seenNames = new Map(); // Use a Map to store the employee object itself

                Game.company.employees.forEach(emp => {
                    if (!emp.name) { // Handle cases of corrupted data
                        return; // We will add them back later
                    }
                    const normalizedName = emp.name.trim().toLowerCase();
                    const existing = seenNames.get(normalizedName);

                    if (!existing) {
                        // First time seeing this name, add it to the map
                        seenNames.set(normalizedName, emp);
                    } else {
                        // A duplicate is found. Decide which one to keep.
                        // The user wants to keep the permanent one (!isGuest).
                        if (existing.isGuest && !emp.isGuest) {
                            // The new one is permanent, the existing one is a guest. Replace it.
                            seenNames.set(normalizedName, emp);
                            Game.log(`🧹 Um funcionário convidado duplicado (${existing.name}) foi encontrado e removido para priorizar o funcionário permanente.`);
                        } else if (!existing.isGuest && emp.isGuest) {
                            // The existing one is permanent, the new one is a guest. Do nothing, just log.
                            Game.log(`🧹 Um funcionário convidado duplicado (${emp.name}) foi encontrado e removido para priorizar o funcionário permanente.`);
                        } else {
                            // Both are permanent or both are guests. Keep the first one (existing).
                            Game.log(`🧹 Um funcionário duplicado (${emp.name}) foi encontrado e removido para manter a consistência dos dados.`);
                        }
                    }
                });

                // The map now contains only the employees to be kept.
                const employeesWithNoName = Game.company.employees.filter(e => !e.name);
                Game.company.employees = [...employeesWithNoName, ...Array.from(seenNames.values())];

                const currentStudio = StudioManager.getActiveStudioData(); 
                const activeEmpCount = EmployeeManager.getActiveEmployees().length;
                const capacityLimit = currentStudio ? currentStudio.capacity : 0;

                let html = `
                    <div class="card">
                        <div class="cardTitle">Equipe Criativa (${activeEmpCount} / ${capacityLimit} vagas)</div>
                        <div class="cardText">Gerencie sua equipe, promova gestores, contrate novos talentos ou freelancers para seus projetos.</div>
                        <br>
                        <button id="btnSearchCandidates" style="padding: 8px 14px; cursor: pointer; background: #00b37e; border: none; color: #fff; border-radius: 4px; font-weight: bold;">🔎 Procurar Talentos (R$ 500)</button>
                        <button id="btnHireFreelancer" style="padding: 8px 14px; cursor: pointer; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px;">💼 Contratar Freelancer</button>
                    </div>
                `;

                if (Game.company.employees.length <= 1) { // Only director
                    html += `<div class="card"><div class="cardText"><i>Sua equipe está vazia. Clique em "Procurar Talentos" para começar a contratar.</i></div></div>`;
                }

                // Management Section
                let managementHtml = '';
                params.detailsState = params.detailsState || {};
                const isManagementOpen = params.detailsState['management_section'] === undefined ? true : params.detailsState['management_section'];
                const managementRoles = ['editor_in_chief', 'financial_director', 'market_director', 'social_media'];
                managementRoles.forEach(roleId => {
                    const manager = EmployeeManager.getManagementRole(roleId);
                    managementHtml += UIPages.createManagementRoleCard(manager, roleId);
                });
                html += `<details ${isManagementOpen ? 'open' : ''} data-details-map="detailsState" data-details-key="management_section">
                            <summary class="cardTitle" style="cursor: pointer; padding: 15px; background-color: #29292e; border-radius: 6px; margin-bottom: 10px;">Gestão da Editora</summary>
                            ${managementHtml}</details>`;

                // --- NEW: Group employees by studio ---
                const employeesByStudio = new Map();
                Game.company.employees.forEach(emp => {
                    const studioId = emp.studioId || 'unassigned';
                    if (!employeesByStudio.has(studioId)) {
                        employeesByStudio.set(studioId, []);
                    }
                    employeesByStudio.get(studioId).push(emp);
                });

                const hqName = StudioManager.getActiveStudioData().name;
                const owners = [
                    { id: 'unassigned', name: `Sede: ${hqName} (Não Alocados)` },
                    ...Game.company.creativeStudios
                ];

                owners.forEach(owner => {
                    const employeesInGroup = employeesByStudio.get(owner.id) || [];
                    // Don't render empty groups, except for the unassigned group which should always be visible
                    if (employeesInGroup.length > 0 || owner.id === 'unassigned') {
                        const capacity = owner.id === 'unassigned' ? CreativeStudioManager.getUnassignedCapacity() : CreativeStudioManager.getStudioCapacity(owner.id);
                        const isGroupOpen = params.detailsState[owner.id] === undefined ? true : params.detailsState[owner.id];
                        
                        let groupContentHtml = '';
                        if (employeesInGroup.length > 0) {
                            groupContentHtml += `<div style="display: grid; grid-template-columns: repeat(auto-fill, 320px); gap: 15px; padding-top: 15px;">`;
                            employeesInGroup.forEach(emp => {
                                const index = Game.company.employees.findIndex(e => e.id === emp.id);
                                const trait = TraitsDatabase.getTraitById(emp.traitId);
                                
                                let cardStyle = "background: #202024; margin: 0; display: flex; flex-direction: column; justify-content: space-between;";
                                if (emp.onVacation || emp.inTraining) { // Added emp.inTraining
                                    cardStyle += " opacity: 0.6;";
                                }
                                
                                let imageHtml;
                                if (emp.isDirector && !emp.faceImage) {
                                    imageHtml = `<div style="width: 60px; height: 60px; border-radius: 50%; background: #29292e; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 0.7rem; color: #c4c4cc; padding: 5px;">Defina sua foto na pág. Editora</div>`;
                                } else {
                                    const imageUrl = emp.faceImage || 'img/placeholder_face.png';
                                    imageHtml = `<img src="${imageUrl}" alt="Rosto de ${emp.name}" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';">`;
                                }

                                const isPaid = emp.monthsOwed <= 0;
                                const payButtonDisabled = isPaid ? 'disabled' : '';
                                const payButtonStyle = isPaid 
                                    ? 'background-color: #323238; color: #6c6c80; cursor: not-allowed;' 
                                    : 'background-color: #00875f; color: white; cursor: pointer;';

                                let roleDisplay = UIPages.getEmployeeTitle(emp);
                                if (emp.inTraining) {
                                    roleDisplay += ` (<b style="color: #00b37e;">Em Treinamento</b>)`;
                                }
                                else if (emp.onVacation) {
                                    roleDisplay += ` (<b style="color: #f1ac45;">De Férias</b>)`;
                                }
                                else if (emp.isGuest) {
                                    roleDisplay += ` (<b style="color: #8257e5;">Convidado da ${emp.originalOwnerName}</b>)`;
                                } else if (emp.managementRoleId) {
                                    const managementRole = (typeof EmployeeRoles !== 'undefined') ? EmployeeRoles.getById(emp.managementRoleId) : null;
                                    if (managementRole && roleDisplay !== managementRole.name) {
                                        roleDisplay += ` (<span style="color: #8257e5; font-weight: bold;">${managementRole.name}</span>)`;
                                    }
                                }

                                groupContentHtml += `
                                    <div class="card employee-card" style="${cardStyle}">
                                        <div>
                                            <div style="text-align: center; padding: 10px 10px 0 10px; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                                                ${imageHtml}
                                                <div style="word-break: break-word;">
                                                    <span class="employee-name" style="font-weight: bold; font-size: 1.1em;">${emp.name}</span><br>
                                                    <span class="employee-role" style="font-weight: bold; color: #8d8d99;">${roleDisplay}</span>
                                                </div>
                                            </div>
                                            ${emp.stats ? `
                                            <div class="employee-details" style="display: grid; grid-template-columns: 1fr; gap: 10px; margin-top: 15px; border-top: 1px solid #323238; padding: 15px;">
                                                <div>
                                                    <b>Atributos:</b>
                                                    <div style="display: grid; grid-template-columns: 1fr; gap: 2px; font-size: 0.9em; margin-top: 4px; color: #c4c4cc;">
                                                        <span>Criatividade: ${emp.stats.creativity}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.creativity || 0) + 20)}` : ''}</span>
                                                        <span>Produtividade: ${emp.stats.productivity}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.productivity || 0) + 20)}` : ''}</span>
                                                        <span>Disciplina: ${emp.stats.discipline}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.discipline || 0) + 20)}` : ''}</span>
                                                        <span>Liderança: ${emp.stats.leadership}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.leadership || 0) + 20)}` : ''}</span>
                                                        <span>Ego: ${emp.stats.ego}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.ego || 0) + 20)}` : ''}</span>
                                                        <span>Relacionamento: ${emp.stats.relationship}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.relationship || 0) + 20)}` : ''}</span>
                                                        <span style="margin-top: 5px; border-top: 1px solid #323238; padding-top: 5px;">Escrita: ${emp.stats.escrita || 0}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.escrita || 0) + 20)}` : ''}</span>
                                                        <span>Desenho: ${emp.stats.desenho || 0}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.desenho || 0) + 20)}` : ''}</span>
                                                        <span>Coloração: ${emp.stats.coloracao || 0}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.coloracao || 0) + 20)}` : ''}</span>
                                                        <span>Fama: ${emp.stats.fama || 0}${!emp.isDirector && emp.baseStats ? ` / ${Math.min(99, (emp.baseStats.fama || 0) + 20)}` : ''}</span>
                                                    </div>
                                                </div>
                                                <div class="employee-info" style="border-top: 1px solid #323238; padding-top: 10px; margin-top: 10px;">
                                                    <b>Personalidade:</b> ${trait.name}<br>
                                                    <small>${trait.description}</small>
                                                    ${!emp.isFreelancer && !emp.isGuest ? `<div style="margin-top: 10px;">
                                                        ${!emp.isDirector ? `
                                                            <b>Salário:</b> R$ ${emp.salary.toLocaleString("pt-BR")} | 
                                                            <b style="font-weight: bold; color: ${emp.monthsOwed > 0 ? '#f75a68' : '#00b37e'};">
                                                                ${emp.monthsOwed > 0 ? `Atrasado (${emp.monthsOwed}m)` : 'Em dia'}
                                                            </b><br>
                                                        ` : ''}
                                                        <b style="color: ${emp.stress > 70 ? '#f75a68' : (emp.stress > 40 ? '#f1ac45' : '#c4c4cc')}">Estresse:</b> ${emp.stress || 0} / 100
                                                    </div>` : ''}
                                                </div>
                                                <div class="employee-relationships" style="border-top: 1px solid #323238; padding-top: 10px; margin-top: 10px;">
                                                    <b>Relações:</b>
                                                    <ul style="font-size: 0.9em; padding-left: 15px; margin-top: 4px;">
                                                    ${
                                                        Object.entries(emp.relationships || {}).sort(([, a], [, b]) => Math.abs(b) - Math.abs(a)).slice(0, 2).map(([empId, value]) => {
                                                            const otherEmp = Game.company.employees.find(e => e.id === empId);
                                                            if (!otherEmp) return '';
                                                            let rel_text = '';
                                                            if (value > 50) rel_text = `<span style="color: #00b37e;">Amigo(a)</span>`;
                                                            else if (value > 20) rel_text = `<span>Colega</span>`;
                                                            else if (value < -50) rel_text = `<span style="color: #f75a68;">Rival</span>`;
                                                            else if (value < -20) rel_text = `<span>Desafeto</span>`;
                                                            else return '';

                                                            return `<li>${otherEmp.name}: ${rel_text}</li>`;
                                                        }).join('') || '<li>Nenhuma relação significativa.</li>'
                                                    }
                                                    </ul>
                                                </div>
                                            </div>` : ''}
                                        </div>
                                        <div style="padding: 10px; border-top: 1px solid #323238; display: flex; gap: 5px; justify-content: center; align-items: center; flex-wrap: wrap;">
                                            ${!emp.isDirector && !emp.isFreelancer && !emp.isGuest ? `
                                                <button class="btn-pay-salary" data-empid="${emp.id}" data-months="1" style="font-size: 0.8rem; padding: 4px 8px; border: none; border-radius: 4px; ${payButtonStyle}" title="Pagar 1 Mês (R$ ${emp.salary.toLocaleString('pt-BR')})" ${payButtonDisabled}>Pagar Mês</button>
                                                <button class="btn-pay-salary" data-empid="${emp.id}" data-months="2" style="font-size: 0.8rem; padding: 4px 8px; border: none; border-radius: 4px; ${payButtonStyle}" title="Adiantar 2 Meses (R$ ${(emp.salary * 2).toLocaleString('pt-BR')})" ${payButtonDisabled}>+2 Meses</button>
                                                <button class="btn-send-vacation" data-empid="${emp.id}" style="font-size: 0.8rem; padding: 4px 8px; border: none; border-radius: 4px; background-color: #f1ac45; color: #121214; cursor: pointer;" title="Enviar em Férias" ${emp.onVacation ? 'disabled' : ''}>Férias</button>
                                                <button class="btn-fire" data-index="${index}" style="padding: 4px 8px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Demitir</button>
                                            ` : (emp.isFreelancer || emp.isGuest) ? `<span class="freelancer-tag" style="color: ${emp.isGuest ? '#8257e5' : '#f1ac45'}; font-weight: bold;">${emp.isGuest ? 'Convidado' : 'Freelancer'}</span>` : ''}
                                        </div>
                                    </div>
                                `;
                            });
                            groupContentHtml += `</div>`;
                        } else {
                            groupContentHtml += `<div class="cardText" style="padding: 15px;"><i>Nenhum funcionário neste grupo.</i></div>`;
                        }

                        html += `<details ${isGroupOpen ? 'open' : ''} style="margin-top: 10px;" data-details-map="detailsState" data-details-key="${owner.id}">
                                    <summary class="cardTitle" style="cursor: pointer; padding: 15px; background-color: #29292e; border-radius: 6px;">${owner.name} (${employeesInGroup.length} / ${capacity})</summary>
                                    ${groupContentHtml}
                                 </details>`;
                    }
                });

                content.innerHTML = html; // End of employee list generation

                // [NOVO] Adiciona um listener genérico para salvar o estado dos <details>
                if (!params.detailsListenerAttached) {
                    content.addEventListener('toggle', (event) => {
                        const target = event.target;
                        if (target.tagName === 'DETAILS' && target.dataset.detailsKey && target.dataset.detailsMap) {
                            const key = target.dataset.detailsKey;
                            const mapName = target.dataset.detailsMap;
                            params[mapName] = params[mapName] || {};
                            params[mapName][key] = target.open;
                        }
                    }, true);
                    params.detailsListenerAttached = true;
                }

                const btnSearch = document.getElementById("btnSearchCandidates");
                if (btnSearch) {
                    btnSearch.onclick = () => EmployeeManager.generateCandidates();
                }

                const btnFreelancer = document.getElementById("btnHireFreelancer");
                if (btnFreelancer) {
                    btnFreelancer.onclick = () => UIPages.openHireFreelancerModal();
                }

                content.querySelectorAll('.btn-promote-management').forEach(btn => {
                    btn.onclick = () => UIPages.openPromoteToManagementModal(btn.getAttribute('data-roleid'));
                });

                content.querySelectorAll('.btn-demote-management').forEach(btn => {
                    btn.onclick = (e) => EmployeeManager.demoteManager(e.target.getAttribute('data-empid'));
                });

                content.querySelectorAll('.btn-fire').forEach(btn => {
                    btn.onclick = () => EmployeeManager.fireEmployee(parseInt(btn.getAttribute('data-index')));
                });

                content.querySelectorAll('.btn-pay-salary').forEach(btn => {
                    btn.onclick = (e) => EmployeeManager.paySalary(e.target.getAttribute('data-empid'), e.target.getAttribute('data-months'));
                });

                content.querySelectorAll('.btn-send-vacation').forEach(btn => {
                    btn.onclick = (e) => UIPages.openSendOnVacationModal(e.target.getAttribute('data-empid'));
                });
            }
        });

        uiCore.registerPage("characters", (content, title, params) => {
            if(title) title.innerHTML = "📜 Selos & Personagens";
            params.detailsState = params.detailsState || {};

            let html = `
                <div class="card">
                    <div class="cardTitle">Gerenciamento de Selos e Personagens</div>
                    <div class="cardText">Selos são as marcas criativas da sua editora. Cada selo pertence a um estúdio (ou à editora principal) e contém um catálogo de personagens. Um estúdio só pode usar personagens dos selos que possui.</div>
                    <br>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <button id="btnOpenCreateSealModal" style="padding: 8px 14px; cursor: pointer; background: #00b37e; border: none; color: #fff; border-radius: 4px; font-weight: bold;">🏷️ Criar Novo Selo</button>
                        <button id="btnOpenCharacterModal" style="padding: 8px 14px; cursor: pointer; background: #8257e5; border: none; color: #fff; border-radius: 4px; font-weight: bold;">✨ Criar Personagem</button>
                        <button id="btnEmployeeCreate" style="padding: 8px 14px; cursor: pointer; background: #29292e; border: 1px solid #323238; color: #e1e1e6; border-radius: 4px; font-weight: bold;">👥 Equipe Cria (Escolher)</button>
                        <button id="btnRandomEmployeeCreate" style="padding: 8px 14px; cursor: pointer; background: #1f1f23; border: 1px solid #00b37e; color: #00b37e; border-radius: 4px; font-weight: bold;">🎲 Criação Randômica da Equipe</button>
                    </div>
                </div>
            `;

            const owners = [
                { id: 'unassigned', name: 'Editora Principal (Não Alocados)' },
                ...Game.company.creativeStudios
            ];

            if (Game.company.seals.length === 0) {
                html += `<div class="card"><div class="cardText"><i>Nenhum selo criado ainda. Use o botão acima para criar o primeiro!</i></div></div>`;
            } else {
                owners.forEach(owner => {
                    const sealsOfOwner = ComicsManager.getSealsForOwner(owner.id);
                    if (sealsOfOwner.length > 0) {
                        html += `<div class="card" style="margin-top: 20px;"><div class="cardTitle" style="background: #202024; margin: -15px -15px 10px -15px; padding: 10px 15px; border-radius: 6px 6px 0 0;">Proprietário: ${owner.name}</div></div>`;

                        sealsOfOwner.forEach(seal => {
                            const charactersInSeal = Game.company.characters.filter(c => c.sealId === seal.id);
                            const isSealOpen = params.detailsState[seal.id] === undefined ? true : params.detailsState[seal.id];
                            html += `
                                <details class="card" style="border-left: 4px solid #f1ac45;" ${isSealOpen ? 'open' : ''} data-details-map="detailsState" data-details-key="${seal.id}">
                                    <summary class="cardTitle" style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                                        <span>🏷️ ${seal.name} (${charactersInSeal.length})</span>
                                        ${seal.id !== 'seal_default' ? `
                                            <div style="display: flex; gap: 5px; align-items: center;">
                                                <button class="btn-move-seal" data-sealid="${seal.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; cursor: pointer;">Mover</button>
                                                <button class="btn-dissolve-seal" data-sealid="${seal.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer;">Dissolver</button>
                                                <button class="btn-forget-seal" data-sealid="${seal.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Esquecer</button>
                                            </div>
                                        ` : ''}
                                    </summary>
                                    <div class="cardText" style="margin-top: 10px;">
                                        ${charactersInSeal.length > 0 ? `
                                            <table style="width: 100%;" class="data-table">
                                                <thead><tr><th></th><th>Nome</th><th>Poder Principal</th><th>Criador</th><th>Popularidade</th><th>Ações</th></tr></thead>
                                                <tbody>
                                                ${charactersInSeal.map(char => `
                                                    <tr>
                                                        <td><img src="${char.faceImage || 'img/placeholder_face.png'}" alt="Rosto de ${char.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';"></td>
                                                        <td><b>${char.name}</b><br><small>(${char.archetype})</small></td>
                                                        <td>⚡ ${char.power || 'N/A'}</td>
                                                        <td><small>${char.creator || 'N/A'}</small></td>
                                                        <td>⭐ ${char.popularity}</td>
                                                        <td>
                                                            <button class="btn-move-character" data-charid="${char.id}" style="font-size: 0.8rem; padding: 2px 6px;">Mover</button>
                                                            ${!char.isLicensed ? `<button class="btn-forget-character" data-charid="${char.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; margin-left: 5px;">Esquecer</button>` : ''}
                                                        </td>
                                                    </tr>
                                                `).join('')}</tbody>
                                            </table>
                                        ` : '<i>Nenhum personagem neste selo.</i>'}
                                    </div>
                                </details>
                            `;
                        });
                    }
                });
            }

            
            const charactersWithoutSeal = Game.company.characters.filter(c => !c.sealId);
            if (charactersWithoutSeal.length > 0) {
                html += `
                    <div class="card" style="margin-top: 20px;">
                        <div class="cardTitle" style="background: #f75a68; margin: -15px -15px 10px -15px; padding: 10px 15px; border-radius: 6px 6px 0 0;">Personagens Sem Selo (Recém-Adquiridos)</div>
                        <div class="cardText">
                            <p>Estes personagens foram adquiridos ou licenciados e precisam ser movidos para um selo existente.</p>
                            <table style="width: 100%;" class="data-table">
                                <thead><tr><th></th><th>Nome</th><th>Poder Principal</th><th>Criador</th><th>Popularidade</th><th>Ações</th></tr></thead>
                                <tbody>
                                ${charactersWithoutSeal.map(char => `
                                    <tr>
                                        <td><img src="${char.faceImage || 'img/placeholder_face.png'}" alt="Rosto de ${char.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';"></td>
                                        <td><b>${char.name}</b><br><small>(${char.archetype})</small></td>
                                        <td>⚡ ${char.power || 'N/A'}</td>
                                        <td><small>${char.creator || 'N/A'}</small></td>
                                        <td>⭐ ${char.popularity}</td>
                                        <td>
                                            <button class="btn-move-character" data-charid="${char.id}" style="font-size: 0.8rem; padding: 2px 6px;">Mover para Selo</button>
                                            ${!char.isLicensed ? `<button class="btn-forget-character" data-charid="${char.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; margin-left: 5px;">Esquecer</button>` : ''}
                                        </td>
                                    </tr>
                                `).join('')}</tbody>
                            </table>
                        </div>
                    </div>
                `;
            }
            
            content.innerHTML = html;

            // [NOVO] Adiciona um listener genérico para salvar o estado dos <details>
            if (!params.detailsListenerAttached) {
                content.addEventListener('toggle', (event) => {
                    const target = event.target;
                    if (target.tagName === 'DETAILS' && target.dataset.detailsKey && target.dataset.detailsMap) {
                        const key = target.dataset.detailsKey;
                        const mapName = target.dataset.detailsMap;
                        params[mapName] = params[mapName] || {};
                        params[mapName][key] = target.open;
                    }
                }, true);
                params.detailsListenerAttached = true;
            }

            document.getElementById("btnOpenCreateSealModal").onclick = () => UIPages.openCreateSealModal();
            document.getElementById("btnOpenCharacterModal").onclick = () => UIPages.openCreateCharacterModal();
            document.getElementById("btnEmployeeCreate").onclick = () => UIPages.openEmployeeCreationModal();
            document.getElementById("btnRandomEmployeeCreate").onclick = () => UIPages.triggerRandomEmployeeCreation();

            content.querySelectorAll('.btn-forget-character').forEach(btn => {
                btn.onclick = (e) => CharacterManager.forgetCharacter(e.target.getAttribute('data-charid'));
            });
            content.querySelectorAll('.btn-dissolve-seal').forEach(btn => {
                btn.onclick = (e) => {
                    e.preventDefault(); // Impede que o <details> feche ao clicar no botão
                    ComicsManager.dissolveSeal(e.target.getAttribute('data-sealid'));
                };
            });
            content.querySelectorAll('.btn-forget-seal').forEach(btn => {
                btn.onclick = (e) => {
                    e.preventDefault(); // Impede que o <details> feche ao clicar no botão
                    ComicsManager.forgetSeal(e.target.getAttribute('data-sealid'));
                };
            });
            content.querySelectorAll('.btn-move-character').forEach(btn => {
                btn.onclick = (e) => UIPages.openMoveCharacterModal(e.target.getAttribute('data-charid'));
            });
            content.querySelectorAll('.btn-move-seal').forEach(btn => {
                btn.onclick = (e) => {
                    e.preventDefault(); // Impede que o <details> feche ao clicar no botão
                    UIPages.openMoveSealModal(e.target.getAttribute('data-sealid'));
                };
            });
        });

        uiCore.registerPage("comics", (content, title, params) => {
            if(title) title.innerHTML = "📖 Séries Mensais";

            const editorInChief = EmployeeManager.getManagementRole('editor_in_chief');

            let html = `
                <div class="card">
                    <div class="cardTitle">Gerenciamento de Séries</div>
                    <div class="cardText">Lance novas séries através de seus estúdios criativos ou comissione o trabalho para editoras externas.</div>
                    <br>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <button id="btnOpenComicModal" style="padding: 8px 14px; cursor: pointer; background: #00b37e; border: none; color: #fff; border-radius: 4px; font-weight: bold;">🚀 Lançar Nova Série</button>
                        <button id="btnOpenCommissionModal" style="padding: 8px 14px; cursor: pointer; background: #8257e5; border: none; color: #fff; border-radius: 4px; font-weight: bold;">🤝 Comissionar Série Externa</button>
                        <button id="btnRandomComic" style="padding: 8px 14px; cursor: pointer; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; font-weight: bold;">🎲 Equipe Lança Série Aleatória</button>
                    </div>
                </div>
            `;

            const activeSeries = Game.company.ongoingSeries.filter(s => s.status === 'active');
            const pausedSeries = Game.company.ongoingSeries.filter(s => s.status === 'paused');
            const cancelledSeries = Game.company.ongoingSeries.filter(s => s.status === 'cancelled');
            const maxSeries = ComicsManager.getMaxSeriesLimit();
    
            html += `<div class="card"><div class="cardText"><b>Limite de Séries Ativas:</b> ${activeSeries.length} / ${maxSeries} (definido pela Liderança do Editor-Chefe e Produtividade do Diretor Editorial)</div></div>`;

            if (pausedSeries.length > 0) {
                html += `<div class="card" style="margin-top: 20px;"><div class="cardTitle">Séries Pausadas (Aguardando Equipe)</div></div>`;
                pausedSeries.forEach(series => {
                    const genre = ComicsManager.genres.find(g => g.id === series.genreId) || { name: 'N/A' };
                    const format = ComicsManager.getFormatById(series.formatId) || { name: 'N/A' };
                    const periodicity = ComicsManager.getPeriodicityById(series.periodicityId) || { name: 'N/A' };
                    html += ` 
                        <div class="card" style="border-left: 4px solid #f75a68;">
                            <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                                <span>${series.baseTitle}</span>
                                <div>
                                    <button class="btn-change-team" data-id="${series.id}" style="padding: 4px 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem; margin-right: 5px;">Definir Equipe</button>
                                    <button class="btn-cancel-series" data-id="${series.id}" style="padding: 4px 8px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Cancelar</button>
                                </div>
                            </div>
                            <div class="cardText">
                                <b>Estúdio:</b> ${series.studioName || 'N/A'}<br>
                                <b>Gênero:</b> ${genre.name} | <b>Formato:</b> ${format.name} (${periodicity.name})<br>
                                <b>Personagem:</b> ${series.character}<br>
                                <b style="color: #f75a68;">PRODUÇÃO PAUSADA:</b> Esta série precisa de uma equipe criativa para ser (re)iniciada.
                            </div>
                        </div>
                    `;
                });
            }

            if (activeSeries.length === 0 && pausedSeries.length === 0) {
                html += `<div class="card"><div class="cardText"><i>Nenhuma série em publicação. Use o botão acima para lançar a primeira!</i></div></div>`;
            }

            if (activeSeries.length > 0) {
                html += `<div class="card"><div class="cardTitle">Séries Ativas</div></div>`;
                activeSeries.forEach(series => {
                    // [NOVO] Helper para criar spans com tooltips
                    const createInfoSpan = (text, tooltip) => {
                        if (!tooltip) return text;
                        // Adiciona um estilo simples para indicar que o texto tem uma dica
                        return `<span title="${tooltip}" style="text-decoration: underline dotted; cursor: help;">${text}</span>`;
                    };

                    // [NOVO] Helper para criar o tooltip de um membro da equipe
                    const createTeamMemberSpan = (employee, roleIcon) => {
                        if (!employee) {
                            return `${roleIcon}N/A`;
                        }
                        const tooltip = `Função: ${UIPages.getEmployeeTitle(employee)}\n` +
                                        `--------------------------\n` +
                                        `Criatividade: ${employee.stats.creativity} | Produtividade: ${employee.stats.productivity}\n` +
                                        `Disciplina: ${employee.stats.discipline} | Liderança: ${employee.stats.leadership}\n` +
                                        `Ego: ${employee.stats.ego} | Relacionamento: ${employee.stats.relationship}\n` +
                                        `--------------------------\n` +
                                        `Escrita: ${employee.stats.escrita || 0} | Desenho: ${employee.stats.desenho || 0}\n` +
                                        `Coloração: ${employee.stats.coloracao || 0} | Fama: ${employee.stats.fama || 0}`;
                        return createInfoSpan(`${roleIcon}${employee.name.split(' ')[0]}`, tooltip);
                    };

                    // Lógica para determinar a cor do botão de publicação
                    const getPublishButtonStyle = (series) => {                            
                        if (!series.lastPublishedDate || series.currentIssue === 0) {
                            return 'background: #f75a68; color: #fff;'; // Vermelho (Pronto para publicar)
                        }

                        const periodicity = ComicsManager.getPeriodicityById(series.periodicityId);
                        if (!periodicity) {
                            return 'background: #f75a68; color: #fff;'; // Vermelho (Padrão se formato inválido)
                        }

                        // Função auxiliar para calcular o total de dias a partir de um objeto de tempo.
                        const getTotalDays = (time) => (time.year * 365) + (time.month * 31) + time.day;
                        const daysSincePublication = getTotalDays(Game.time) - getTotalDays(series.lastPublishedDate);

                        let isOnSchedule = false;
                        if (periodicity.id === 'monthly') {
                            if (series.lastPublishedDate.month === Game.time.month && series.lastPublishedDate.year === Game.time.year) {
                                isOnSchedule = true;
                            }
                        } else { // For daily, weekly, etc.
                            isOnSchedule = daysSincePublication < periodicity.days;
                        }

                        if (isOnSchedule) {
                            return 'background: #f1ac45; color: #121214;'; // Amarelo (Em dia)
                        }

                        return 'background: #f75a68; color: #fff;'; // Vermelho (Hora de publicar / Atrasado)
                    };
                    const publishButtonStyle = getPublishButtonStyle(series);

                    const lastIssue = series.history[series.history.length - 1] || { sales: 0, tiragem: 0, quality: 0, isSoldOut: false };
                    const writer = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.writerId));
                    const artist = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.artistId));
                    const editor = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.editorId));
                    const coverArtist = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.coverArtistId));
                    const inker = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.inkerId));
                    const colorist = Game.company.employees.find(e => e.id === (series.creativeTeam && series.creativeTeam.coloristId));
                    const genre = ComicsManager.genres.find(g => g.id === series.genreId) || { name: 'N/A' };

                    // [NOVO] Tooltip para o estúdio
                    const studio = CreativeStudioManager.getStudioById(series.studioId);
                    let studioTooltip = 'Estúdio não encontrado.';
                    if (studio) {
                        const specialization = StudioSpecializations.getById(studio.specializationId) || { name: 'N/A' };
                        const culture = StudioCultures.getById(studio.cultureId) || { name: 'N/A' };
                        const leader = Game.company.employees.find(e => e.id === studio.leaderId);
                        studioTooltip = `Líder: ${leader ? leader.name : 'N/A'}\n` +
                                        `Especialização: ${specialization.name}\n` +
                                        `Cultura: ${culture.name}\n` +
                                        `Caixa: R$ ${studio.cash.toLocaleString('pt-BR')}`;
                    }

                    const format = ComicsManager.getFormatById(series.formatId) || { name: 'N/A' };
                    const periodicity = ComicsManager.getPeriodicityById(series.periodicityId) || { name: 'N/A' };
                    const isWebcomic = format.id === 'webcomic';
                    
                    let statusDisplay = `<b>Edição Atual:</b> #${series.currentIssue}`;
                    if (series.status === 'paused') {
                        statusDisplay = `<b style="color: #f75a68;">PRODUÇÃO PAUSADA</b>`;
                    } else if (series.currentIssue > 0 && series.lastPublishedDate) {
                        const pubDate = series.lastPublishedDate;
                        statusDisplay += ` (Publicada em: ${pubDate.day}/${pubDate.month}/${pubDate.year})`;
                    }

                    let qualityBreakdownHtml = '';
                    if (series.isOutsourced) {
                        qualityBreakdownHtml = `<div class="quality-breakdown"><small><i>Análise de qualidade indisponível para séries comissionadas.</i></small></div>`;
                    } else {
                        // For internal series, always show the breakdown. Use 'N/A' for missing scores (e.g., newly acquired series).
                        // [NOVO] Adiciona tooltips para cada item da análise de qualidade
                        const scores = lastIssue.qualityScores || {};
                        qualityBreakdownHtml = `
                            <div class="quality-breakdown">
                                <small>
                                ${createInfoSpan(`Argumento: ${scores.plot ?? 'N/A'}`, "Influenciado pela 'Escrita' e 'Criatividade' do Roteirista.")} |
                                ${createInfoSpan(`Diálogos: ${scores.dialogue ?? 'N/A'}`, "Influenciado pela 'Escrita' e 'Relacionamento' do Roteirista.")} <br>
                                ${createInfoSpan(`Arte: ${scores.art ?? 'N/A'}`, "Influenciado pelo 'Desenho' e 'Criatividade' do Desenhista.")} |
                                ${createInfoSpan(`Arte-Final: ${scores.inking ?? 'N/A'}`, "Influenciado pelo 'Desenho' e 'Disciplina' do Arte-finalista.")} |
                                ${createInfoSpan(`Capa: ${scores.cover ?? 'N/A'}`, "Influenciado pelo 'Desenho' e 'Criatividade' do Capista.")} |
                                ${createInfoSpan(`Cores: ${scores.colors ?? 'N/A'}`, "Influenciado pela 'Coloração' e 'Criatividade' do Colorista.")} |
                                ${createInfoSpan(`Diagramação: ${scores.layout ?? 'N/A'}`, "Influenciado pela 'Criatividade' do Editor e do Desenhista.")} |
                                ${createInfoSpan(`Edição: ${scores.editing ?? 'N/A'}`, "Influenciado pela 'Disciplina' e 'Criatividade' do Editor.")} |
                                ${createInfoSpan(`Afinidade: ${scores.genreAffinity > 0 ? '+' : ''}${scores.genreAffinity ?? 'N/A'}`, "Bônus/penalidade baseado na afinidade da equipe com o gênero da série.")}
                                </small>
                            </div>
                        `;
                    }

                    let lastIssueStatsHtml = '';
                    if (lastIssue.issue) { // Check if there is a last issue
                        if (isWebcomic) {
                            lastIssueStatsHtml = ` | ${createInfoSpan(`Leitores: ${lastIssue.sales.toLocaleString("pt-BR")}`, "Os leitores são influenciados pela Popularidade da Série, base de Fãs da editora, Prestígio, Fama da equipe e tendências de mercado.")}`;
                        } else {
                            lastIssueStatsHtml = ` | ${createInfoSpan(`Vendas: ${lastIssue.sales.toLocaleString("pt-BR")}`, "As vendas são influenciadas pela Popularidade da Série, base de Fãs da editora, Prestígio, Fama da equipe e tendências de mercado. O valor final é limitado pela tiragem.")} / ${lastIssue.tiragem.toLocaleString("pt-BR")} 📦 
                                ${lastIssue.isSoldOut ? '<b style="color: #f1ac45;">(ESGOTADO)</b>' : ''}`;
                        }
                    }


                    html += `
                        <div class="card" style="border-left: 4px solid ${series.isOutsourced ? '#8257e5' : (series.status === 'paused' ? '#f75a68' : '#00b37e')};">
                            <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                                <span>${series.baseTitle} ${series.isLate ? '<span style="color: #f75a68; font-weight: bold; font-size: 0.9rem;"> (ATRASADO!)</span>' : ''}</span>
                                <div>
                                    ${!series.isOutsourced ? `<button class="btn-publish-issue" data-id="${series.id}" style="padding: 4px 8px; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem; margin-right: 5px; ${publishButtonStyle}">Publicar Ed. #${series.currentIssue + 1}</button>` : ''}
                                    ${!series.isOutsourced && series.currentIssue >= ((series.lastCollectedIssue || 0) + 6) ? `<button class="btn-create-collection" data-id="${series.id}" style="padding: 4px 8px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; font-size: 0.8rem; margin-right: 5px;">Criar Coletânea</button>` : ''}
                                    ${!series.isOutsourced ? `<button class="btn-change-team" data-id="${series.id}" style="padding: 4px 8px; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem; margin-right: 5px;">Mudar Equipe</button>` : ''}
                                    <button class="btn-cancel-series" data-id="${series.id}" style="padding: 4px 8px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Cancelar</button>
                                </div>
                            </div>
                            <div class="cardText">
                                ${series.isOutsourced ? 
                                    `<b>Comissionado para:</b> ${series.studioName}<br>
                                     ${statusDisplay}`
                                    : 
                                    `<b>Estúdio:</b> ${createInfoSpan(series.studioName, studioTooltip)}<br>
                                     <b>Equipe:</b> ${createTeamMemberSpan(writer, '✍️')}, ${createTeamMemberSpan(artist, '🎨')}, ${createTeamMemberSpan(inker, '✒️')}, ${createTeamMemberSpan(colorist, '🖌️')}, ${createTeamMemberSpan(coverArtist, '🖼️')}, ${createTeamMemberSpan(editor, '📋')}<br>
                                     ${statusDisplay}`
                                }<br>
                                <b>Gênero:</b> ${genre.name} | <b>Formato:</b> ${format.name} (${periodicity.name})<br>
                                <b>Popularidade da Série:</b> ${createInfoSpan(series.popularity.toLocaleString("pt-BR") + ' 📈', "A popularidade aumenta com a qualidade de cada edição e com o sucesso de campanhas de marketing. Ela influencia diretamente o potencial de vendas.")}<br>
                                <hr style="border-color: #323238; margin: 8px 0;">
                                <b>Última Edição:</b>
                                ${createInfoSpan(`Qualidade ${lastIssue.quality} ⭐`, "A qualidade final é uma média ponderada das pontuações de Argumento, Diálogos, Arte, etc., influenciada pela sinergia da equipe e um fator de aleatoriedade.")}
                                ${lastIssueStatsHtml}
                                ${qualityBreakdownHtml}
                            </div>
                        </div>
                    `;
                });
            }

            if (cancelledSeries.length > 0) {
                html += `<div class="card" style="margin-top: 20px;"><div class="cardTitle">Histórico de Publicações</div></div>`;
                cancelledSeries.forEach(series => {
                    html += `
                        <div class="card" style="border-left: 4px solid #8d8d99; opacity: 0.7;">
                            <div class="cardTitle">${series.baseTitle}</div>
                            <div class="cardText">
                                <b>Edições Publicadas:</b> ${series.currentIssue}<br>
                                <b>Total de Vendas:</b> ${series.totalSales.toLocaleString("pt-BR")} 📦<br>
                                <b>Lucro Total:</b> R$ ${series.totalRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </div>
                        </div>
                    `;
                });
            }

            content.innerHTML = html;

            document.getElementById("btnOpenComicModal").onclick = () => {
                if (activeSeries.length >= maxSeries) {
                UIPages.openInfoModal("Limite de Séries Atingido", `Você atingiu o limite de ${maxSeries} séries ativas. Cancele uma série ou melhore as habilidades dos seus gestores (Editor-Chefe e Diretor Editorial) para publicar mais.`);
                    return;
                }
                UIPages.openPublishComicModal();
            };
            document.getElementById("btnRandomComic").onclick = () => ComicsManager.randomPublishByEmployee();
            document.getElementById("btnOpenCommissionModal").onclick = () => UIPages.openCommissionModal();

            content.querySelectorAll('.btn-change-team').forEach(btn => {
                btn.onclick = () => UIPages.openChangeTeamModal(btn.getAttribute('data-id'));
            });

            content.querySelectorAll('.btn-cancel-series').forEach(btn => {
                btn.onclick = () => ComicsManager.cancelSeries(btn.getAttribute('data-id'));
            });

            content.querySelectorAll('.btn-publish-issue').forEach(btn => {
                btn.onclick = () => {
                    const seriesId = btn.getAttribute('data-id');
                    const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
                    if (series && series.formatId === 'webcomic') {
                        // For webcomics, publish directly without asking for print run.
                        ComicsManager.publishPlayerIssue(seriesId, 0); // Pass a dummy value, it will be ignored for webcomics.
                    } else {
                        UIPages.openPrintRunModal(seriesId);
                    }
                };
            });

            content.querySelectorAll('.btn-create-collection').forEach(btn => {
                btn.onclick = () => UIPages.openCreateCollectionModal(btn.getAttribute('data-id'));
            });
        });

        uiCore.registerPage("economy", (content, title, params) => {
            if(title) title.innerHTML = "💰 Economia";

            const totals = (typeof EconomyManager !== 'undefined' && EconomyManager.calculateMonthlyTotals) ? EconomyManager.calculateMonthlyTotals() : { income: 0, expenses: 0, salaries: 0, net: 0 };
            const balance = Game.company.money;

            let html = `
                <div class="card">
                    <div class="cardTitle">Balanço Financeiro (Estimativa Mensal)</div>
                    <div class="cardText">Uma visão geral das suas finanças estimadas para o próximo mês, baseada no desempenho recente.</div>
                    <table class="studio-stats-table" style="margin-top: 15px;">
                        <tr>
                            <td>Receitas (Séries, etc.)</td>
                            <td style="color: #00b37e;">R$ ${totals.income.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                        <tr>
                            <td>Despesas (Manutenção, etc.)</td>
                            <td style="color: #f75a68;">R$ ${(totals.expenses - totals.salaries).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                        <tr>
                            <td>Salários</td>
                            <td style="color: #f75a68;">R$ ${totals.salaries.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                        <tr style="font-weight: bold;">
                            <td>Lucro/Prejuízo Líquido</td>
                            <td style="color: ${totals.net >= 0 ? '#00b37e' : '#f75a68'};">R$ ${totals.net.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                        <tr style="font-weight: bold; font-size: 1.1rem;">
                            <td>Caixa Atual da Editora</td>
                            <td>R$ ${balance.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        </tr>
                    </table>
                </div>
            `;

            html += `<div class="card" style="margin-top: 20px;"><div class="cardTitle">Saúde Financeira dos Estúdios</div></div>`;

            if (Game.company.creativeStudios.length > 0) {
                html += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">`;
                Game.company.creativeStudios.forEach(studio => {
                    html += `
                        <div class="card">
                            <div class="cardTitle">${studio.name}</div>
                            <div class="cardText" style="font-size: 1.1rem; font-weight: bold;">
                                R$ ${studio.cash.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
            } else {
                html += `<div class="card"><div class="cardText"><i>Nenhum estúdio criativo fundado.</i></div></div>`;
            }

            const financialDirector = EmployeeManager.getManagementRole('financial_director');
            if (financialDirector) {
                const autoPayFee = 500;
                const autoPayStatus = Game.company.autoPayUnassignedSalaries;
                html += `
                    <div class="card" style="margin-top: 20px; border-left: 4px solid ${autoPayStatus ? '#00b37e' : '#f75a68'};">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Pagamento Automático de Salários</span>
                            <button id="btnToggleAutoPay" style="padding: 6px 12px; background: ${autoPayStatus ? '#f75a68' : '#00b37e'}; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">
                                ${autoPayStatus ? 'Desativar' : 'Ativar'}
                            </button>
                        </div>
                        <div class="cardText">
                            Seu Diretor Financeiro, <b>${financialDirector.name}</b>, pode gerenciar automaticamente o pagamento dos salários dos funcionários <b>não alocados</b>.<br><br>
                            - <b>Custo do Serviço:</b> R$ ${autoPayFee.toLocaleString('pt-BR')} por mês.<br>
                            - <b>Efeito no Diretor:</b> Aumenta o estresse do diretor a cada mês que o serviço é utilizado.
                        </div>
                    </div>
                `;
            }

            let loanHtml = '';
            const loan = Game.company.loan;

            if (loan) {
                const payoffAmount = loan.monthlyPayment * loan.remainingPayments;
                loanHtml = `
                    <div class="card" style="margin-top: 20px; border-left: 4px solid #f75a68;">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Empréstimo Ativo</span>
                            <button id="btnPayOffLoan" style="padding: 6px 12px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; font-weight: bold;">
                                Quitar (R$ ${payoffAmount.toLocaleString('pt-BR')})
                            </button>
                        </div>
                        <div class="cardText">
                            Você possui uma dívida ativa com o banco.
                            <table class="studio-stats-table" style="margin-top: 10px;">
                                <tr>
                                    <td>Valor da Parcela Mensal</td>
                                    <td>R$ ${loan.monthlyPayment.toLocaleString('pt-BR')}</td>
                                </tr>
                                <tr>
                                    <td>Parcelas Restantes</td>
                                    <td>${loan.remainingPayments}</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                `;
            } else {
                loanHtml = `
                    <div class="card" style="margin-top: 20px;">
                        <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Empréstimos Bancários</span>
                            <button id="btnRequestLoan" style="padding: 6px 12px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Pegar Empréstimo</button>
                        </div>
                        <div class="cardText">Precisa de um impulso financeiro? O banco pode oferecer um empréstimo para alavancar suas operações, mas cuidado com os juros.</div>
                    </div>
                `;
            }

            html += loanHtml;

            // Seção de Investimentos
            if (typeof InvestmentManager !== 'undefined') {
                if (InvestmentManager.isUnlocked()) {
                    const investment = Game.company.investment;
                    const profit = investment.total - investment.principal;
                    const hasInvestedThisMonth = investment.hasInvestedThisMonth || false;
                    const investButtonDisabled = hasInvestedThisMonth ? 'disabled' : '';
                    const investButtonStyle = hasInvestedThisMonth 
                        ? 'background-color: #323238; color: #6c6c80; cursor: not-allowed;' 
                        : 'background-color: #00b37e; color: #fff; cursor: pointer;';
                    html += `
                        <div class="card" style="margin-top: 20px; border-left: 4px solid #f1ac45;">
                            <div class="cardTitle">Portfólio de Investimentos</div>
                            <div class="cardText">
                                Seu Diretor Financeiro, <b>${EmployeeManager.getManagementRole('financial_director').name}</b>, está gerenciando um portfólio de baixo risco.
                                <table class="studio-stats-table" style="margin-top: 10px;">
                                    <tr>
                                        <td>Valor Total Investido</td>
                                        <td>R$ ${investment.total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                    </tr>
                                    <tr>
                                        <td>Lucro Acumulado</td>
                                        <td style="color: ${profit >= 0 ? '#00b37e' : '#f75a68'};">R$ ${profit.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                    </tr>
                                </table>
                                <div style="margin-top: 15px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                                    <button id="btnInvest" style="padding: 6px 12px; border: none; border-radius: 4px; ${investButtonStyle}" ${investButtonDisabled}>Investir R$ 1.000</button>
                                    <button id="btnWithdrawInvestment" style="padding: 6px 12px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Resgatar Tudo</button>
                                </div>
                            </div>
                        </div>
                    `;
                } else {
                    html += `
                        <div class="card" style="margin-top: 20px;">
                            <div class="cardTitle">Portfólio de Investimentos</div>
                            <div class="cardText">
                                <i>Seu Diretor Financeiro precisa de <b>75 ou mais de Disciplina</b> para desbloquear o acesso a investimentos de baixo risco.</i>
                            </div>
                        </div>
                    `;
                }
            }

            content.innerHTML = html;

            if (financialDirector) {
                document.getElementById('btnToggleAutoPay').onclick = () => {
                    Game.company.autoPayUnassignedSalaries = !Game.company.autoPayUnassignedSalaries;
                    const status = Game.company.autoPayUnassignedSalaries ? 'ativado' : 'desativado';
                    Game.log(`💰 O pagamento automático de salários para não alocados foi ${status}.`);
                    UI.refresh();
                };
            }

            // Add new event listeners for loans
            if (loan) {
                document.getElementById('btnPayOffLoan').onclick = () => LoanManager.payOffLoan();
            } else {
                document.getElementById('btnRequestLoan').onclick = () => UIPages.openLoanModal();
            }

            // Adiciona event listeners para investimentos
            if (typeof InvestmentManager !== 'undefined' && InvestmentManager.isUnlocked()) {
                const investBtn = document.getElementById('btnInvest');
                if (investBtn) {
                    investBtn.onclick = function() {
                        this.disabled = true;
                        const success = InvestmentManager.invest(1000);
                        if (!success) {
                            this.disabled = false; // Re-enable on failure
                        }
                    };
                }
                const withdrawBtn = document.getElementById('btnWithdrawInvestment');
                if (withdrawBtn) withdrawBtn.onclick = () => InvestmentManager.withdraw();
            }
        });

        uiCore.registerPage("competitors", (content, title, params) => {
            if(title) title.innerHTML = "🗯 Concorrentes";

            const editorInChief = EmployeeManager.getManagementRole('editor_in_chief');
            if (!editorInChief) {
                content.innerHTML = `<div class="card"><div class="cardTitle">Acesso Bloqueado</div><div class="cardText">Você precisa de um <b>Editor-Chefe</b> para analisar a concorrência.</div></div>`;
                return;
            }
            
            let html = `
                <div class="card">
                    <div class="cardTitle">Cenário Editorial Global</div>
                    <div class="cardText">O mercado é dinâmico. Clique em uma editora para ver mais detalhes.</div>
                </div>
            `;

            const competitorsByCountry = AIManager.getAllCompetitorStates().reduce((acc, comp) => {
                const country = comp.country || 'Desconhecido';
                if (!acc[country]) {
                    acc[country] = [];
                }
                acc[country].push(comp);
                return acc;
            }, {});

            const sortedCountries = Object.keys(competitorsByCountry).sort();

            for (const country of sortedCountries) {
                html += `<div class="card"><div class="cardTitle">${country}</div></div>`;
                
                html += `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 15px;">`;
                
                competitorsByCountry[country].forEach(comp => {
                    html += `
                        <div class="card clickable-card" data-id="${comp.id}">
                            <div class="cardTitle" style="display: flex; align-items: center; gap: 10px;">
                                <img src="${comp.logo || ''}" alt="Logo de ${comp.name}" style="width: 40px; height: 40px; border-radius: 6px; background: #fff; padding: 2px;">
                                <span>${comp.name}</span>
                            </div>
                            <div class="cardText">
                                📊 <b>Mercado:</b> ${comp.marketShare.toFixed(2)}%<br>
                                ⭐ <b>Prestígio:</b> ${comp.prestige.toLocaleString("pt-BR")}
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
                html += `<hr style="border-color: #323238; margin: 20px 0;">`;
            }

            content.innerHTML = html;

            content.querySelectorAll('.clickable-card').forEach(card => {
                card.onclick = () => {
                    const competitorId = card.getAttribute('data-id');
                    uiCore.showPage('competitor_details', { competitorId: competitorId });
                };
            });
        });

        uiCore.registerPage("competitor_details", (content, title, params) => {
            const competitorId = params.competitorId;
            const competitorBaseData = CompaniesDatabase.getCompanyById(competitorId);
            const competitorState = AIManager.getCompetitorState(competitorId);
            const activeTab = params.activeTab || 'studios';
            params.detailsState = params.detailsState || {};

            if (!competitorBaseData) {
                if(title) title.innerHTML = "Concorrente Não Encontrado";
                content.innerHTML = `<div class="card"><div class="cardText">O concorrente com o ID '${competitorId}' não foi encontrado.</div><br><button id="btnBackToCompetitors">Voltar</button></div>`;
                document.getElementById('btnBackToCompetitors').onclick = () => uiCore.showPage('competitors');
                return;
            }

            if(title) title.innerHTML = `🗯️ Detalhes: ${competitorState.name}`;

            const mainInfoHtml = `
                <div class="card">
                    <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="display: flex; align-items: center; gap: 10px;">
                            <img src="${competitorState.logo || ''}" alt="Logo de ${competitorState.name}" style="width: 40px; height: 40px; border-radius: 6px; background: #fff; padding: 2px;">
                            ${competitorState.name} (${competitorBaseData.country})
                        </span>
                        <button id="btnBackToCompetitors" style="padding: 6px 12px; background: #29292e; border: 1px solid #323238; color: #fff; border-radius: 4px; cursor: pointer;">Voltar à Lista</button>
                    </div>
                    <div class="cardText">${competitorBaseData.description}</div>
                    <div class="cardText" style="margin-top: 10px; display: flex; gap: 20px; flex-wrap: wrap; border-top: 1px solid #323238; padding-top: 10px;">
                        <span>💰 <b>Caixa:</b> R$ ${competitorState.cash.toLocaleString("pt-BR")}</span>
                        <span>📊 <b>Mercado:</b> ${competitorState.marketShare.toFixed(2)}%</span>
                        <span>⭐ <b>Prestígio:</b> ${competitorState.prestige.toLocaleString("pt-BR")}</span>
                    </div>
                </div>
            `;

            const studiosHtml = (() => {
                const acquiredIds = new Set(Game.company.acquiredStudios || []);
                const availableTargets = (competitorState.acquirableStudios || []).filter(target => !acquiredIds.has(target.id));
                if (availableTargets.length > 0) {
                    return availableTargets.map(target => {
                        const seriesTitles = new Set();
                        const studioId = target.id;
                        const studioName = target.name;
                        const localCompetitorState = AIManager.getCompetitorState(competitorId);

                        (Game.company.ongoingSeries || []).forEach(series => {
                            if (series.isOutsourced && (series.studioId === studioId || series.studioName === studioName)) {
                                seriesTitles.add(series.baseTitle);
                            }
                        });

                        if (localCompetitorState && localCompetitorState.showcasedSeries && (localCompetitorState.showcasedSeries.studioId === studioId || localCompetitorState.showcasedSeries.studioName === studioName)) {
                            seriesTitles.add(localCompetitorState.showcasedSeries.baseTitle);
                        }

                        if (target.series) {
                            target.series.forEach(s => seriesTitles.add(s.baseTitle));
                        }
                        return `
                            <div class="card" style="margin-bottom: 15px; background: #202024;">
                                <div class="cardTitle" style="display: flex; justify-content: space-between; align-items: center;">
                                    <span style="display: flex; align-items: center; gap: 10px;">
                                        <img src="${target.logo || ''}" alt="Logo de ${target.name}" style="width: 40px; height: 40px; border-radius: 6px; background: #fff; padding: 2px;">
                                        ${target.name}
                                    </span>
                                    <button class="btn-acquire-studio" data-targetid="${target.id}" data-targetname="${target.name}" data-targetcost="${target.cost}" style="padding: 6px 12px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">
                                        Adquirir (R$ ${target.cost.toLocaleString("pt-BR")})
                                    </button>
                                </div>
                                <div class="cardText">
                                    ${target.description}<br><br>
                                    <b>Equipe Inicial:</b> ${target.employees.length} membro(s) <br>
                                    <b>Séries em Andamento:</b> ${seriesTitles.size}
                                </div>
                            </div>
                        `;
                    }).join('');
                } else {
                    return '<i>Nenhum estúdio disponível para aquisição desta editora no momento.</i>';
                }
            })();

            const seriesHtml = (() => {
                // This now uses the dedicated rendering function from the manager
                // which is more robust and detailed.
                return CompetitorSeriesManager.renderActiveSeries(competitorState);
            })();

            const employeesHtml = (() => {
                const acquiredIds = new Set(Game.company.acquiredStudios || []);
                const availableStudios = (competitorState.acquirableStudios || []).filter(studio => !acquiredIds.has(studio.id));
                
                if (availableStudios.length === 0 || availableStudios.every(s => !s.employees || s.employees.length === 0)) {
                    return '<i>Nenhum funcionário notável listado para esta editora.</i>';
                }

                let html = '';

                availableStudios.forEach(studio => { // Loop through each studio of the competitor
                    const employeesInStudio = studio.employees || [];
                    const isStudioGroupOpen = params.detailsState[studio.id] === undefined ? true : params.detailsState[studio.id];
                    if (employeesInStudio.length > 0) {
                        let studioContentHtml = '';
                        studioContentHtml += '<div style="display: grid; grid-template-columns: repeat(auto-fill, 280px); gap: 15px; padding-top: 15px;">';
                        employeesInStudio.forEach(emp => {
                            const trait = TraitsDatabase.getTraitById(emp.traitId);
                            const empId = emp.id || emp.name; // Fallback for older saves
                            const roleDisplay = UIPages.getEmployeeTitle(emp);

                            studioContentHtml += `
                                <div class="card employee-card" style="background: #202024; margin: 0; display: flex; flex-direction: column;">
                                    <div style="text-align: center; padding: 10px 10px 0 10px; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                                        <img src="${emp.faceImage || 'img/placeholder_face.png'}" alt="Rosto de ${emp.name}" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';">
                                        <div style="word-break: break-word;">
                                            <span class="employee-name" style="font-weight: bold; font-size: 1.1em;">${emp.name}</span><br>
                                            <span class="employee-role" style="font-weight: bold; color: #8d8d99;">${roleDisplay}</span>
                                        </div>
                                    </div>
                                    ${emp.stats ? `
                                    <div class="employee-details" style="display: grid; grid-template-columns: 1fr; gap: 10px; margin-top: 15px; border-top: 1px solid #323238; padding-top: 15px;">
                                        <div>
                                            <b>Atributos:</b>
                                            <div style="display: grid; grid-template-columns: 1fr; gap: 2px; font-size: 0.9em; margin-top: 4px; color: #c4c4cc;">
                                                <span>Criatividade: ${emp.stats.creativity} / ${Math.min(99, (emp.stats.creativity || 0) + 20)}</span>
                                                <span>Produtividade: ${emp.stats.productivity} / ${Math.min(99, (emp.stats.productivity || 0) + 20)}</span>
                                                <span>Disciplina: ${emp.stats.discipline} / ${Math.min(99, (emp.stats.discipline || 0) + 20)}</span>
                                                <span>Liderança: ${emp.stats.leadership} / ${Math.min(99, (emp.stats.leadership || 0) + 20)}</span>
                                                <span>Ego: ${emp.stats.ego} / ${Math.min(99, (emp.stats.ego || 0) + 20)}</span>
                                                <span>Relacionamento: ${emp.stats.relationship} / ${Math.min(99, (emp.stats.relationship || 0) + 20)}</span>
                                                <span style="margin-top: 5px; border-top: 1px solid #323238; padding-top: 5px;">Escrita: ${emp.stats.escrita || 0} / ${Math.min(99, (emp.stats.escrita || 0) + 20)}</span>
                                                <span>Desenho: ${emp.stats.desenho || 0} / ${Math.min(99, (emp.stats.desenho || 0) + 20)}</span>
                                                <span>Coloração: ${emp.stats.coloracao || 0} / ${Math.min(99, (emp.stats.coloracao || 0) + 20)}</span>
                                                <span>Fama: ${emp.stats.fama || 0} / ${Math.min(99, (emp.stats.fama || 0) + 20)}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="employee-info">
                                                <b>Personalidade:</b> ${trait ? trait.name : 'N/A'}<br>
                                                <small>${trait ? trait.description : ''}</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div style="padding: 10px; border-top: 1px solid #323238; display: flex; gap: 10px; justify-content: center;">
                                        <button class="btn-poach-employee" data-competitorid="${competitorId}" data-empid="${empId}" style="padding: 6px 12px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Fazer Proposta</button>
                                        <button class="btn-invite-employee" data-competitorid="${competitorId}" data-empid="${empId}" style="padding: 6px 12px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Convidar para Projeto</button>
                                    </div>` : ''}
                                </div>
                            `;
                        });
                        studioContentHtml += '</div>';

                        html += `<details ${isStudioGroupOpen ? 'open' : ''} style="margin-top: 10px;" data-details-map="detailsState" data-details-key="${studio.id}">
                                    <summary class="cardTitle" style="cursor: pointer; padding: 15px; background-color: #202024; border-radius: 6px;">Estúdio: ${studio.name} (${employeesInStudio.length})</summary>
                                    ${studioContentHtml}
                                 </details>`;
                    }
                });

                if (html === '') {
                    return '<i>Nenhum funcionário notável listado para esta editora.</i>';
                }

                return html;
            })();

            const charactersHtml = (() => {
                let html = '';
                // Começa com os estúdios do estado atual do concorrente
                const owners = [...(competitorState.acquirableStudios || [])];
                const unassignedOwnerId = `unassigned_${competitorId}`;

                // Verifica se existem selos que pertencem à "holding" da editora
                if ((competitorState.seals || []).some(s => s.ownerId === unassignedOwnerId)) {
                    // Adiciona um proprietário virtual para exibir esses selos
                    owners.push({ id: unassignedOwnerId, name: `${competitorState.name} (Holding)` });
                }

                if (!competitorState.seals || competitorState.seals.length === 0) {
                    return '<div class="cardText"><i>Esta editora não possui selos conhecidos.</i></div>';
                }

                // Agrupa os selos por proprietário para facilitar a renderização
                const sealsByOwner = competitorState.seals.reduce((acc, seal) => {
                    if (!acc[seal.ownerId]) acc[seal.ownerId] = [];
                    acc[seal.ownerId].push(seal);
                    return acc;
                }, {});

                owners.forEach(owner => {
                    const sealsOfOwner = sealsByOwner[owner.id];
                    if (sealsOfOwner && sealsOfOwner.length > 0) {
                        html += `<div class="card" style="margin-top: 20px;"><div class="cardTitle" style="background: #202024; margin: -15px -15px 10px -15px; padding: 10px 15px; border-radius: 6px 6px 0 0;">Proprietário: ${owner.name}</div></div>`;

                        sealsOfOwner.forEach(seal => {
                            const charactersInSeal = (competitorState.characters || []).filter(c => c.sealId === seal.id);
                            const isSealOpen = params.detailsState[seal.id] === undefined ? true : params.detailsState[seal.id];
                            html += `
                                <details class="card" style="border-left: 4px solid #f1ac45;" ${isSealOpen ? 'open' : ''} data-details-map="detailsState" data-details-key="${seal.id}">
                                    <summary class="cardTitle" style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;">
                                        <span>🏷️ ${seal.name} (${charactersInSeal.length})</span>
                                    </summary>
                                    <div class="cardText" style="margin-top: 10px;">
                                        ${charactersInSeal.length > 0 ? `
                                            <table style="width: 100%;" class="data-table">
                                                <thead><tr><th></th><th>Nome</th><th>Poder Principal</th><th>Criador(es)</th><th>Popularidade</th><th>Ações</th></tr></thead>
                                                <tbody>
                                                ${charactersInSeal.map(char => `
                                                    <tr>
                                                        <td><img src="${char.faceImage || 'img/placeholder_face.png'}" alt="Rosto de ${char.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; background: #29292e;" onerror="this.onerror=null; this.src='img/placeholder_face.png';"></td>
                                                        <td><b>${char.name}</b><br><small>(${char.archetype || 'N/A'})</small></td>
                                                        <td>⚡ ${char.power || 'N/A'}</td>
                                                        <td><small>${char.creator || 'N/A'}</small></td>
                                                        <td style="text-align: right;">⭐ ${char.popularity || 0}</td>
                                                        <td style="text-align: right;">
                                                            <button class="btn-license-character" data-competitorid="${competitorId}" data-charid="${char.id}" style="font-size: 0.8rem; padding: 2px 6px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Licenciar</button>
                                                        </td>
                                                    </tr>
                                                `).join('')}
                                                </tbody>
                                            </table>
                                        ` : '<i>Nenhum personagem conhecido neste selo.</i>'}
                                    </div>
                                </details>
                            `;
                        });
                    }
                });
                
                if (html === '') {
                    return '<div class="cardText"><i>Nenhum selo ou personagem encontrado para esta editora.</i></div>';
                }

                return html;
            })();

            let html = `
                ${mainInfoHtml}

                <!-- Tabs -->
                <div class="tab-nav" style="display: flex; gap: 5px; margin-bottom: -1px; margin-top: 20px;">
                    <button class="tab-button ${activeTab === 'studios' ? 'active' : ''}" data-tab="studios" style="padding: 10px 15px; border: 1px solid #323238; background: ${activeTab === 'studios' ? '#29292e' : '#202024'}; color: ${activeTab === 'studios' ? '#fff' : '#c4c4cc'}; cursor: pointer; border-radius: 6px 6px 0 0; border-bottom: ${activeTab === 'studios' ? '1px solid #29292e' : 'none'};">🌙 Estúdios</button>
                    <button class="tab-button ${activeTab === 'series' ? 'active' : ''}" data-tab="series" style="padding: 10px 15px; border: 1px solid #323238; border-bottom: ${activeTab === 'series' ? '1px solid #29292e' : 'none'}; background: ${activeTab === 'series' ? '#29292e' : '#202024'}; color: ${activeTab === 'series' ? '#fff' : '#c4c4cc'}; cursor: pointer; border-radius: 6px 6px 0 0;">📖 Séries</button>
                    <button class="tab-button ${activeTab === 'employees' ? 'active' : ''}" data-tab="employees" style="padding: 10px 15px; border: 1px solid #323238; border-bottom: ${activeTab === 'employees' ? '1px solid #29292e' : 'none'}; background: ${activeTab === 'employees' ? '#29292e' : '#202024'}; color: ${activeTab === 'employees' ? '#fff' : '#c4c4cc'}; cursor: pointer; border-radius: 6px 6px 0 0;">📌 Funcionários</button>
                    <button class="tab-button ${activeTab === 'characters' ? 'active' : ''}" data-tab="characters" style="padding: 10px 15px; border: 1px solid #323238; border-bottom: ${activeTab === 'characters' ? '1px solid #29292e' : 'none'}; background: ${activeTab === 'characters' ? '#29292e' : '#202024'}; color: ${activeTab === 'characters' ? '#fff' : '#c4c4cc'}; cursor: pointer; border-radius: 6px 6px 0 0;">📜 Personagens</button>
                </div>

                <div class="tab-content-container" style="border: 1px solid #323238; border-radius: 0 6px 6px 6px; padding: 15px; background: #29292e;">
                    <div id="tab-studios" class="tab-pane ${activeTab === 'studios' ? 'active' : ''}" style="display: ${activeTab === 'studios' ? 'block' : 'none'};">
                        ${studiosHtml}
                    </div>
                    <div id="tab-series" class="tab-pane ${activeTab === 'series' ? 'active' : ''}" style="display: ${activeTab === 'series' ? 'block' : 'none'};">
                        ${seriesHtml}
                    </div>
                    <div id="tab-employees" class="tab-pane ${activeTab === 'employees' ? 'active' : ''}" style="display: ${activeTab === 'employees' ? 'block' : 'none'};">
                        ${employeesHtml}
                    </div>
                    <div id="tab-characters" class="tab-pane ${activeTab === 'characters' ? 'active' : ''}" style="display: ${activeTab === 'characters' ? 'block' : 'none'};">
                        ${charactersHtml}
                    </div>
                </div>
            `;

            content.innerHTML = html;

            // [NOVO] Adiciona um listener genérico para salvar o estado dos <details>
            if (!params.detailsListenerAttached) {
                content.addEventListener('toggle', (event) => {
                    const target = event.target;
                    if (target.tagName === 'DETAILS' && target.dataset.detailsKey && target.dataset.detailsMap) {
                        const key = target.dataset.detailsKey;
                        const mapName = target.dataset.detailsMap;
                        params[mapName] = params[mapName] || {};
                        params[mapName][key] = target.open;
                    }
                }, true);
                params.detailsListenerAttached = true;
            }

            document.getElementById('btnBackToCompetitors').onclick = () => uiCore.showPage('competitors');

            content.querySelectorAll('.btn-acquire-studio').forEach(btn => {
                btn.onclick = (e) => {
                    const targetId = e.currentTarget.getAttribute('data-targetid');
                    Game.acquireStudio(targetId);
                };
            });

            content.querySelectorAll('.btn-poach-employee').forEach(btn => {
                btn.onclick = (e) => EmployeeManager.poachEmployee(e.target.getAttribute('data-competitorid'), e.target.getAttribute('data-empid'));
            });

            content.querySelectorAll('.btn-invite-employee').forEach(btn => {
                btn.onclick = (e) => EmployeeManager.inviteForProject(e.target.getAttribute('data-competitorid'), e.target.getAttribute('data-empid'));
            });

            // Tab switching logic
            content.querySelectorAll('.tab-button').forEach(button => {
                button.onclick = (e) => {
                    const tabId = e.target.getAttribute('data-tab');

                    // Salva o estado da aba nos parâmetros da página para que persista após um refresh
                    params.activeTab = tabId;

                    content.querySelectorAll('.tab-button').forEach(btn => {
                        btn.classList.remove('active');
                        btn.style.background = '#202024';
                        btn.style.color = '#c4c4cc';
                        btn.style.borderBottom = 'none';
                    });
                    content.querySelectorAll('.tab-pane').forEach(pane => {
                        pane.style.display = 'none';
                    });

                    e.target.classList.add('active');
                    e.target.style.background = '#29292e';
                    e.target.style.color = '#fff';
                    e.target.style.borderBottom = '1px solid #29292e';

                    const activePane = content.querySelector(`#tab-${tabId}`);
                    if (activePane) activePane.style.display = 'block';
                };
            });
        });

        uiCore.registerPage("ranking", (content, title, params) => {
            if(title) title.innerHTML = "🏆 Ranking";
            
            let html = `
                <div class="card">
                    <div class="cardTitle">Rankings do Mercado</div>
                    <div class="cardText">Esta página está em desenvolvimento. Futuramente, aqui você poderá ver os rankings de séries mais vendidas, personagens mais populares e o desempenho das editoras.</div>
                </div>
            `;

            content.innerHTML = html;
        });
    }, // End of registerAll function

    openPrintRunModal: function(seriesId) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) return;

        const lastIssue = series.history.length > 0 ? series.history[series.history.length - 1] : null;
        const format = ComicsManager.getFormatById(series.formatId);

        // Sugestão de tiragem inteligente
        let suggestedPrintRun = 5000; // Padrão
        if (lastIssue) {
            // Se esgotou, sugere a demanda potencial. Se não, sugere as vendas da última edição + 10%.
            suggestedPrintRun = lastIssue.isSoldOut ? (lastIssue.potentialSales || lastIssue.sales * 1.2) : lastIssue.sales * 1.1;
        }
        suggestedPrintRun = Math.max(1000, Math.ceil(suggestedPrintRun / 100) * 100); // Arredonda para cima

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Defina a tiragem para a edição <b>#${series.currentIssue + 1}</b> de "${series.baseTitle}".</p>
                <p>O custo de impressão é de <b>R$ ${format.cost.toFixed(2)}</b> por cópia.</p>
                
                <label>Quantidade para Imprimir (Tiragem):</label>
                <input type="number" id="inputPrintRun" value="${suggestedPrintRun}" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">

                <button id="btnConfirmPrintRun" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Confirmar e Publicar</button>
            </div>
        `;
        UI.openModal("Definir Tiragem", modalHtml);

        document.getElementById("btnConfirmPrintRun").onclick = () => {
            const printRun = document.getElementById("inputPrintRun").value;
            if (ComicsManager.publishPlayerIssue(seriesId, printRun)) {
                UI.closeModal();
            }
        };
    },

    openCreateCollectionModal: function(seriesId) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) return;

        const lastCollectedIssue = series.lastCollectedIssue || 0;
        const issuesToCollectCount = series.currentIssue - lastCollectedIssue;
        const collectionNumber = Math.floor(lastCollectedIssue / 6) + 1;
        const suggestedTitle = `${series.baseTitle} Vol. ${collectionNumber}`;
        const suggestedPrintRun = Math.max(2000, Math.floor(series.popularity * 50));

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Crie uma coletânea (encadernado) para as edições <b>#${lastCollectedIssue + 1} a #${series.currentIssue}</b> (${issuesToCollectCount} edições) de "${series.baseTitle}".</p>
                <p>Coletâneas têm um custo de produção maior, mas também um preço de venda mais alto e podem aumentar o prestígio da sua editora.</p>
                
                <label>Título da Coletânea:</label>
                <input type="text" id="inputCollectionTitle" value="${suggestedTitle}" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">

                <label>Tiragem:</label>
                <input type="number" id="inputCollectionPrintRun" value="${suggestedPrintRun}" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">

                <button id="btnConfirmCollection" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Publicar Coletânea</button>
            </div>
        `;
        UI.openModal("Criar Coletânea", modalHtml);

        document.getElementById("btnConfirmCollection").onclick = () => {
            const title = document.getElementById("inputCollectionTitle").value;
            const printRun = document.getElementById("inputCollectionPrintRun").value;

            if (!title) {
                UIPages.openInfoModal("Título Necessário", "A coletânea precisa de um título.");
                return;
            }

            if (ComicsManager.createCollectedEdition(seriesId, title, printRun)) {
                UI.closeModal();
            }
        };
    },

    openCreateCharacterModal: function() {
        const archetypes = ArchetypesDatabase.getArchetypesList();
        const optionsHtml = archetypes.map(a => `<option value="${a}">${a}</option>`).join("");
        const powersHtml = PowersDatabase.list.map(p => `<option value="${p.name}">${p.name} (${p.category})</option>`).join("");

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label>Nome do Personagem:</label>
                <input type="text" id="inputCharName" placeholder="Ex: Capitão Cômico" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                
                <label>Arquétipo / Estilo:</label>
                <select id="selectCharArchetype" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${optionsHtml}
                </select>

                <label>Poder Principal:</label>
                <select id="selectCharPower" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${powersHtml}
                </select>

                <button id="btnSaveCharacter" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Salvar Personagem</button>
            </div>
        `;

        UI.openModal("Novo Personagem (Diretor)", modalHtml);

        document.getElementById("btnSaveCharacter").onclick = () => {
            const nameInput = document.getElementById("inputCharName").value.trim();
            const archetype = document.getElementById("selectCharArchetype").value;
            const power = document.getElementById("selectCharPower").value;

            if(!nameInput) {
                UIPages.openInfoModal("Nome Necessário", "Por favor, digite o nome do personagem.");
                return;
            }

            const faceImageUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(nameInput)}`;

            const newCharacter = {
                id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                name: nameInput,
                archetype: archetype,
                power: power,
                faceImage: faceImageUrl,
                creator: Game.company.director,
                popularity: 0,
                lastUsed: { ...Game.time },
                sealId: 'seal_default' // Automatically assign to the main publisher's seal
            };

            Game.company.characters.push(newCharacter);
            Game.log(`📜 O personagem "${newCharacter.name}" (${newCharacter.archetype} - ${newCharacter.power}) foi criado por ${Game.company.director}.`);
            
            UI.closeModal();
            UI.refresh();
            UI.showPage("characters");
        };
    },

    openEmployeeCreationModal: function() {
        const activeEmployees = Game.company.employees.filter(e => !e.isFreelancer);

        if(activeEmployees.length === 0) {
            UIPages.openInfoModal("Equipe Vazia", "Você precisa contratar funcionários contratados na aba 'Funcionários' para colocá-los para criar personagens!");
            return;
        }

        const archetypes = ArchetypesDatabase.getArchetypesList();
        const optionsHtml = activeEmployees.map(emp => `<option value="${emp.id}">${emp.name} (${UIPages.getEmployeeTitle(emp)})</option>`).join('');
        const archOptions = archetypes.map(a => `<option value="${a}">${a}</option>`).join("");
        const powersHtml = PowersDatabase.list.map(p => `<option value="${p.name}">${p.name} (${p.category})</option>`).join("");

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label>Escolher Funcionário Criador:</label>
                <select id="selectEmpName" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${optionsHtml}
                </select>

                <label>Nome do Personagem:</label>
                <input type="text" id="inputEmpCharName" placeholder="Ex: Sombra Noturna" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                
                <label>Arquétipo:</label>
                <select id="selectEmpArchetype" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${archOptions}
                </select>

                <label>Poder Principal:</label>
                <select id="selectEmpPower" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${powersHtml}
                </select>

                <button id="btnSaveEmpCharacter" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Atribuir Criação</button>
            </div>
        `;

        UI.openModal("Criar Personagem via Funcionário", modalHtml);

        document.getElementById("btnSaveEmpCharacter").onclick = () => {
            const empId = document.getElementById("selectEmpName").value;
            const nameInput = document.getElementById("inputEmpCharName").value.trim();
            const archetype = document.getElementById("selectEmpArchetype").value;
            const power = document.getElementById("selectEmpPower").value;
            const employee = activeEmployees.find(e => e.id === empId);

            if(!nameInput) {
                UIPages.openInfoModal("Nome Necessário", "Por favor, digite o nome do personagem.");
                return;
            }
            if (!employee) {
                UIPages.openInfoModal("Erro", "Funcionário criador não encontrado!");
                return;
            }

            const faceImageUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(nameInput)}`;

            const newCharacter = {
                id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                name: nameInput,
                archetype: archetype,
                power: power,
                faceImage: faceImageUrl,
                creator: employee.name + " (" + UIPages.getEmployeeTitle(employee) + ")",
                popularity: Math.floor((employee.stats.creativity + employee.stats.discipline) / 15),
                lastUsed: { ...Game.time },
                sealId: 'seal_default' // Automatically assign to the main publisher's seal
            };

            Game.company.characters.push(newCharacter);
            Game.log(`📜 O funcionário ${employee.name} criou o personagem "${newCharacter.name}".`);
            
            UI.closeModal();
            UI.refresh();
            UI.showPage("characters");
        };
    },

    triggerRandomEmployeeCreation: function() {
        const activeEmployees = Game.company.employees.filter(e => !e.isFreelancer);

        if(activeEmployees.length === 0) {
            UIPages.openInfoModal("Equipe Vazia", "Você precisa contratar funcionários na aba 'Funcionários' para que eles possam criar personagens aleatórios!");
            return;
        }

        const randomEmp = activeEmployees[Math.floor(Math.random() * activeEmployees.length)];
        const archetypes = ArchetypesDatabase.getArchetypesList();
        const randomArchetype = archetypes[Math.floor(Math.random() * archetypes.length)];
        const generatedName = ArchetypesDatabase.getRandomGeneratedName(randomArchetype);
        const randomPower = PowersDatabase.getRandomPower();
        const faceImageUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(generatedName)}`;

        const newCharacter = {
            id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            name: generatedName,
            archetype: randomArchetype,
            power: randomPower.name,
            faceImage: faceImageUrl,
            creator: randomEmp.name + " (" + UIPages.getEmployeeTitle(randomEmp) + ")",
            popularity: Math.floor((randomEmp.stats.creativity) / 10),
            lastUsed: { ...Game.time },
            sealId: 'seal_default' // Automatically assign to the main publisher's seal
        };

        Game.company.characters.push(newCharacter);
        Game.log(`🎲 ${randomEmp.name} teve uma ideia inspirada e criou o personagem "${newCharacter.name}" (${newCharacter.archetype} - ${newCharacter.power}).`);

        UI.refresh();
        UI.showPage("characters");
    },

    openCreateStudioModal: function() {
        const unassigned = CreativeStudioManager.getUnassignedEmployees();
        if (unassigned.length === 0) {
            UIPages.openInfoModal("Líder Necessário", "Você precisa de funcionários não alocados para liderar um novo estúdio.");
            return;
        }

        if (typeof StudioSpecializations === 'undefined' || !StudioSpecializations.list) {
            UIPages.openInfoModal("Erro Crítico", "O banco de dados de especializações de estúdio não foi carregado. Verifique se o arquivo 'database/specializations.js' está incluído corretamente no index.html e não contém erros.");
            console.error("StudioSpecializations object is missing or invalid.");
            return;
        }

        if (typeof StudioCultures === 'undefined' || !StudioCultures.list) {
            UIPages.openInfoModal("Erro Crítico", "O banco de dados de culturas de estúdio não foi carregado. Verifique se o arquivo 'database/cultures.js' está incluído corretamente no index.html e não contém erros.");
            console.error("StudioCultures object is missing or invalid.");
            return;
        }

        const ownedLocations = Game.company.studios.map(s => StudioManager.catalog.find(cat => cat.id === s.id)).filter(Boolean);

        const leaderOptions = unassigned.map(emp => `<option value="${emp.id}">${emp.name} (${UIPages.getEmployeeTitle(emp)})</option>`).join('');
        const specializationOptions = StudioSpecializations.list.map(spec => `<option value="${spec.id}" title="${spec.description}">${spec.name}</option>`).join('');
        const cultureOptions = StudioCultures.list.map(cul => `<option value="${cul.id}" title="${cul.description}">${cul.name}</option>`).join('');
        const locationOptions = ownedLocations.map(loc => `<option value="${loc.id}">${loc.name} (Capacidade: ${loc.capacity})</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label>Nome do Novo Estúdio:</label>
                <input type="text" id="inputStudioName" placeholder="Ex: Estúdio Fênix" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">

                <label>Líder do Estúdio:</label>
                <select id="selectStudioLeader" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${leaderOptions}
                </select>

                <label>Especialização do Estúdio:</label>
                <select id="selectStudioSpecialization" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${specializationOptions}
                </select>

                <label>Cultura do Estúdio:</label>
                <select id="selectStudioCulture" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${cultureOptions}
                </select>

                <label>Instalação (Sede Física):</label>
                <select id="selectStudioLocation" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${locationOptions}
                </select>

                <button id="btnConfirmCreateStudio" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Fundar Estúdio (R$ 5.000)</button>
            </div>
        `;

        UI.openModal("Fundar Novo Estúdio Criativo", modalHtml);

        document.getElementById("btnConfirmCreateStudio").onclick = () => {
            const studioName = document.getElementById("inputStudioName").value;
            const leaderId = document.getElementById("selectStudioLeader").value;
            const specializationId = document.getElementById("selectStudioSpecialization").value;
            const cultureId = document.getElementById("selectStudioCulture").value;
            const locationId = document.getElementById("selectStudioLocation").value;

            if (studioName && leaderId && specializationId && cultureId && locationId) {
                if (CreativeStudioManager.createStudio(studioName, leaderId, specializationId, cultureId, locationId)) {
                    UI.closeModal();
                }
            } else {
                UIPages.openInfoModal("Campos Incompletos", "Por favor, preencha todos os campos.");
            }
        };
    },
    
    openAssignEmployeeModal: function(employeeId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;

        if (Game.company.creativeStudios.length === 0) {
            UIPages.openInfoModal("Nenhum Estúdio Criativo", "Você precisa fundar um Estúdio Criativo primeiro para poder alocar funcionários.");
            return;
        }

        const studioButtons = Game.company.creativeStudios.map(studio => 
            `<button class="modal-choice-button assign-to-studio-btn" data-studioid="${studio.id}">${studio.name}</button>`
        ).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione o estúdio para alocar <b>${employee.name}</b>:</p>
                <div style="max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 5px; margin-right: -5px;">
                    ${studioButtons}
                </div>
            </div>
        `;

        UI.openModal(`Alocar ${employee.name}`, modalHtml);

        document.querySelectorAll('.assign-to-studio-btn').forEach(btn => {
            btn.onclick = (e) => {
                const studioId = e.target.getAttribute('data-studioid');
                CreativeStudioManager.assignEmployee(employeeId, studioId);
                UI.closeModal();
            };
        });
    },

    openChangeLeaderModal: function(studioId) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const members = CreativeStudioManager.getEmployeesForStudio(studioId);
        const potentialLeaders = members.filter(m => m.id !== studio.leaderId);

        if (potentialLeaders.length === 0) {
            UIPages.openInfoModal("Sem Candidatos", `Não há outros funcionários no estúdio "${studio.name}" para assumir a liderança.`);
            return;
        }

        const leaderButtons = potentialLeaders.map(emp => 
            `<button class="modal-choice-button change-leader-btn" data-leaderid="${emp.id}">${emp.name} (${UIPages.getEmployeeTitle(emp)})</button>`
        ).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione o novo líder para o estúdio <b>${studio.name}</b>:</p>
                ${leaderButtons}
            </div>
        `;

        UI.openModal(`Mudar Liderança de ${studio.name}`, modalHtml);

        document.querySelectorAll('.change-leader-btn').forEach(btn => {
            btn.onclick = (e) => {
                const newLeaderId = e.target.getAttribute('data-leaderid');
                CreativeStudioManager.changeLeader(studioId, newLeaderId);
                UI.closeModal();
            };
        });
    },

    openManageStudioModal: function(studioId) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione uma ação para gerenciar o estúdio <b>${studio.name}</b>.</p>
                <button class="modal-choice-button" id="btn-manage-spec-culture">Mudar Especialização & Cultura</button>
                <button class="modal-choice-button" id="btn-manage-location">Mudar Sede Física</button>
                <button class="modal-choice-button" id="btn-manage-revenue-share">Definir Repasse de Lucro</button>
            </div>
        `;

        const modalElement = UI.openModal(`Gerenciar Estúdio: ${studio.name}`, modalHtml);

        modalElement.querySelector('#btn-manage-spec-culture').onclick = () => {
            UI.closeModal(); this.openChangeStudioSpecAndCultureModal(studioId);
        };
        modalElement.querySelector('#btn-manage-location').onclick = () => {
            UI.closeModal(); this.openChangeStudioLocationModal(studioId);
        };
        modalElement.querySelector('#btn-manage-revenue-share').onclick = () => {
            UI.closeModal(); this.openSetRevenueShareModal(studioId);
        };
    },

    openChangeStudioSpecAndCultureModal: function(studioId) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const specializationOptions = StudioSpecializations.list.map(spec => 
            `<option value="${spec.id}" ${studio.specializationId === spec.id ? 'selected' : ''}>${spec.name}</option>`
        ).join('');

        const cultureOptions = StudioCultures.list.map(cul => 
            `<option value="${cul.id}" ${studio.cultureId === cul.id ? 'selected' : ''}>${cul.name}</option>`
        ).join('');

        const cost = 10000;

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Mudar a especialização ou a cultura de um estúdio requer tempo e investimento para retreinar a equipe e adaptar os processos. Custo: R$ ${cost.toLocaleString('pt-BR')}.</p>
                
                <label>Nova Especialização:</label>
                <select id="selectNewSpecialization" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${specializationOptions}</select>

                <label>Nova Cultura:</label>
                <select id="selectNewCulture" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${cultureOptions}</select>

                <button id="btnConfirmManageStudio" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Confirmar Mudanças (R$ ${cost.toLocaleString('pt-BR')})</button>
            </div>
        `;

        const modalElement = UI.openModal(`Gerenciar Especialização & Cultura: ${studio.name}`, modalHtml);

        modalElement.querySelector("#btnConfirmManageStudio").onclick = () => {
            const newSpecId = modalElement.querySelector("#selectNewSpecialization").value;
            const newCultureId = modalElement.querySelector("#selectNewCulture").value;
            const cost = 10000;

            if (Game.company.money < cost) {
                UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost.toLocaleString('pt-BR')} para reestruturar o estúdio.`);
                return;
            }

            if (CreativeStudioManager.updateStudioSettings(studioId, newSpecId, newCultureId)) {
                UI.closeModal();
            }
        };
    },

    openChangeStudioLocationModal: function(studioId) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const ownedLocations = Game.company.studios
            .map(s => StudioManager.catalog.find(cat => cat.id === s.id))
            .filter(Boolean)
            .filter(loc => loc.id !== studio.locationId);

        if (ownedLocations.length === 0) {
            UIPages.openInfoModal("Sem Instalações", "Você não possui outras instalações para onde mover o estúdio.");
            return;
        }

        const locationOptions = ownedLocations.map(loc => `<option value="${loc.id}">${loc.name} (Capacidade: ${loc.capacity})</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione a nova sede física para o estúdio <b>${studio.name}</b>. A mudança só será possível se a nova instalação tiver capacidade disponível.</p>
                
                <label>Nova Instalação:</label>
                <select id="selectNewLocation" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${locationOptions}
                </select>

                <button id="btnConfirmChangeLocation" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Mover Estúdio</button>
            </div>
        `;

        const modalElement = UI.openModal(`Mudar Sede de ${studio.name}`, modalHtml);

        modalElement.querySelector("#btnConfirmChangeLocation").onclick = () => {
            const newLocationId = modalElement.querySelector("#selectNewLocation").value;
            if (CreativeStudioManager.changeStudioLocation(studioId, newLocationId)) {
                UI.closeModal();
            }
        };
    },

    openSetRevenueShareModal: function(studioId) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const currentShare = studio.revenueShare !== undefined ? (studio.revenueShare * 100).toFixed(0) : 20;

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Defina a porcentagem do lucro mensal de cada revista que o estúdio <b>${studio.name}</b> deve repassar para a editora principal. O restante fica no caixa do estúdio.</p>
                <label>Porcentagem de Repasse (0-100%):</label>
                <input type="number" id="inputRevenueShare" value="${currentShare}" min="0" max="100" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                <button id="btnConfirmRevenueShare" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Definir Porcentagem</button>
            </div>
        `;

        const modalElement = UI.openModal(`Definir Repasse de ${studio.name}`, modalHtml);

        modalElement.querySelector("#btnConfirmRevenueShare").onclick = () => {
            const newShare = modalElement.querySelector("#inputRevenueShare").value;
            if (CreativeStudioManager.setRevenueShare(studioId, newShare)) {
                UI.closeModal();
            }
        };
    },

    openTransferMoneyModal: function(studioId, direction) {
        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        const isDeposit = direction === 'deposit';
        const title = isDeposit ? `Depositar em ${studio.name}` : `Sacar de ${studio.name}`;
        const maxAmount = isDeposit ? Game.company.money : studio.cash;
        const buttonText = isDeposit ? 'Depositar' : 'Sacar';

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>
                    ${isDeposit ? 'Caixa da Editora:' : 'Caixa do Estúdio:'} <b>R$ ${maxAmount.toLocaleString('pt-BR')}</b><br>
                    Digite o valor que deseja ${isDeposit ? 'transferir para' : 'sacar de'} <b>${studio.name}</b>.
                </p>
                
                <label>Valor:</label>
                <input type="number" id="inputTransferAmount" placeholder="Ex: 5000" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">

                <button id="btnConfirmTransfer" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">${buttonText}</button>
            </div>
        `;

        UI.openModal(title, modalHtml);

        document.getElementById("btnConfirmTransfer").onclick = () => {
            const amount = document.getElementById("inputTransferAmount").value;
            let success = false;
            if (isDeposit) {
                success = CreativeStudioManager.transferMoneyToStudio(studioId, amount);
            } else {
                success = CreativeStudioManager.withdrawMoneyFromStudio(studioId, amount);
            }
            if (success) {
                UI.closeModal();
            }
        };
    },

    openHireFreelancerModal: function() {
        const freelancerRoles = (typeof EmployeeRoles !== 'undefined') ? EmployeeRoles.list.filter(r => ['writer', 'penciller', 'arte-finalista', 'cover_artist', 'colorist'].includes(r.id)) : [];
        const studioOptions = Game.company.creativeStudios.map(s => `<option value="${s.id}">${s.name}</option>`).join('');

        if (Game.company.creativeStudios.length === 0) {
            UIPages.openInfoModal("Estúdio Necessário", "Você precisa de um estúdio criativo para alocar um freelancer.");
            return;
        }
        
        const roleOptions = freelancerRoles.map(r => `<option value="${r.id}">${r.name} (Custo: R$ 100)</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Contrate um profissional por um único mês para um projeto específico em um de seus estúdios. Eles serão removidos automaticamente no final do mês.</p>
                
                <label>Função do Freelancer:</label>
                <select id="selectFreelancerRole" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${roleOptions}</select>

                <label>Alocar para o Estúdio:</label>
                <select id="selectFreelancerStudio" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${studioOptions}</select>

                <button id="btnConfirmHireFreelancer" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Contratar</button>
            </div>
        `;

        UI.openModal("Contratar Freelancer", modalHtml);

        document.getElementById("btnConfirmHireFreelancer").onclick = () => {
            const roleId = document.getElementById("selectFreelancerRole").value;
            const studioId = document.getElementById("selectFreelancerStudio").value;
            EmployeeManager.hireFreelancer(roleId, studioId);
            UI.closeModal();
        };
    },

    openPromoteToManagementModal: function(roleId) {
        const role = (typeof EmployeeRoles !== 'undefined') ? EmployeeRoles.getById(roleId) : null;
        if (!role) return;

        const eligibleEmployees = Game.company.employees.filter(e => !e.isFreelancer);

        if (eligibleEmployees.length === 0) {
            UIPages.openInfoModal("Sem Candidatos", "Não há funcionários elegíveis para esta promoção.");
            return;
        }

        const getRelevantStatForRole = (roleId) => {
            switch (roleId) {
                case 'editor_in_chief': return { name: 'Liderança', key: 'leadership' };
                case 'financial_director': return { name: 'Disciplina', key: 'discipline' };
                case 'market_director': return { name: 'Criatividade', key: 'creativity' };
                case 'social_media': return { name: 'Criatividade', key: 'creativity' };
                default: return { name: 'Liderança', key: 'leadership' };
            }
        };

        const relevantStat = getRelevantStatForRole(roleId);

        const employeeButtons = eligibleEmployees.map(emp => {
            const statValue = emp.stats[relevantStat.key] || 0;
            return `<button class="modal-choice-button promote-emp-btn" data-empid="${emp.id}">${emp.name} (${relevantStat.name}: ${statValue})</button>`;
        }).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione o funcionário para promover ao cargo de <b>${role.name}</b>:</p>
                <div style="max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 5px; margin-right: -5px;">
                    ${employeeButtons}
                </div>
            </div>
        `;

        UI.openModal(`Promover para ${role.name}`, modalHtml);

        document.querySelectorAll('.promote-emp-btn').forEach(btn => {
            btn.onclick = (e) => {
                const employeeId = e.target.getAttribute('data-empid');
                EmployeeManager.promoteToManagement(employeeId, roleId);
                UI.closeModal();
            };
        });
    },

    createManagementRoleCard: function(manager, roleId) {
        const role = (typeof EmployeeRoles !== 'undefined') ? EmployeeRoles.getById(roleId) : { name: roleId };
        if (!role) return '';

        const getRelevantStatForRole = (roleId) => {
            switch (roleId) {
                case 'editor_in_chief': return { name: 'Liderança', key: 'leadership' };
                case 'financial_director': return { name: 'Disciplina', key: 'discipline' };
                case 'market_director': return { name: 'Criatividade', key: 'creativity' };
                case 'social_media': return { name: 'Criatividade', key: 'creativity' };
                default: return { name: 'Liderança', key: 'leadership' };
            }
        };

        if (manager) {
            const relevantStat = getRelevantStatForRole(roleId);
            const statValue = manager.stats[relevantStat.key] || 0;
            return `
                <div class="card" style="border-left: 4px solid #8257e5; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div class="cardTitle">${role.name}</div>
                        <div class="cardText"><b>${manager.name}</b> (${relevantStat.name}: ${statValue})</div>
                    </div>
                    <button class="btn-demote-management" data-empid="${manager.id}" style="padding: 4px 8px; background: #f75a68; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Remover do Cargo</button>
                </div>
            `;
        } else {
            return `
                <div class="card" style="border-left: 4px solid #f75a68; display: flex; justify-content: space-between; align-items: center;">
                    <div class="cardTitle">${role.name}</div>
                    <div class="cardText"><i>Vago.</i></div>
                    <button class="btn-promote-management" data-roleid="${roleId}" style="padding: 4px 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer;">Promover</button>
                </div>
            `;
        }
    },

    openChangeTeamModal: function(seriesId) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) return;

        let studioOptions = ``;
        Game.company.creativeStudios.forEach(studio => {
            studioOptions += `<option value="${studio.id}" ${studio.id === series.studioId ? 'selected' : ''}>${studio.name}</option>`;
        });

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Mude o estúdio e a equipe responsável pela série <b>"${series.baseTitle}"</b>.</p>

                <div>
                    <label>Estúdio de Publicação:</label>
                    <select id="selectChangeStudio" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                        ${studioOptions}
                    </select>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px 10px;">
                    <div>
                        <label>✍️ Roteirista:</label>
                        <select id="selectChangeWriter" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                    <div>
                        <label>🎨 Desenhista:</label>
                        <select id="selectChangeArtist" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                    <div>
                        <label>📋 Editor:</label>
                        <select id="selectChangeEditor" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                    <div>
                        <label>🖼️ Capista:</label>
                        <select id="selectChangeCoverArtist" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                    <div>
                        <label>✒️ Arte-finalista:</label>
                        <select id="selectChangeInker" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                    <div>
                        <label>🖌️ Colorista (Opcional):</label>
                        <select id="selectChangeColorist" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;"></select>
                    </div>
                </div>

                <div style="display: flex; gap: 10px; margin-top: 8px;">
                    <button id="btnConfirmChangeTeam" style="flex-grow: 1; padding: 10px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Confirmar Mudanças</button>
                    <button id="btnLeaderAssignChangeTeam" style="padding: 10px 20px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; font-weight: bold;">Líder Decide</button>
                </div>
            </div>
        `;

        UI.openModal(`Mudar Equipe de "${series.baseTitle}"`, modalHtml, { width: '720px', maxWidth: '90vw' });

        const studioSelect = document.getElementById("selectChangeStudio");
        const writerSelect = document.getElementById("selectChangeWriter");
        const artistSelect = document.getElementById("selectChangeArtist");
        const editorSelect = document.getElementById("selectChangeEditor");
        const coverArtistSelect = document.getElementById("selectChangeCoverArtist");
        const inkerSelect = document.getElementById("selectChangeInker");
        const coloristSelect = document.getElementById("selectChangeColorist");
        const leaderAssignBtn = document.getElementById("btnLeaderAssignChangeTeam");

        const populateStaff = (studioId) => {
            const employees = CreativeStudioManager.getEmployeesForStudio(studioId); // This line is correct
            const options = employees.map(emp => `<option value="${emp.id}">${emp.name} (${UIPages.getEmployeeTitle(emp)})</option>`).join('');
            const optionalOptions = `<option value="">Nenhum</option>` + options;
            
            writerSelect.innerHTML = artistSelect.innerHTML = editorSelect.innerHTML = coverArtistSelect.innerHTML = inkerSelect.innerHTML = options;
            coloristSelect.innerHTML = optionalOptions;

            // Try to pre-select the current team
            writerSelect.value = series.creativeTeam.writerId;
            artistSelect.value = series.creativeTeam.artistId;
            editorSelect.value = series.creativeTeam.editorId;
            coverArtistSelect.value = series.creativeTeam.coverArtistId;
            inkerSelect.value = series.creativeTeam.inkerId || '';
            coloristSelect.value = series.creativeTeam.coloristId || '';

            const hasStaff = employees.length > 0;
            leaderAssignBtn.disabled = !hasStaff || studioId === 'unassigned';
        };

        studioSelect.onchange = () => populateStaff(studioSelect.value);
        populateStaff(studioSelect.value); // Initial population

        leaderAssignBtn.onclick = () => {
            const studioId = studioSelect.value;
            if (studioId === 'unassigned') {
                UIPages.openInfoModal("Líder Necessário", "A equipe não alocada não possui um líder para escolher a equipe.");
                return;
            }
            const team = CreativeStudioManager.getAutoAssignedTeam(studioId);
            if (team) {
                writerSelect.value = team.writerId || '';
                artistSelect.value = team.artistId || '';
                editorSelect.value = team.editorId || '';
                coverArtistSelect.value = team.coverArtistId || '';
                inkerSelect.value = team.inkerId || '';
                coloristSelect.value = team.coloristId || '';
            } else {
                UIPages.openInfoModal("Erro na Designação", "Não foi possível designar uma equipe. Verifique se o estúdio tem um líder e membros.");
            }
        };

        document.getElementById("btnConfirmChangeTeam").onclick = () => {
            const newStudioId = studioSelect.value;
            const newWriterId = writerSelect.value;
            const newArtistId = artistSelect.value;
            const newEditorId = editorSelect.value;
            const newCoverArtistId = coverArtistSelect.value;
            const newInkerId = inkerSelect.value || null;
            const newColoristId = coloristSelect.value || null;

            ComicsManager.changeSeriesTeamAndStudio(seriesId, newStudioId, newWriterId, newArtistId, newEditorId, newCoverArtistId, newColoristId, newInkerId);
            UI.closeModal();
        };
    },

    openPublishComicModal: function() {
        if (!Game.company.characters || Game.company.characters.length === 0) {
            UIPages.openInfoModal("Personagem Necessário", "Você precisa criar pelo menos um personagem na aba 'Personagens' antes de poder lançar uma série!");
            return;
        }

        // Check if there are any employees available to work (unassigned or in studios)
        const unassignedEmployees = CreativeStudioManager.getUnassignedEmployees();
        const hasAnyStudio = Game.company.creativeStudios && Game.company.creativeStudios.length > 0;

        if (!hasAnyStudio && unassignedEmployees.length === 0) {
            UIPages.openInfoModal("Equipe Necessária", "Você precisa ter funcionários (em estúdios ou não alocados) para poder lançar uma série!");
            return;
        }

        let studioOptions = `<option value="unassigned">Funcionários Não Alocados</option>`;
        Game.company.creativeStudios.forEach(studio => {
            studioOptions += `<option value="${studio.id}">${studio.name}</option>`;
        });

        // Staff options will be populated dynamically
        const staffOptions = `<option value="">Selecione um estúdio primeiro</option>`;
        const charOptions = `<option value="">Selecione um estúdio primeiro</option>`;
        
        if (typeof FormatData !== 'undefined') {
            const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 8px;">
                <div>
                    <label>Título da Revista:</label>
                    <input type="text" id="inputComicTitle" placeholder="Ex: Crônicas Urbanas" style="width: 100%; box-sizing: border-box; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                </div>
                
                <div>
                    <label>Estúdio de Publicação:</label>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <select id="selectPublishingStudio" style="flex-grow: 1; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${studioOptions}</select>
                        <button id="btnLeaderAssignTeam" style="padding: 6px 10px; background: #f1ac45; border: none; color: #121214; border-radius: 4px; cursor: pointer; font-weight: bold;">Líder Escolhe</button>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px 10px;">
                    <div>
                        <label>Gênero:</label>
                        <select id="selectComicGenre" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${ComicsManager.genres.map(g => `<option value="${g.id}">${g.name}</option>`).join("")}</select>
                    </div>
                    <div>
                        <label>Formato:</label>
                        <select id="selectComicFormat" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${FormatData.formats.map(f => `<option value="${f.id}" title="${f.description}">${f.name} (R$ ${f.price.toFixed(2)})</option>`).join("")}</select>
                    </div>
                    <div>
                        <label>Periodicidade:</label>
                        <select id="selectComicPeriodicity" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">${FormatData.periodicities.map(p => `<option value="${p.id}">${p.name}</option>`).join("")}</select>
                    </div>
                </div>

                <div>
                    <label>Personagem Principal:</label>
                    <select id="selectComicCharacter" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${charOptions}</select>
                </div>

                <div>
                    <label>⭐ Projeto de Incentivo Cultural (Opcional):</label>
                    <select id="selectComicIncentive" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                        <option value="none">Nenhum</option>
                        ${(typeof IncentivesDatabase !== 'undefined' ? IncentivesDatabase.list : []).map(i => `<option value="${i.id}" title="${i.description}">${i.name}</option>`).join("")}
                    </select>
                </div>
                <hr style="border-color: #323238; margin: 0;">

                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px 10px;">
                    <div>
                        <label>✍️ Roteirista:</label>
                        <select id="selectComicWriter" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                    <div>
                        <label>🎨 Desenhista:</label>
                        <select id="selectComicArtist" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                    <div>
                        <label>📋 Editor:</label>
                        <select id="selectComicEditor" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                    <div>
                        <label>🖼️ Capista:</label>
                        <select id="selectComicCoverArtist" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                    <div>
                        <label>✒️ Arte-finalista:</label>
                        <select id="selectComicInker" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                    <div>
                        <label>🖌️ Colorista (Opcional):</label>
                        <select id="selectComicColorist" style="width: 100%; padding: 6px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;" disabled>${staffOptions}</select>
                    </div>
                </div>

                <button id="btnConfirmPublish" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Lançar Revista</button>
            </div>
        `;

        UI.openModal("Lançar Nova Série", modalHtml, { width: '720px', maxWidth: '90vw' });

        const studioSelect = document.getElementById("selectPublishingStudio");
        const writerSelect = document.getElementById("selectComicWriter");
        // ... (all other selects)
        const artistSelect = document.getElementById("selectComicArtist");
        const editorSelect = document.getElementById("selectComicEditor");
        const coverArtistSelect = document.getElementById("selectComicCoverArtist");
        const inkerSelect = document.getElementById("selectComicInker");
        const characterSelect = document.getElementById("selectComicCharacter");
        const coloristSelect = document.getElementById("selectComicColorist");
        const leaderAssignBtn = document.getElementById("btnLeaderAssignTeam");

        const populateStaff = (studioId) => {
            let employees = [];
            if (studioId === 'unassigned') {
                employees = CreativeStudioManager.getUnassignedEmployees();
            } else {
                employees = CreativeStudioManager.getEmployeesForStudio(studioId);
            }

            const options = employees.map(emp => `<option value="${emp.id}">${emp.name} (${UIPages.getEmployeeTitle(emp)})</option>`).join('');
            const optionalOptions = `<option value="">Nenhum</option>` + options;

            writerSelect.innerHTML = artistSelect.innerHTML = editorSelect.innerHTML = coverArtistSelect.innerHTML = inkerSelect.innerHTML = options;
            coloristSelect.innerHTML = optionalOptions;
            const hasStaff = employees.length > 0;
            writerSelect.disabled = !hasStaff;
            artistSelect.disabled = !hasStaff;
            editorSelect.disabled = !hasStaff;
            coverArtistSelect.disabled = !hasStaff;
            inkerSelect.disabled = !hasStaff;
            coloristSelect.disabled = !hasStaff;
            leaderAssignBtn.disabled = !hasStaff || studioId === 'unassigned';
        };

        const populateCharacters = (studioId) => {
            // [NOVO] Lógica para permitir que estúdios usem personagens da "Editora Principal"
            const studioOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === studioId);
            const studioOwnedSealIds = new Set(studioOwnedSeals.map(s => s.id));

            // Selos da "Editora Principal" (unassigned) estão sempre disponíveis
            const companyOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === 'unassigned');
            const companyOwnedSealIds = new Set(companyOwnedSeals.map(s => s.id));

            // Combina os selos do estúdio e da editora principal
            const allAccessibleSealIds = new Set([...studioOwnedSealIds, ...companyOwnedSealIds]);

            const availableChars = (Game.company.characters || []).filter(c => allAccessibleSealIds.has(c.sealId));
            characterSelect.innerHTML = ''; // Clear options
            if (availableChars.length > 0) {
                const charOptionsHtml = availableChars.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
                characterSelect.innerHTML = charOptionsHtml;
                characterSelect.disabled = false;
            } else {
                characterSelect.innerHTML = '<option value="">Nenhum personagem neste selo</option>';
                characterSelect.disabled = true;
            }
        };

        studioSelect.onchange = () => {
            populateStaff(studioSelect.value);
            populateCharacters(studioSelect.value);
        };

        leaderAssignBtn.onclick = () => {
            const studioId = studioSelect.value;
            if (studioId === 'unassigned') {
                UIPages.openInfoModal("Líder Necessário", "A equipe não alocada não possui um líder para escolher a equipe.");
                return;
            }
            const team = CreativeStudioManager.getAutoAssignedTeam(studioId);
            if (team) {
                writerSelect.value = team.writerId || '';
                artistSelect.value = team.artistId || '';
                editorSelect.value = team.editorId || '';
                coverArtistSelect.value = team.coverArtistId || '';
                inkerSelect.value = team.inkerId || '';
                coloristSelect.value = team.coloristId || '';
            } else {
                UIPages.openInfoModal("Erro na Designação", "Não foi possível designar uma equipe. Verifique se o estúdio tem um líder e membros.");
            }
        };

        // Initial population
        populateStaff(studioSelect.value);
        populateCharacters(studioSelect.value);

        document.getElementById("btnConfirmPublish").onclick = () => {
            const title = document.getElementById("inputComicTitle").value;
            const genre = document.getElementById("selectComicGenre").value;
            const formatId = document.getElementById("selectComicFormat").value;
            const periodicityId = document.getElementById("selectComicPeriodicity").value;
            const character = document.getElementById("selectComicCharacter").value;
            const studioId = document.getElementById("selectPublishingStudio").value;
            const writerId = document.getElementById("selectComicWriter").value;
            const artistId = document.getElementById("selectComicArtist").value;
            const editorId = document.getElementById("selectComicEditor").value;
            const coverArtistId = document.getElementById("selectComicCoverArtist").value;
            const inkerId = document.getElementById("selectComicInker").value || null;
            const coloristId = document.getElementById("selectComicColorist").value || null;
            const incentiveId = document.getElementById("selectComicIncentive").value;
            
            const success = ComicsManager.launchNewSeries(title, genre, formatId, periodicityId, character, writerId, artistId, editorId, coverArtistId, coloristId, inkerId, studioId, incentiveId);
            if(success) {
                UI.closeModal();
            }
        };
        } else {
            UIPages.openInfoModal("Erro de Dados", "O banco de dados de formatos (formats.js) não foi carregado. Verifique se o arquivo está incluído corretamente.");
        }
    },

    openCommissionModal: function() {
        // ... (no changes needed here, as it defaults to monthly)
        // ...
        if (!Game.company.characters || Game.company.characters.length === 0) {
            UIPages.openInfoModal("Personagem Necessário", "Você precisa ter personagens para comissionar uma série.");
            return;
        }

        const charOptions = Game.company.characters.map(char => `<option value="${char.name}">${char.name}</option>`).join('');
        const genreOptions = ComicsManager.genres.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
        const competitorOptions = AIManager.getAllCompetitorStates().map(c => `<option value="${c.id}">${c.name} (Prestígio: ${c.prestige})</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 8px;">
                <p style="font-size: 0.9rem;">Contrate uma editora concorrente para produzir uma série com um de seus personagens. Você paga uma taxa inicial e recebe 30% dos lucros mensais.</p>
                
                <label>Personagem a ser licenciado:</label>
                <select id="selectCommissionChar">${charOptions}</select>

                <label>Gênero da Série:</label>
                <select id="selectCommissionGenre">${genreOptions}</select>

                <label>Editora Contratada:</label>
                <select id="selectCommissionCompetitor">${competitorOptions}</select>

                <button id="btnConfirmCommission" style="padding: 8px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 8px;">Assinar Contrato (Custo: R$ 50.000)</button>
            </div>
        `;

        UI.openModal("Comissionar Série Externa", modalHtml);

        document.getElementById("btnConfirmCommission").onclick = () => {
            const character = document.getElementById("selectCommissionChar").value;
            const genre = document.getElementById("selectCommissionGenre").value;
            const competitor = document.getElementById("selectCommissionCompetitor").value;

            ComicsManager.commissionSeries(character, genre, competitor);
            UI.closeModal();
        };
    },

    openLoanModal: function() {
        if (Game.company.loan) {
            UIPages.openInfoModal("Empréstimo Ativo", "Você já possui um empréstimo ativo e não pode pegar outro no momento.");
            return;
        }

        const loanOptions = [50000, 100000, 250000];
        let optionsHtml = '';

        loanOptions.forEach(amount => {
            const monthlyPayment = LoanManager.calculateMonthlyPayment(amount);
            optionsHtml += `
                <button class="modal-choice-button loan-option-btn" data-amount="${amount}">
                    Pegar R$ ${amount.toLocaleString('pt-BR')}<br>
                    <small>(${LoanManager.INSTALLMENTS}x de R$ ${monthlyPayment.toLocaleString('pt-BR')})</small>
                </button>
            `;
        });

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione uma das opções de empréstimo abaixo. Todos os empréstimos têm uma taxa de juros de <b>${LoanManager.INTEREST_RATE * 100}% ao mês</b> e devem ser pagos em <b>${LoanManager.INSTALLMENTS} parcelas</b>.</p>
                ${optionsHtml}
            </div>
        `;

        UI.openModal("Pegar Empréstimo Bancário", modalHtml);

        document.querySelectorAll('.loan-option-btn').forEach(btn => {
            btn.onclick = (e) => {
                const amount = parseInt(e.currentTarget.getAttribute('data-amount'), 10);
                if (LoanManager.takeLoan(amount)) {
                    UI.closeModal();
                }
            };
        });
    },

    openStudioBailoutModal: function(studio, shortfall) {
        const title = `🚨 Socorro Financeiro para ${studio.name}!`;
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>O estúdio <b>${studio.name}</b> não tem caixa para pagar os salários este mês. Eles precisam de um aporte de <b>R$ ${shortfall.toLocaleString('pt-BR')}</b> da editora principal.</p>
                <p>Se você não transferir os fundos, os funcionários não serão pagos e o risco de pedirem demissão nos próximos meses aumenta drasticamente.</p>
                <p><b>Caixa da Editora:</b> R$ ${Game.company.money.toLocaleString('pt-BR')}</p>
                
                <button class="modal-choice-button" id="choice-approve-bailout">1. Aprovar transferência (R$ ${shortfall.toLocaleString('pt-BR')}).</button>
                <button class="modal-choice-button" id="choice-deny-bailout">2. Negar ajuda. Eles precisam se virar sozinhos.</button>
            </div>
        `;
    
        const modalElement = UI.openModal(title, html);
    
        modalElement.querySelector('#choice-approve-bailout').onclick = () => {
            if (Game.company.money < shortfall) {
                UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem dinheiro suficiente na editora para fazer esta transferência.");
                return;
            }
            Game.company.money -= shortfall;
            studio.cash += shortfall;
            Game.log(`💸 Você transferiu R$ ${shortfall.toLocaleString('pt-BR')} para o estúdio "${studio.name}".`);
            
            EventManager.payStudioSalaries(studio);
            
            UI.closeModal();
            UI.refresh();
        };
    
        modalElement.querySelector('#choice-deny-bailout').onclick = () => {
            Game.log(`- Você negou o pedido de ajuda financeira do estúdio "${studio.name}". Os salários não foram pagos.`);
            UI.closeModal();
            UI.refresh();
        };
    },

    openStudioTransferAndPayModal: function(employee) {
        const currentStudioId = employee.studioId;
        const debt = employee.salary * (employee.monthsOwed || 1);

        const eligibleStudios = Game.company.creativeStudios.filter(s => s.id !== currentStudioId && s.cash >= debt);

        if (eligibleStudios.length === 0) {
            UIPages.openInfoModal("Sem Opções", "Nenhum outro estúdio tem caixa suficiente para pagar a dívida e contratar este funcionário.");
            return;
        }

        const studioButtons = eligibleStudios.map(studio => 
            `<button class="modal-choice-button transfer-and-pay-btn" data-studioid="${studio.id}">
                ${studio.name} (Caixa: R$ ${studio.cash.toLocaleString('pt-BR')})
            </button>`
        ).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione um novo estúdio para <b>${employee.name}</b>. O estúdio escolhido pagará a dívida salarial de <b>R$ ${debt.toLocaleString('pt-BR')}</b> e o contratará.</p>
                ${studioButtons}
            </div>
        `;

        UI.openModal(`Transferir e Pagar Dívida de ${employee.name}`, modalHtml);

        document.querySelectorAll('.transfer-and-pay-btn').forEach(btn => {
            btn.onclick = (e) => {
                const newStudioId = e.target.getAttribute('data-studioid');
                const newStudio = CreativeStudioManager.getStudioById(newStudioId);
                
                if (newStudio && newStudio.cash >= debt) {
                    newStudio.cash -= debt;
                    employee.monthsOwed = 0;
                    CreativeStudioManager.assignEmployee(employee.id, newStudioId);
                    Game.log(`💸 O estúdio ${newStudio.name} pagou a dívida de ${employee.name} e o integrou à equipe.`);
                    UI.closeModal(); UI.refresh();
                } else { UIPages.openInfoModal("Fundos Insuficientes", "O estúdio selecionado não possui mais fundos suficientes para completar a transação."); }
            };
        });
    },

    openAppointAssistantModal: function() {
        const eligibleEmployees = Game.company.employees.filter(e => !e.isDirector && !e.isFreelancer);

        if (eligibleEmployees.length === 0) {
            UIPages.openInfoModal("Sem Candidatos", "Você não tem funcionários elegíveis para nomear como assistente.");
            return;
        }

        const employeeButtons = eligibleEmployees
            .sort((a, b) => (b.stats.leadership || 0) - (a.stats.leadership || 0))
            .map(emp => {
                const fee = AssistantManager.FEE + (emp.salary * 0.5);
                return `<button class="modal-choice-button appoint-assistant-btn" data-empid="${emp.id}">
                    ${emp.name} (Liderança: ${emp.stats.leadership || 0})<br>
                    <small>Taxa de Serviço: R$ ${fee.toLocaleString('pt-BR')}/mês</small>
                </button>`;
            }).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione um funcionário para ser seu Assistente Pessoal. A habilidade de <b>Liderança</b> dele(a) influenciará a qualidade de suas decisões.</p>
                <div style="max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 5px; margin-right: -5px;">
                    ${employeeButtons}
                </div>
            </div>
        `;

        UI.openModal("Nomear Assistente Pessoal", modalHtml);

        document.querySelectorAll('.appoint-assistant-btn').forEach(btn => {
            btn.onclick = (e) => {
                const employeeId = e.currentTarget.getAttribute('data-empid');
                AssistantManager.appointAssistant(employeeId);
                UI.closeModal();
            };
        });
    },

    openPodcastModal: function() {
        const activeSeries = Game.company.ongoingSeries.filter(s => s.status === 'active' && !s.isOutsourced);
        if (activeSeries.length === 0) {
            UIPages.openInfoModal("Nenhuma Série Ativa", "Você não tem séries ativas para promover com um podcast.");
            return;
        }

        const seriesOptions = activeSeries.map(s => `<option value="${s.id}">${s.baseTitle}</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione a série que será o tema do seu próximo podcast. Isso aumentará a popularidade dela.</p>
                
                <label>Série para Promover:</label>
                <select id="selectPodcastSeries" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${seriesOptions}
                </select>

                <button id="btnConfirmPodcast" class="btn-action-primary" style="margin-top: 10px;">Confirmar Gravação</button>
            </div>
        `;
        UI.openModal("Gravar Podcast", modalHtml);

        document.getElementById("btnConfirmPodcast").onclick = function() {
            this.disabled = true;
            const seriesId = document.getElementById("selectPodcastSeries").value;
            const success = EventManager.recordPodcast(seriesId);
            if (success) {
                UI.closeModal();
            } else {
                this.disabled = false; // Re-enable if it failed (e.g. no money)
            }
        };
    },

    openCreateSealModal: function() {
        const owners = [
            { id: 'unassigned', name: 'Editora Principal' },
            ...Game.company.creativeStudios
        ];
        const ownerOptions = owners.map(o => `<option value="${o.id}">${o.name}</option>`).join('');
    
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label>Nome do Selo:</label>
                <input type="text" id="inputSealName" placeholder="Ex: Heróis Urbanos" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                
                <label>Proprietário do Selo:</label>
                <select id="selectSealOwner" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${ownerOptions}
                </select>
    
                <button id="btnSaveSeal" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Criar Selo</button>
            </div>
        `;
        UI.openModal("Criar Novo Selo", modalHtml);
    
        document.getElementById("btnSaveSeal").onclick = () => {
            const name = document.getElementById("inputSealName").value.trim();
            const ownerId = document.getElementById("selectSealOwner").value;
            if (name) {
                ComicsManager.createSeal(name, ownerId);
                UI.closeModal();
            } else {
                UIPages.openInfoModal("Nome Necessário", "Por favor, digite um nome para o selo.");
            }
        };
    },
    
    openMoveCharacterModal: function(characterId) {
        const character = Game.company.characters.find(c => c.id === characterId);
        if (!character) return;
    
        const sealOptions = Game.company.seals.map(s => 
            `<option value="${s.id}" ${character.sealId === s.id ? 'selected' : ''}>${s.name}</option>`
        ).join('');
    
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione o novo selo para o personagem <b>${character.name}</b>.</p>
                
                <label>Selo de Destino:</label>
                <select id="selectMoveSeal" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${sealOptions}
                </select>
    
                <button id="btnConfirmMove" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Mover Personagem</button>
            </div>
        `;
        UI.openModal(`Mover ${character.name}`, modalHtml);
    
        document.getElementById("btnConfirmMove").onclick = () => {
            const newSealId = document.getElementById("selectMoveSeal").value;
            ComicsManager.moveCharacterToSeal(characterId, newSealId);
            UI.closeModal();
        };
    },

    openMoveSealModal: function(sealId) {
        const seal = (Game.company.seals || []).find(s => s.id === sealId);
        if (!seal) return;

        const owners = [
            { id: 'unassigned', name: 'Editora Principal' },
            ...Game.company.creativeStudios
        ];

        // Filter out the current owner
        const otherOwners = owners.filter(o => o.id !== seal.ownerId);

        if (otherOwners.length === 0) {
            UIPages.openInfoModal("Sem Destinos", "Não há outros estúdios para onde mover este selo.");
            return;
        }

        const ownerOptions = otherOwners.map(o => 
            `<option value="${o.id}">${o.name}</option>`
        ).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione o novo proprietário para o selo <b>${seal.name}</b>.</p>
                
                <label>Novo Proprietário:</label>
                <select id="selectMoveSealOwner" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${ownerOptions}
                </select>
    
                <button id="btnConfirmMoveSeal" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Mover Selo</button>
            </div>
        `;
        UI.openModal(`Mover Selo ${seal.name}`, modalHtml);

        document.getElementById("btnConfirmMoveSeal").onclick = () => {
            const newOwnerId = document.getElementById("selectMoveSealOwner").value;
            ComicsManager.moveSealToOwner(sealId, newOwnerId);
            UI.closeModal();
        };
    },

    openCharacterBuyoutModal: function(competitor, character, price) {
        const title = " lucrative! Proposta de Aquisição";
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>O departamento de aquisições da <b>${competitor.name}</b> entrou em contato. Eles estão impressionados com a popularidade de "<b>${character.name}</b>" e gostariam de comprar os direitos totais do personagem.</p>
                <p>A oferta é de <b>R$ ${price.toLocaleString('pt-BR')}</b>.</p>
                <p>Se você aceitar, o personagem será transferido permanentemente para a ${competitor.name} e todas as suas séries ativas com ele serão canceladas.</p>
                
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 15px;">
                    <button class="modal-choice-button" id="choice-decline-buyout" style="background: #f75a68; color: #fff;">Recusar Proposta</button>
                    <button class="modal-choice-button" id="choice-accept-buyout" style="background: #00b37e; color: #fff;">Aceitar (R$ ${price.toLocaleString('pt-BR')})</button>
                </div>
            </div>
        `;

        const modalElement = UI.openModal(title, html);

        modalElement.querySelector('#choice-accept-buyout').onclick = () => {
            // 1. Troca de dinheiro
            Game.company.money += price;
            competitor.cash -= price;

            // 2. Encontra e remove o personagem do jogador
            const charIndex = Game.company.characters.findIndex(c => c.id === character.id);
            if (charIndex === -1) {
                UI.closeModal();
                return; // Não deve acontecer
            }
            const [soldCharacter] = Game.company.characters.splice(charIndex, 1);

            // 3. Cancela as séries do jogador com este personagem
            const seriesToCancel = Game.company.ongoingSeries.filter(
                s => s.character === soldCharacter.name && s.status === 'active'
            );
            if (seriesToCancel.length > 0) {
                seriesToCancel.forEach(series => ComicsManager.cancelSeries(series.id, true));
                Game.log(`🚫 Com a venda de ${soldCharacter.name}, ${seriesToCancel.length} de suas séries foram canceladas.`);
            }

            // 4. Adiciona o personagem ao concorrente
            const newCharForCompetitor = {
                ...JSON.parse(JSON.stringify(soldCharacter)), // Cópia profunda
                id: `char_bought_${competitor.id}_${Date.now()}`,
                creator: competitor.name,
                ownerId: null,
                isLicensed: false,
                originalId: null
            };

            // Atribui a um selo do concorrente
            if (!competitor.seals || competitor.seals.length === 0) {
                const firstStudio = competitor.acquirableStudios[0];
                if (firstStudio) {
                    const newSeal = { id: `seal_comp_${firstStudio.id}_default`, name: `${firstStudio.name} Comics`, ownerId: firstStudio.id };
                    if (!competitor.seals) competitor.seals = [];
                    competitor.seals.push(newSeal);
                    newCharForCompetitor.sealId = newSeal.id;
                }
            } else {
                const randomSeal = competitor.seals[Math.floor(Math.random() * competitor.seals.length)];
                newCharForCompetitor.sealId = randomSeal.id;
            }

            if (!competitor.characters) competitor.characters = [];
            competitor.characters.push(newCharForCompetitor);

            Game.log(`💰 VENDA CONCLUÍDA! Você vendeu os direitos de "${soldCharacter.name}" para a ${competitor.name} por R$ ${price.toLocaleString('pt-BR')}.`);
            
            UI.closeModal();
            UI.refresh();
        };

        modalElement.querySelector('#choice-decline-buyout').onclick = () => {
            Game.log(`💬 Você recusou a oferta da ${competitor.name} pelo personagem "${character.name}".`);
            competitor.prestige = Math.max(0, competitor.prestige - 1);
            UI.closeModal();
        };
    },

    openFounderStressModal: function(director) {
        const stressLevel = director.stress;
        const hospitalCost = 50000;

        const title = `⚠️ Alerta de Estresse Elevado! (${stressLevel}%)`;
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p><b>${director.name}</b> está no limite. O nível de estresse atingiu um ponto crítico (${stressLevel}%) e a saúde está em risco.</p>
                <p>Uma decisão precisa ser tomada para evitar o pior.</p>
                
                <button class="modal-choice-button" id="choice-hospital">1. Ir para o hospital (Custo: R$ ${hospitalCost.toLocaleString('pt-BR')}).<br><small>Reduz todos os atributos e o estresse pela metade.</small></button>
                <button class="modal-choice-button" id="choice-meds">2. Tomar remédios.<br><small>Reduz todos os atributos e o estresse em 10%.</small></button>
                <button class="modal-choice-button" id="choice-risk">3. Arriscar e continuar trabalhando.<br><small>Aumenta o estresse em 1 ponto.</small></button>
            </div>
        `;

        const modalElement = UI.openModal(title, html);
        if (!modalElement) return;

        modalElement.addEventListener('click', (event) => {
            const targetId = event.target.id;

            if (targetId === 'choice-hospital') {
                if (Game.company.money < hospitalCost) {
                    UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem fundos suficientes para pagar as despesas do hospital.");
                    return;
                }
                Game.company.money -= hospitalCost;

                for (const stat in director.stats) {
                    director.stats[stat] = Math.max(1, Math.floor(director.stats[stat] / 2));
                }
                director.stress = Math.floor(director.stress / 2);
                director.stressEventLevelTriggered = 0; // Reseta o gatilho

                Game.log(`🏥 ${director.name} passou um tempo no hospital para se recuperar do estresse. Custo: R$ ${hospitalCost.toLocaleString('pt-BR')}.`);
                UI.closeModal();
                UI.refresh();
            } else if (targetId === 'choice-meds') {
                for (const stat in director.stats) {
                    director.stats[stat] = Math.max(1, Math.floor(director.stats[stat] * 0.9));
                }
                director.stress = Math.floor(director.stress * 0.9);
                director.stressEventLevelTriggered = 0; // Reseta o gatilho

                Game.log(`💊 ${director.name} tomou alguns remédios para controlar o estresse.`);
                UI.closeModal();
                UI.refresh();
            } else if (targetId === 'choice-risk') {
                director.stress = Math.min(100, director.stress + 1);
                Game.log(`💢 ${director.name} decidiu ignorar os sinais e continuar trabalhando. O estresse aumentou.`);
                UI.closeModal();
                UI.refresh();
            }
        });
    },

    openVacationRequestModal: function(employee) {
        const vacationCost = employee.salary;
        const title = `🌴 Pedido de Férias`;
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p><b>${employee.name}</b> está visivelmente esgotado(a) e pediu um mês de férias remuneradas para se recuperar. O estresse atual dele(a) é de <b>${employee.stress}%</b>.</p>
                <p>"Eu não aguento mais. Preciso de um tempo para colocar a cabeça no lugar ou vou acabar pedindo as contas."</p>
                <p>Conceder as férias terá um custo de <b>R$ ${vacationCost.toLocaleString('pt-BR')}</b> (salário de um mês).</p>
                
                <button class="modal-choice-button" id="choice-grant-vacation">1. Conceder férias (Custo: R$ ${vacationCost.toLocaleString('pt-BR')}).</button>
                <button class="modal-choice-button" id="choice-deny-vacation">2. Negar o pedido. A produção não pode parar.</button>
            </div>
        `;
    
        const modalElement = UI.openModal(title, html);
    
        modalElement.querySelector('#choice-grant-vacation').onclick = () => {
            if (Game.company.money < vacationCost) {
                UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem dinheiro para pagar as férias do funcionário.");
                return;
            }
            EmployeeManager.grantVacation(employee.id, vacationCost);
            UI.closeModal();
            UI.refresh();
        };
    
        modalElement.querySelector('#choice-deny-vacation').onclick = () => {
            EmployeeManager.denyVacation(employee.id);
            UI.closeModal();
            UI.refresh();
        };
    },

    openSendOnVacationModal: function(employeeId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;
    
        const vacationCost = employee.salary;
        const title = `Enviar ${employee.name} em Férias`;
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>Enviar <b>${employee.name}</b> em um mês de férias remuneradas?</p>
                <p>Isso irá reduzir significativamente o estresse dele(a), mas o(a) tornará indisponível para qualquer projeto durante o próximo mês.</p>
                <p><b>Custo:</b> R$ ${vacationCost.toLocaleString('pt-BR')} (salário de um mês).</p>
                
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 15px;">
                    <button class="modal-choice-button" id="choice-cancel-vacation" style="background: #323238;">Cancelar</button>
                    <button class="modal-choice-button" id="choice-confirm-vacation" style="background: #00b37e; color: #fff;">Confirmar e Pagar</button>
                </div>
            </div>
        `;
    
        const modalElement = UI.openModal(title, html);
    
        modalElement.querySelector('#choice-confirm-vacation').onclick = () => {
            if (EmployeeManager.sendOnVacation(employee.id)) {
                UI.closeModal();
                UI.refresh();
            }
        };
    
        modalElement.querySelector('#choice-cancel-vacation').onclick = () => {
            UI.closeModal();
        };
    },

    openTrainingModal: function() {
        const eligibleEmployees = Game.company.employees.filter(e => !e.isFreelancer && !e.onVacation && !e.inTraining);

        if (eligibleEmployees.length === 0) {
            UIPages.openInfoModal("Sem Candidatos", "Não há funcionários disponíveis para treinamento no momento.");
            return;
        }

        const employeeOptions = eligibleEmployees.map(emp => `<option value="${emp.id}">${emp.name}</option>`).join('');
        const attributeOptions = Attributes.getTrainable().map(attr => `<option value="${attr.id}">${attr.name}</option>`).join('');

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p>Selecione um funcionário e o atributo que ele(a) deve treinar. O custo semanal é de R$ 250.</p>
                
                <label>Funcionário:</label>
                <select id="selectTrainingEmployee" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${employeeOptions}
                </select>

                <label>Atributo a Treinar:</label>
                <select id="selectTrainingAttribute" style="padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px;">
                    ${attributeOptions}
                </select>

                <button id="btnConfirmTraining" style="padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Iniciar Treinamento</button>
            </div>
        `;

        UI.openModal("Designar para Treinamento", modalHtml);

        document.getElementById("btnConfirmTraining").onclick = () => {
            const employeeId = document.getElementById("selectTrainingEmployee").value;
            const attribute = document.getElementById("selectTrainingAttribute").value;

            if (EmployeeManager.assignToTraining(employeeId, attribute)) {
                UI.closeModal();
            }
        };
    },

    openInfoModal: function(title, message) {
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>${message.replace(/\n/g, '<br>')}</p>
            </div>
        `;

        const modalElement = UI.openModal(title, modalHtml);
    },

    openConfirmationModal: function(title, message, onConfirm, options = {}) {
        const {
            confirmText = 'Confirmar',
            cancelText = 'Cancelar',
            confirmClass = 'danger' // 'danger', 'primary', 'default'
        } = options;

        let confirmButtonStyle = '';
        switch(confirmClass) {
            case 'danger':
                confirmButtonStyle = 'background: #f75a68; color: #fff;';
                break;
            case 'primary':
                confirmButtonStyle = 'background: #8257e5; color: #fff;';
                break;
            default:
                confirmButtonStyle = 'background: #00b37e; color: #fff;'; // Green for default confirmation
        }

        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>${message.replace(/\n/g, '<br>')}</p>
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 15px;">
                    <button class="modal-choice-button" id="btn-confirm-cancel" style="background: #323238;">${cancelText}</button>
                    <button class="modal-choice-button" id="btn-confirm-ok" style="${confirmButtonStyle}">${confirmText}</button>
                </div>
            </div>
        `;

        const modalElement = UI.openModal(title, modalHtml);

        modalElement.querySelector('#btn-confirm-ok').onclick = () => { UI.closeModal(); if (onConfirm) onConfirm(); };
        modalElement.querySelector('#btn-confirm-cancel').onclick = () => { UI.closeModal(); };
    },

    openRenameCompanyModal: function() {
        const currentName = Game.company.name;
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label for="inputCompanyName">Digite o novo nome da editora:</label>
                <input type="text" id="inputCompanyName" value="${currentName}" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px; margin-top: 5px;">
                <button id="btnConfirmRenameCompany" style="width: 100%; padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Salvar Nome</button>
            </div>
        `;

        UI.openModal("Renomear Editora", modalHtml);

        document.getElementById('btnConfirmRenameCompany').onclick = () => {
            const newName = document.getElementById('inputCompanyName').value;
            if (newName) {
                Game.renameCompany(newName);
            }
            UI.closeModal();
        };
    },

    openRenameDirectorModal: function() {
        const currentName = Game.company.director;
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <label for="inputDirectorName">Digite o novo nome do(a) diretor(a):</label>
                <input type="text" id="inputDirectorName" value="${currentName}" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px; margin-top: 5px;">
                <button id="btnConfirmRenameDirector" style="width: 100%; padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Salvar Nome</button>
            </div>
        `;

        UI.openModal("Mudar Nome do(a) Diretor(a)", modalHtml);

        document.getElementById('btnConfirmRenameDirector').onclick = () => {
            const newName = document.getElementById('inputDirectorName').value;
            if (newName) {
                Game.renameDirector(newName);
            }
            UI.closeModal();
        };
    },

    openSetCompanyLogoModal: function() {
        const currentUrl = (Game.company.logo && !Game.company.logo.startsWith('data:')) ? Game.company.logo : '';
    
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <div>
                    <label for="inputCompanyLogoUrl">Cole a URL da imagem do logo:</label>
                    <input type="text" id="inputCompanyLogoUrl" value="${currentUrl}" placeholder="https://exemplo.com/logo.png" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px; margin-top: 5px;">
                    <button id="btnConfirmUrlLogo" style="width: 100%; padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Salvar URL</button>
                </div>
                <div style="text-align: center; color: #8d8d99; font-weight: bold;">ou</div>
                <div>
                    <button id="btnTriggerLogoUpload" style="width: 100%; padding: 8px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Enviar do Computador</button>
                </div>
            </div>
        `;
    
        UI.openModal("Definir Logo da Editora", modalHtml);
    
        document.getElementById('btnConfirmUrlLogo').onclick = () => {
            const newLogoUrl = document.getElementById('inputCompanyLogoUrl').value;
            Game.setCompanyLogo(newLogoUrl);
            UI.closeModal();
        };
    
        document.getElementById('btnTriggerLogoUpload').onclick = () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
    
            fileInput.onchange = (event) => {
                const file = event.target.files[0];
                if (!file) return;
    
                const reader = new FileReader();
                reader.onload = (e) => { Game.setCompanyLogo(e.target.result); UI.closeModal(); };
                reader.readAsDataURL(file);
                document.body.removeChild(fileInput);
            };
            document.body.appendChild(fileInput).click();
        };
    },

    openSetDirectorPhotoModal: function() {
        const directorEmp = Game.company.employees.find(e => e.isDirector);
        // Pre-fill URL only if it's a URL, not a base64 data string from a previous upload
        const currentUrl = (directorEmp && directorEmp.faceImage && !directorEmp.faceImage.startsWith('data:')) ? directorEmp.faceImage : '';
    
        const modalHtml = `
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <div>
                    <label for="inputDirectorPhotoUrl">Cole a URL da imagem:</label>
                    <input type="text" id="inputDirectorPhotoUrl" value="${currentUrl}" placeholder="https://exemplo.com/imagem.png" style="width: 100%; box-sizing: border-box; padding: 8px; background: #121214; border: 1px solid #323238; color: #fff; border-radius: 4px; margin-top: 5px;">
                    <button id="btnConfirmUrlPhoto" style="width: 100%; padding: 8px; background: #00b37e; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px;">Salvar URL</button>
                </div>
                <div style="text-align: center; color: #8d8d99; font-weight: bold;">ou</div>
                <div>
                    <button id="btnTriggerFileUpload" style="width: 100%; padding: 8px; background: #8257e5; border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: bold;">Enviar do Computador</button>
                </div>
            </div>
        `;
    
        UI.openModal("Definir Foto do(a) Diretor(a)", modalHtml);
    
        document.getElementById('btnConfirmUrlPhoto').onclick = () => {
            const newPhotoUrl = document.getElementById('inputDirectorPhotoUrl').value;
            Game.setDirectorPhoto(newPhotoUrl);
            UI.closeModal();
        };
    
        document.getElementById('btnTriggerFileUpload').onclick = () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
    
            fileInput.onchange = (event) => {
                const file = event.target.files[0];
                if (!file) return;
    
                const reader = new FileReader();
                reader.onload = (e) => { Game.setDirectorPhoto(e.target.result); UI.closeModal(); };
                reader.readAsDataURL(file);
                document.body.removeChild(fileInput);
            };
            document.body.appendChild(fileInput).click();
        };
    },

    getEmployeeTitle: function(employee) {
        // Assumes EmployeeRoles is loaded and employee has a roleId property.
        if (typeof EmployeeRoles === 'undefined' || !employee) return employee.role || 'N/A';

        const roleId = employee.roleId || employee.role; // Basic fallback for old data
        const roleData = EmployeeRoles.getById(roleId);

        if (!roleData) {
            // If roleId is a full name, try to find it. This is for backward compatibility.
            const foundRole = EmployeeRoles.list.find(r => r.name === roleId);
            if (foundRole) return this.getEmployeeTitle({ ...employee, roleId: foundRole.id });
            return roleId || 'N/A'; // Return the raw string if nothing is found
        }

        // Beginner roles don't have seniority
        if (roleData.category === 'beginner') {
            return roleData.name;
        }

        // If stats are missing or role is not stat-based, return base name
        if (!employee.stats || !roleData.primaryStat || roleData.primaryStat === 'any') {
            return roleData.name;
        }

        const primaryStatValue = employee.stats[roleData.primaryStat] || 0;
        const secondaryStatValue = employee.stats[roleData.secondaryStat] || 0;

        let seniority = "Júnior";
        if (primaryStatValue >= 90 && secondaryStatValue >= 70) {
            seniority = "Especialista";
        } else if (primaryStatValue >= 75) {
            seniority = "Sênior";
        } else if (primaryStatValue >= 40) {
            seniority = "Pleno";
        }

        return `${roleData.name} ${seniority}`;
    }
}
;