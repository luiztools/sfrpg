function AoiUmenokoji() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Sensei", 4);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Arena", 3);

    return {
        Nome: "Aoi Umenokoji",
        Estilo: "Aikidô",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Assinatura: "Movimentos de Bon Odori (dança japonesa)",
        Conceito: "Futura mestra de Aikijujutsu",
        Cronica: "Virtua Fighter 5R",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 5,
        Manha: 1,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Foot Sweep, Punch Defense, Kick Defense, Grappling Defense, Arm Wrist Lock, Pin, Back Roll Throw, Push Body, Dislocate Limb, Kippup, Breakfall, Block And Grab, Esquives",
        Combos: "Esquives para Dislocate Limb para Back Roll Throw (Dizzy), Kick Defense para Arm Wrist Lock para Push Body, Punch Defense para Arm Wrist Lock para Push Body, Esquives para Block And Grab para Arm Wrist Lock (Dizzy), Bloqueio para Throw para Back Roll Throw",
        Gloria: 6,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = AoiUmenokoji();
npc = calcPC(npc);
