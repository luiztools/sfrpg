function Rera() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Mascote", 5);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    const armas = [];
    armas[0] = "Wakizashi";

    return {
        Nome: "Rera",
        Estilo: "Ninjitsu",
        Escola: "Seu pai",
        Jogador: "NPC",
        Assinatura: "Risada cínica",
        Conceito: "Alter-ego",
        Cronica: "Samurai Shodown",
        Forca: 3,
        Destreza: 7,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 0,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 6,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Stomach Pump, Back Roll Throw, Disengage, Monkey Grab Punch, Slide Kick, Wall Spring, Diving Hawk, Chi Kun Healing, Balance, Missile Reflection, Energy Reflection, Knife Hand Strike",
        Combos: "Faca Jumping Fierce para Knife Hand Strike para Slide Kick (Dizzy), Faca Jumping Fierce para Monkey Grab Punch para Stomach Pump (Dizzy), Wall Spring para Diving Hawk para Slide Kick (Dizzy)",
        Gloria: 8,
        Honra: 4,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Rera();
npc = calcPC(npc);
