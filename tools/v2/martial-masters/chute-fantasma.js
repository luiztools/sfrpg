function ChuteFantasma() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Chute Fantasma",
        Estilo: "Wu Shu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Aponta o dedo para si mesmo",
        Conceito: "Puxador de riquixá",
        Cronica: "Martial Masters",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 5,
        Labia: 4,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Double Hit Kick, Flash Kick, Flying Thrust Kick, Foot Sweep, Jump, Kick Defense, Kippup, Lightning Leg, Spinning Foot Sweep, Whirlwind Kick",
        Combos: "Double Hit Kick para Lightning Leg para Whirlwind Kick (Dizzy), Forward para Spinning Foot Sweep para Flying Thrust Kick (Dizzy)",
        Gloria: 7,
        Honra: 7,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(ChuteFantasma());
