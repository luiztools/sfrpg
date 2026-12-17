function DarliDagger() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Item de Poder (Libertália)", 1);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Martelo", 4);
    const armas = [];
    armas[0] = "Espada Serra";
    armas[1] = "Martelo de Guerra";

    return {
        Nome: "Darli",
        Estilo: "Medieval Europeu",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Músculos!",
        Conceito: "Marinheira e Construtora de Navios",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 5,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Power Uppercut, Haymaker, Buffalo Punch, Ax Kick, Double Hit Punch, Stomach Pump, Shockwave, Esquives, Turn Punch, Toughskin",
        Combos: "Bloqueio para Shockwave para Buffalo Punch, Espada Jumping Strong para Ax Kick para Espada Fierce (Dizzy), Esquives para Stomach Pump (Dizzy), Shockwave para Espada Jumping Jab para Buffalo Punch, Bloqueio para Turn Punch",
        Gloria: 7,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = DarliDagger();
npc = calcPC(npc);
