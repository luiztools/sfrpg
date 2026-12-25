function Rasetsumaru() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Rasetsumaru",
        Estilo: "Kenjutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Lambe sua katana ensanguentada",
        Conceito: "Demônio Assassino Errante",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Claw, Bite, Foot Sweep, Throw, Back Roll Throw, Dragon Punch, Criminal Upper, Power Uppercut, Triple Strike, Air Blast, Buffalo Punch, Power Up",
        Combos: "Espada Strong para Espada Fierce para Criminal Upper (Dizzy), Foot Sweep para Espada Fierce (Dizzy), Espada Fierce para Dragon Punch (Dizzy), Buffalo Punch para Espada Jab para Dragon Punch (Dizzy)",
        Gloria: 7,
        Honra: 2,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Rasetsumaru();
npc = calcPC(npc);
