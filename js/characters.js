/*
==========================================================
 CÔMICO - CHARACTER MANAGER v1.0
==========================================================
*/

const CharacterManager = {
    init: function() {
        if (!Game.company.characters) {
            Game.company.characters = [];
        }
    },

    buyCharacter: function(competitorId, characterId) {
        const competitorState = AIManager.getCompetitorState(competitorId);
        if (!competitorState || !competitorState.characters) return;

        const charIndex = competitorState.characters.findIndex(c => c.id === characterId);
        if (charIndex === -1) return;

        const character = competitorState.characters[charIndex];
        if (!character || !character.isForSale) return;

        const price = character.buyPrice;
        if (Game.company.money < price) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Dinheiro insuficiente. Você precisa de R$ ${price.toLocaleString('pt-BR')}.`);
            return;
        }

        if (confirm(`Comprar os direitos permanentes do personagem "${character.name}" por R$ ${price.toLocaleString('pt-BR')}?`)) {
            Game.company.money -= price;

            // Check if a licensed version already exists in player's inventory
            const existingLicensedChar = Game.company.characters.find(
                c => c.isLicensed && c.originalId === characterId
            );

            if (existingLicensedChar) {
                // Upgrade the existing licensed character to a permanent one
                delete existingLicensedChar.isLicensed;
                delete existingLicensedChar.licenseDuration;
                delete existingLicensedChar.originalId;
                existingLicensedChar.creator = Game.company.name;

                // Remove the original from the competitor's list
                competitorState.characters.splice(charIndex, 1);

                Game.log(`©️ Você adquiriu os direitos permanentes de "${existingLicensedChar.name}". A licença foi convertida em propriedade.`);
            } else {
                // Normal purchase flow if no license exists
                const [boughtCharacter] = competitorState.characters.splice(charIndex, 1);
                
                delete boughtCharacter.isForSale;
                delete boughtCharacter.buyPrice;
                delete boughtCharacter.licensePrice;
                boughtCharacter.creator = Game.company.name;

                Game.company.characters.push(boughtCharacter);
                
                Game.log(`©️ Você adquiriu os direitos permanentes de "${boughtCharacter.name}" da ${competitorState.name}!`);
            }

            UI.refresh();
        }
    },

    licenseCharacter: function(competitorId, characterId) {
        const competitorState = AIManager.getCompetitorState(competitorId);
        if (!competitorState || !competitorState.characters) return;

        const character = competitorState.characters.find(c => c.id === characterId);
        if (!character || !character.isForSale) return;

        const price = character.licensePrice;
        if (Game.company.money < price) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Dinheiro insuficiente. Você precisa de R$ ${price.toLocaleString('pt-BR')}.`);
            return;
        }

        if (confirm(`Licenciar o personagem "${character.name}" por 1 ano por R$ ${price.toLocaleString('pt-BR')}?`)) {
            Game.company.money -= price;

            const licensedChar = { ...character }; 
            licensedChar.ownerId = competitorId; // Store the owner's ID
            licensedChar.originalId = character.id; // Store the original ID
            licensedChar.id = `licensed_${character.id}_${Date.now()}`; // Make ID unique
            licensedChar.isLicensed = true;
            licensedChar.licenseDuration = 12; // 12 months
            
            delete licensedChar.isForSale;
            delete licensedChar.buyPrice;
            delete licensedChar.licensePrice;

            Game.company.characters.push(licensedChar);

            Game.log(`©️ Você licenciou os direitos de "${licensedChar.name}" por 1 ano.`);
            UI.refresh();
        }
    },

    forgetCharacter: function(characterId) {
        const charIndex = Game.company.characters.findIndex(c => c.id === characterId);
        if (charIndex === -1) return;

        const character = Game.company.characters[charIndex];

        // Double-check it's not licensed, though the button shouldn't appear anyway.
        if (character.isLicensed) {
            UIPages.openInfoModal("Ação Bloqueada", "Personagens licenciados não podem ser esquecidos.");
            return;
        }

        if (confirm(`Tem certeza que deseja esquecer o personagem "${character.name}"? Ele será removido permanentemente da sua galeria.`)) {
            Game.company.characters.splice(charIndex, 1);
            Game.log(`- O personagem "${character.name}" foi esquecido e removido da sua galeria.`);
            UI.refresh();
        }
    },

    processMonthlyLicenses: function() {
        if (!Game.company.characters || Game.company.characters.length === 0) return;

        for (let i = Game.company.characters.length - 1; i >= 0; i--) {
            const char = Game.company.characters[i];
            if (char.isLicensed) {
                char.licenseDuration--;
                if (char.licenseDuration <= 0) {
                    // Find and cancel series using this character
                    const seriesToCancel = Game.company.ongoingSeries.filter(
                        s => s.character === char.name && s.status === 'active'
                    );

                    let logMessage = `©️ A licença para o personagem "${char.name}" expirou e ele foi removido da sua galeria.`;

                    if (seriesToCancel.length > 0) {
                        seriesToCancel.forEach(series => {
                            ComicsManager.cancelSeries(series.id, true); // Silently cancel the series
                        });
                        logMessage += ` Todas as séries ativas com este personagem foram canceladas.`;
                    }
                    
                    Game.log(logMessage);
                    Game.company.characters.splice(i, 1);
                }
            }
        }
    },

    processCharacterUsage: function() {
        if (!Game.company.characters || Game.company.characters.length === 0) return;

        const TEN_YEARS_IN_MONTHS = 120;

        for (let i = Game.company.characters.length - 1; i >= 0; i--) {
            const char = Game.company.characters[i];

            // Only apply to player-owned, non-licensed characters that have a usage tracker
            if (char.isLicensed || !char.lastUsed) continue;

            const monthsSinceLastUse = (Game.time.year - char.lastUsed.year) * 12 + (Game.time.month - char.lastUsed.month);

            if (monthsSinceLastUse >= TEN_YEARS_IN_MONTHS) {
                // Safeguard: check if it's being used in an active series RIGHT NOW.
                const isInActiveSeries = Game.company.ongoingSeries.some(
                    s => s.status === 'active' && s.character === char.name
                );

                if (!isInActiveSeries) {
                    Game.log(`- O personagem "${char.name}" caiu no esquecimento público após 10 anos sem uso e foi removido.`);
                    Game.company.characters.splice(i, 1);
                }
            }
        }
    }
};
