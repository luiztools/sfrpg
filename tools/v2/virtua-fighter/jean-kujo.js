function JeanKujo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Apoio", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Jean Kujo",
        Estilo: "Karatê Shotokan",
        Escola: "J6",
        Jogador: "NPC",
        Equipe: "J6",
        Time: "J6",
        Assinatura: "Dois chutes giratórios, um no ar e outro no chão",
        Conceito: "Assassino",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 1,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 3,
        Estilos: 1,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Haymaker, Power Uppercut, Psychokinetic Channeling, Lunging Punch, Triple Strike, Double Hit Kick, Foot Sweep, Elbow Smash, Back Roll Throw, Punch Defense, Neck Choke",
        Combos: "Strong para Forward para Foot Sweep (Dizzy), Lunging Punch para Short para Elbow Smash (Dizzy), Punch Defense para Fierce para Triple Strike (Dizzy), Bloqueio para Back Roll Throw para Neck Choke, Lunging Punch para Foot Sweep para Double Hit Kick (Dizzy)",
        Gloria: 6,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = JeanKujo();
npc = calcPC(npc);
