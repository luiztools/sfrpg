function BillyLee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Elemental (Ar)", 4);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Recursos", 3);
    antecedentes[6] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Billy Lee",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular e Autodidata",
        Jogador: "NPC",
        Assinatura: "Olhar determinado",
        Conceito: "Dragão Azul",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Dragon Punch, Dashing Punch, Flaming Dragon Punch, Triple Strike, Double Hit Kick, Air Hurricane Kick, Hurricane Kick, Foot Sweep, Spinning Foot Sweep, Maka Wara, Throw, Back Roll Throw, Jump, Kippup, Fireball, Improved Fireball",
        Combos: "Dashing Punch para Dashing Punch para Dashing Punch (Dizzy), Double Hit Punch para Foot Sweep para Dashing Punch (Dizzy), Jumping Forward para Foot Sweep para Dragon Punch (Dizzy), Improved Fireball para Flaming Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

const npc = calcPC(BillyLee());
