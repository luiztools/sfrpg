function JackyBryant() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Arena", 2);
    antecedentes[3] = newCaracteristica("Recursos", 3);

    return {
        Nome: "Jacky Bryant",
        Estilo: "Jeet Kune Dô",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Salta e chuta girando o corpo",
        Conceito: "Piloto da Indy 500",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 5,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Jump, Kippup, Throw, Spinning Back Fist, Spinning Knuckle, Flash Kick, Foot Sweep, Triple Strike, Lightning Leg, Double Hit Kick, Brain Cracker, Monkey Grab Punch, Head Butt, Displacement, Esquives",
        Combos: "Spinning Knuckle para Triple Strike para Fierce (Dizzy), Monkey Grab Punch para Foot Sweep para Flash Kick, Short para Lightning Leg para Flash Kick (Dizzy), Monkey Grab Punch para Throw para Brain Cracker (Dizzy), Esquives para Spinning Knuckle para Foot Sweep",
        Gloria: 5,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc = JackyBryant();
npc = calcPC(npc);
