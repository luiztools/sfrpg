function ElBlaze() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Apoio", 1);
    antecedentes[3] = newCaracteristica("Arena", 1);
    antecedentes[4] = newCaracteristica("Fama", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "El Blaze",
        Estilo: "Wrestling (Lucha Libre)",
        Escola: "Academia familiar",
        Jogador: "NPC",
        Assinatura: "Ginga de um lado para o outro",
        Conceito: "Lutador profissional",
        Cronica: "Virtua Fighter 5R",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 2,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 4,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Jump, Throw, Light Feet, Kippup, Suplex, Drunken Monkey Roll, Backflip Kick, Air Smash, Foot Sweep, Choke Throw, Thigh Press, Pile Driver, Wall Spring, Pin, Back Breaker, Improved Pin, Musical Accompaniment, Esquives",
        Combos: "Drunken Monkey Roll para Wall Spring para Roundhouse, Esquives para Choke Throw para Improved Pin, Jab para Thigh Press para Air Smash (Dizzy), Forward para Pile Driver para Air Smash (Dizzy), Esquives para Improved Pin",
        Gloria: 6,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc = ElBlaze();
npc = calcPC(npc);
