function Rimururu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Mascote", 5);
    antecedentes[3] = newCaracteristica("Elemental (Gelo)", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    const armas = [];
    armas[0] = "Wakizashi";

    return {
        Nome: "Rimururu",
        Estilo: "Ninjitsu",
        Escola: "Nakoruru",
        Jogador: "NPC",
        Assinatura: "Risadas e faz nevar",
        Conceito: "Sacerdotisa Ainu",
        Cronica: "Samurai Shodown",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 0,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Disengage, Slide Kick, Chi Kun Healing, Balance, Wall Spring, Ice Blast, Wall, Freeze Strike, Stone, Missile Reflection, Stomach Pump",
        Combos: "Faca Jumping Fierce para Faca Fierce para Throw (Dizzy), Faca Jumping Fierce para Wall para Slide Kick (Dizzy), Jumping Fierce para Stomach Pump (Dizzy)",
        Gloria: 6,
        Honra: 7,
        Chi: 10,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Rimururu();
npc = calcPC(npc);
