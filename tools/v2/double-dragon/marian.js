function Marian() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    antecedentes[5] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Marian",
        Estilo: "Wu Shu",
        Escola: "Dojô Dragão Duplo",
        Jogador: "NPC",
        Assinatura: "Ajeita os cabelos",
        Conceito: "Líder de Rua",
        Cronica: "Double Dragon",
        Forca: 3,
        Destreza: 6,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 5,
        Labia: 5,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 4,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 3,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Spinning Back Fist, Triple Strike, Double Hit Kick, Foot Sweep, Flying Thrust Kick, Throw, Jump, Kippup, Cannon Drill, Wall Spring",
        Combos: "Spinning Back Fist para Double Hit Kick para Flying Thrust Kick, Flying Thrust Kick para Flying Thrust Kick para Flying Thrust Kick (Dizzy), Jumping Forward para Foot Sweep para Cannon Drill (Dizzy), Bloqueio para Throw para Wall Spring",
        Gloria: 5,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(Marian());
