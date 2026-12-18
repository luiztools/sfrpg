function WolfCobraKai() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);

    return {
        Nome: "Wolf",
        Estilo: "Kung Fu",
        Escola: "Iron Dragons",
        Jogador: "NPC",
        Assinatura: "Sorri de lado e estala o pescoço",
        Conceito: "Sensei do Iron Dragons",
        Cronica: "Cobra Kai",
        Equipe: "Iron Dragons",
        Time: "Iron Dragons",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Jump, Double Hit Kick, Backflip, Backflip Kick, Hurricane Kick, Punch Defense, Kick Defense, Deflecting Punch, Foot Sweep, Lightning Leg",
        Combos: "Deflecting Punch para Lightning Leg (Dizzy), Kick Defense para Hurricane Kick, Foot Sweep para Backflip Kick",
        Gloria: 4,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Tradicional",
        Posto: 5
    };
}

let npc = WolfCobraKai();
npc = calcPC(npc);
