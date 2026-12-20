function ChristieTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Sensei", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Dança", 3);

    return {
        Nome: "Christie Monteiro",
        Estilo: "Capoeira",
        Escola: "Professor particular (Eddy Gordo)",
        Jogador: "NPC",
        Assinatura: "Ginga",
        Conceito: "Dançarina",
        Cronica: "Tekken 4",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 3,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Spinning Foot Sweep, Double Hit Kick, Handstand Kick, Backflip Kick, Throw, Cartwheel Kick, Rhino Horn, Take Down, Psychokinetic Channeling, Tumbling Attack, Backflip",
        Combos: "Double Hit Kick para Spinning Foot Sweep para Cartwheel Kick, Cartwheel Kick para Tumbling Attack, Double Hit Kick para Handstand Kick para Rhino Horn, Bloqueio para Take Down para Backflip Kick",
        Gloria: 2,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc = ChristieTk4();
npc = calcPC(npc);
