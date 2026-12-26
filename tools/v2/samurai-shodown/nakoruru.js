function Nakoruru() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Mascote (Águia)", 4);
    antecedentes[2] = newCaracteristica("Mascote (Lobo)", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    
    const armas = [];
    armas[0] = "Wakizashi";

    return {
        Nome: "Nakoruru",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Seu pai",
        Jogador: "NPC",
        Assinatura: "Risadas envergonhadas.",
        Conceito: "Ainu Sacerdotisa de Kamui",
        Cronica: "Samurai Shodown",
        Forca: 3,
        Destreza: 7,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 0,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 4,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Disengage, Monkey Grab Punch, Slide Kick, Wall Spring, Diving Hawk, Brain Cracker, Chi Kun Healing, Balance, Missile Reflection, Energy Reflection",
        Combos: "Faca Jumping Fierce para Faca Fierce para Throw (Dizzy), Faca Jumping Fierce para Faca Fierce para Slide Kick (Dizzy), Faca Jumping Fierce para Monkey Grab Punch para Brain Cracker (Dizzy), Wall Spring para Diving Hawk para Slide Kick (Dizzy)",
        Gloria: 6,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Nakoruru();
npc = calcPC(npc);
