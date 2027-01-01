/*
==========================================================
 CÔMICO - ECONOMY MANAGER v2.4 (Realista & Integrado)
==========================================================
*/

const LoanManager = {
    INTEREST_RATE: 0.05, // 5% ao mês
    INSTALLMENTS: 12,    // 12 meses para pagar

    calculateMonthlyPayment: function(principal) {
        const i = this.INTEREST_RATE;
        const n = this.INSTALLMENTS;
        if (i === 0) return principal / n;
        const monthlyPayment = principal * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
        return Math.ceil(monthlyPayment); // Arredonda para cima
    },

    takeLoan: function(principal, skipConfirm = false) {
        if (Game.company.loan) {
            if (!skipConfirm) UIPages.openInfoModal("Empréstimo Ativo", "Você já possui um empréstimo ativo. É preciso quitá-lo antes de pegar outro.");
            return false;
        }

        const monthlyPayment = this.calculateMonthlyPayment(principal);

        const doLoan = () => {
            Game.company.money += principal;
            Game.company.loan = {
                principal: principal,
                monthlyPayment: monthlyPayment,
                remainingPayments: this.INSTALLMENTS,
                interestRate: this.INTEREST_RATE
            };
            Game.log(`🏦 Empréstimo de R$ ${principal.toLocaleString('pt-BR')} recebido. O dinheiro foi adicionado ao seu caixa.`);
            UI.refresh();
            return true;
        };

        if (skipConfirm) {
            return doLoan();
        }

        const message = `Pegar um empréstimo de R$ ${principal.toLocaleString('pt-BR')}? Isso resultará em ${this.INSTALLMENTS} pagamentos mensais de R$ ${monthlyPayment.toLocaleString('pt-BR')}.`;
        UIPages.openConfirmationModal(
            "Pegar Empréstimo", message, doLoan, { confirmText: 'Pegar', confirmClass: 'primary' }
        );

        return false;
    },

    payOffLoan: function() {
        const loan = Game.company.loan;
        if (!loan) return;

        const payoffAmount = loan.monthlyPayment * loan.remainingPayments;

        if (Game.company.money < payoffAmount) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Dinheiro insuficiente para quitar o empréstimo. Você precisa de R$ ${payoffAmount.toLocaleString('pt-BR')}.`);
            return;
        }

        const message = `Quitar o empréstimo antecipadamente por R$ ${payoffAmount.toLocaleString('pt-BR')}?`;
        UIPages.openConfirmationModal(
            "Quitar Empréstimo",
            message,
            () => {
                Game.company.money -= payoffAmount;
                Game.company.loan = null;
                Game.log(`🏦 Empréstimo quitado com sucesso!`);
                UI.refresh();
            }, { confirmText: 'Quitar', confirmClass: 'default' }
        );
    }
};

const ValuationManager = {
    calculateCompanyValue: function() {
        const c = Game.company;

        // 1. Cash Value (Main company + Creative Studios)
        const studioCash = c.creativeStudios.reduce((sum, studio) => sum + studio.cash, 0);
        const cashValue = c.money + studioCash;

        // 2. Property Value (Cost of all owned physical locations)
        const propertyValue = c.studios.reduce((sum, s) => {
            const data = StudioManager.catalog.find(cat => cat.id === s.id);
            return sum + (data ? data.cost : 0);
        }, 0);

        // Final Calculation based on user request (Cash + Properties)
        const totalValue = cashValue + propertyValue;

        return {
            total: totalValue,
            // Breakdown is no longer needed as the details modal is removed.
            breakdown: {}
        };
    }
};

const EconomyManager = {
    finances: {
        currentBalance: 0,
        history: []
    },
    monthlySeriesNetRevenue: 0,

    init: function() {
        if (typeof Game !== 'undefined' && Game.company) {
            this.finances.currentBalance = Game.company.money;
        }
    },

    calculateMonthlyTotals: function() {
        let estimatedIncome = 0;
        let estimatedExpenses = 0;
        let estimatedSalaries = 0;

        // --- Expenses ---
        // 1. Salaries
        estimatedSalaries = Game.company.employees.reduce((sum, emp) => {
            if (!emp.isFreelancer && !emp.isDirector) { // Director has 0 salary
                return sum + (emp.salary || 0);
            }
            return sum;
        }, 0);
        estimatedExpenses += estimatedSalaries;

        // 2. Studio Upkeep
        const upkeep = this.calculateMonthlyUpkeep();
        estimatedExpenses += upkeep;

        // 3. Loan Payments
        if (Game.company.loan) {
            estimatedExpenses += Game.company.loan.monthlyPayment;
        } // Loan payments are now handled in processMonthlyClose

        // 4. Assistant Fee
        if (typeof AssistantManager !== 'undefined' && Game.company.personalAssistant && Game.company.personalAssistant.isActive) {
            const assistant = AssistantManager.getAssistant();
            if (assistant) {
                const fee = AssistantManager.FEE + (assistant.salary * 0.5);
                estimatedExpenses += fee;
            }
        }

        // --- Income ---
        // 1. Passive income from features
        if (typeof StudioManager !== 'undefined' && StudioManager.studioHasFeature('loja_fisica')) {
            estimatedIncome += 5000;
        }

        // 2. Estimate series income based on last month's performance
        let lastMonthSeriesRevenue = 0;
        Game.company.ongoingSeries.forEach(series => {
            if (series.status === 'active' && series.history.length > 0) {
                const lastIssue = series.history[series.history.length - 1];
                if (lastIssue) {
                    lastMonthSeriesRevenue += lastIssue.netRevenue || 0;
                }
            }
        });
        estimatedIncome += lastMonthSeriesRevenue;

        // 3. Investment returns
        if (typeof InvestmentManager !== 'undefined' && InvestmentManager.isUnlocked() && Game.company.investment && Game.company.investment.total > 0) {
            const monthlyReturn = Game.company.investment.total * InvestmentManager.INTEREST_RATE;
            estimatedIncome += monthlyReturn;
        }

        return {
            income: estimatedIncome,
            expenses: estimatedExpenses,
            salaries: estimatedSalaries,
            net: estimatedIncome - estimatedExpenses
        };
    },

    calculateMonthlyUpkeep: function() {
        if (typeof Game === 'undefined' || !Game.company) {
            return 0;
        }

        // 2. Despesas Fixas: Manutenção do Estúdio Ativo
        let studioUpkeep = 0;
        if (typeof StudioManager !== 'undefined' && Game.company.activeStudio) {
            const activeStudio = StudioManager.getActiveStudioData();
            if (activeStudio) {
                studioUpkeep = activeStudio.upkeep || 0;
            }
        }

        const financialDirector = EmployeeManager.getManagementRole('financial_director');
        let costReduction = 0;
        if (financialDirector) {
            // Discipline reduces a small percentage of monthly costs
            costReduction = studioUpkeep * (financialDirector.stats.discipline / 2000); // Max 5% reduction at 100 discipline
        }

        return studioUpkeep - costReduction;
    },

    processMonthlyClose: function() {
        // 1. Handle upkeep
        const upkeepCost = this.calculateMonthlyUpkeep();
        let totalExpenses = upkeepCost;

        // Handle loan payments
        if (Game.company.loan) {
            const payment = Game.company.loan.monthlyPayment;
            if (Game.company.money >= (upkeepCost + payment)) {
                totalExpenses += payment;
                Game.company.loan.remainingPayments--;
                Game.log(`🏦 A parcela mensal do empréstimo (R$ ${payment.toLocaleString('pt-BR')}) foi paga. Restam ${Game.company.loan.remainingPayments} parcelas.`);
                if (Game.company.loan.remainingPayments <= 0) {
                    Game.company.loan = null;
                    Game.log(`🎉 Seu empréstimo bancário foi totalmente pago!`);
                }
            } else {
                Game.log(`🚨 ALERTA: Você não conseguiu pagar a parcela do empréstimo de R$ ${payment.toLocaleString('pt-BR')}!`);
                // Future: Add penalties like increased debt or reputation loss.
            }
        }

        // Apply all expenses at once
        Game.company.money -= totalExpenses;
        
        // 2. Handle passive income/prestige
        const financialDirector = EmployeeManager.getManagementRole('financial_director');

        if (financialDirector && this.monthlySeriesNetRevenue > 0) {
            Game.log(`💬 [Relatório de ${financialDirector.name}] Nossas publicações geraram um lucro líquido de R$ ${this.monthlySeriesNetRevenue.toLocaleString('pt-BR', {minimumFractionDigits: 2})} este mês.`);
        }
        // Reseta o contador para o próximo mês
        this.monthlySeriesNetRevenue = 0;

        if (typeof StudioManager !== 'undefined') {
            if (StudioManager.studioHasFeature('loja_fisica')) {
                const passiveIncome = 5000;
                Game.company.money += passiveIncome;
                Game.log(`🏪 A loja física da sua sede gerou R$ ${passiveIncome.toLocaleString('pt-BR')} em renda passiva.`);
            }
            if (StudioManager.studioHasFeature('museu')) {
                // O prestígio do museu agora é calculado sistematicamente pelo PrestigeManager.
                Game.log(`🏛️ O museu em sua sede atraiu visitantes, contribuindo para o prestígio da editora.`);
            }
        }

        // 3. Update financial history
        this.finances.currentBalance = Game.company.money;
        const periodStr = `Mês ${Game.time.month} / ${Game.time.year}`;
        this.finances.history.unshift({
            period: periodStr,
            income: 0, // Income is now handled directly
            expenses: totalExpenses,
            net: -totalExpenses,
            balanceAfter: Game.company.money
        });

        if (this.finances.history.length > 12) {
            this.finances.history.pop();
        }
    }
};
