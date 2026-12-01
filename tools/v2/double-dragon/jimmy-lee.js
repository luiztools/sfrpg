function JimmyLee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Elemental (Fogo)", 4);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Recursos", 3);
    antecedentes[6] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Jimmy Lee",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular e Autodidata",
        Jogador: "NPC",
        Assinatura: "Grito de vitória",
        Conceito: "Dragão Vermelho",
        Cronica: "Double Dragon",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Dragon Punch, Dashing Punch, Flaming Dragon Punch, Triple Strike, Double Hit Kick, Air Hurricane Kick, Hurricane Kick, Foot Sweep, Spinning Foot Sweep, Maka Wara, Throw, Back Roll Throw, Jump, Kippup, Fireball, Improved Fireball",
        Combos: "Power Uppercut para Dragon Punch para Dragon Punch (Dizzy), Double Hit Punch para Foot Sweep para Dashing Punch (Dizzy), Jumping Forward para Foot Sweep para Dragon Punch (Dizzy), Jumping Forward para Foot Sweep para Hurricane Kick (Dizzy)",
        Gloria: 10,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

const npc = calcPC(JimmyLee());
