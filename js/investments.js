/*
==========================================================
 CÔMICO - INVESTMENT ENGINE v1.0
==========================================================
*/

const InvestmentManager = {
    INTEREST_RATE: 0.03, // 3%
    WITHDRAWAL_TAX_RATE: 0.10, // 10% on profit
    MAX_INVESTMENT_PER_TRANSACTION: 1000,
    TOTAL_INVESTMENT_CAP: 100000,

    init: function() {
        if (!Game.company.investment) {
            Game.company.investment = {
                principal: 0,
                total: 0,
                hasInvestedThisMonth: false
            };
        }
    },

    isUnlocked: function() {
        const financialDirector = EmployeeManager.getManagementRole('financial_director');
        return financialDirector && financialDirector.stats.discipline >= 75;
    },

    invest: function(amount) {
        amount = parseInt(amount, 10);

        if (!this.isUnlocked()) {
            UIPages.openInfoModal("Acesso Bloqueado", "Você precisa de um Diretor Financeiro com 75 ou mais de Disciplina para acessar os investimentos.");
            return false;
        }

        if (isNaN(amount) || amount <= 0) {
            UIPages.openInfoModal("Valor Inválido", "Por favor, insira um valor de investimento válido.");
            return false;
        }

        if (amount > this.MAX_INVESTMENT_PER_TRANSACTION) {
            UIPages.openInfoModal("Limite Excedido", `Você só pode investir até R$ ${this.MAX_INVESTMENT_PER_TRANSACTION.toLocaleString('pt-BR')} por vez.`);
            return false;
        }

        if (Game.company.money < amount) {
            UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem dinheiro suficiente para realizar este investimento.");
            return false;
        }

        if ((Game.company.investment.total + amount) > this.TOTAL_INVESTMENT_CAP) {
            UIPages.openInfoModal("Limite Excedido", `O valor total do seu portfólio de investimentos não pode ultrapassar R$ ${this.TOTAL_INVESTMENT_CAP.toLocaleString('pt-BR')}.`);
            return false;
        }

        Game.company.money -= amount;
        Game.company.investment.principal += amount;
        Game.company.investment.total += amount;
        Game.company.investment.hasInvestedThisMonth = true;

        Game.log(`📈 Você investiu R$ ${amount.toLocaleString('pt-BR')}.`);
        UI.refresh();
        return true;
    },

    withdraw: function() {
        if (!this.isUnlocked()) return;

        const investment = Game.company.investment;
        if (investment.total <= 0) {
            UIPages.openInfoModal("Sem Fundos", "Você não tem dinheiro investido para resgatar.");
            return;
        }

        const profit = investment.total - investment.principal;
        let tax = 0;
        if (profit > 0) {
            tax = profit * this.WITHDRAWAL_TAX_RATE;
        }

        const amountToReceive = investment.total - tax;

        const message = `Resgatar todo o investimento?\n\nValor total: R$ ${investment.total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}\nLucro: R$ ${profit.toLocaleString('pt-BR', {minimumFractionDigits: 2})}\nImposto sobre o lucro (10%): R$ ${tax.toLocaleString('pt-BR', {minimumFractionDigits: 2})}\n\nVocê receberá R$ ${amountToReceive.toLocaleString('pt-BR', {minimumFractionDigits: 2})}.`;
        UIPages.openConfirmationModal(
            "Resgatar Investimento",
            message,
            () => {
                Game.company.money += amountToReceive;
                investment.principal = 0;
                investment.total = 0;
                Game.log(`💰 Você resgatou seu investimento e recebeu R$ ${amountToReceive.toLocaleString('pt-BR', {minimumFractionDigits: 2})}.`);
                UI.refresh();
            },
            { confirmText: 'Resgatar', confirmClass: 'default' }
        );
    },

    processMonthlyReturn: function() {
        if (Game.company.investment && Game.company.investment.total > 0 && Game.company.investment.total < this.TOTAL_INVESTMENT_CAP) {
            const currentTotal = Game.company.investment.total;
            const monthlyReturn = currentTotal * this.INTEREST_RATE;
            const newTotal = currentTotal + monthlyReturn;

            if (newTotal >= this.TOTAL_INVESTMENT_CAP) {
                Game.company.investment.total = this.TOTAL_INVESTMENT_CAP;
                Game.log(`🏦 Seu investimento atingiu o teto de R$ ${this.TOTAL_INVESTMENT_CAP.toLocaleString('pt-BR')}.`);
            } else {
                Game.company.investment.total = newTotal;
                Game.log(`🏦 Seu investimento rendeu R$ ${monthlyReturn.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} este mês.`);
            }
        }
    }
};