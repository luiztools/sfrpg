function HuangFeihong() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Staff", 3);
    antecedentes[4] = newCaracteristica("Aliados", 5);
    antecedentes[5] = newCaracteristica("Contatos", 3);
    antecedentes[6] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Huang Feihong",
        Estilo: "Wu Shu",
        Escola: "Po Chi Lam",
        Jogador: "NPC",
        Assinatura: "Leque da justiça",
        Conceito: "Curandeiro chinês",
        Cronica: "Martial Masters",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 2,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 5,
        Computador: 0,
        Investigacao: 3,
        Medicina: 5,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 6,
        Foco: 5,
        ManobrasEspeciais: "Air Smash, Ax Kick, Buffalo Punch, Double Hit Kick, Drunken Monkey Roll, Flying Knee Thrust, Flying Thrust Kick, Foot Sweep, Jump, Kippup, Regeneration, Shock Treatment, Throw",
        Combos: "Jumping Forward para Double Hit Kick para Roundhouse (Dizzy), Flying Thrust Kick para Ax Kick para Air Smash (Dizzy), Buffalo Punch para Fierce para Shock Treatment (Dizzy)",
        Gloria: 10,
        Honra: 10,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

const npc = calcPC(HuangFeihong());
