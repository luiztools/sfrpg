function Charlotte() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Rapier";
    armas[1] = "Armadura Completa de Placas";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);
    novasPericias[1] = newCaracteristica("Equitação", 2);

    return {
        Nome: "Charlotte",
        Estilo: "Medieval Europeu",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "Nobre Esgrimista",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 0,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Flying Thrust Kick, Throw, Back Roll Throw, Hundred Hand Slap, Stepping Front Kick, Sonic Boom, Power Uppercut, Dragon Punch, Lunging Punch, Displacement, Esquives",
        Combos: "Espada Jumping Fierce para Stepping Front Kick para Dragon Punch (Dizzy), Espada Strong para Hundred Hand Slap para Hundred Hand Slap (Dizzy), Espada Jumping Fierce para Lunging Punch para Throw, Jumping Forward para Flying Knee Thrust para Back Roll Throw",
        Gloria: 8,
        Honra: 7,
        Chi: 8,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Charlotte();
npc = calcPC(npc);
