function Dural() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Arena", 4);

    return {
        Nome: "Dural",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Equipe: "J6",
        Time: "J6",
        Assinatura: "Mostra o punho fechado",
        Conceito: "Assassina do Julgamento 6",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 0,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Buffalo Punch, Suplex, Neck Choke, Power Uppercut, Foot Sweep, Flying Tackle, Double Hit Kick, Flying Knee Thrust, Backflip Kick, Regeneration, Toughskin, Tanden Copy, Displacement, Elbow Smash, Esquives",
        Combos: "Elbow Smash para Foot Sweep para Backflip Kick (Dizzy), Flying Knee Thrust para Buffalo Punch para Suplex (Dizzy), Backflip Kick para Flying Tackle para Neck Choke (Dizzy), Displacement para Fierce para Roundhouse (Dizzy)",
        Gloria: 7,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc = Dural();
npc = calcPC(npc);
