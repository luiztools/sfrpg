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
        Forca: 5,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Jump, Double Hit Kick, Backflip, Backflip Kick, Hurricane Kick, Foot Sweep, Lightning Leg",
        Combos: "Backflip Kick para Lightning Leg (Dizzy), Double Hit Kick para Hurricane Kick, Foot Sweep para Backflip Kick",
        Gloria: 4,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 14,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc = WolfCobraKai();
npc = calcPC(npc);
