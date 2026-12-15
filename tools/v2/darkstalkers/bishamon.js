function BishamonDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Arena", 3);

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    
    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Bishamon",
        Estilo: "Kenjutsu",
        Escola: "Itto-Ryu",
        Jogador: "NPC",
        Assinatura: "Face no meio da armadura",
        Conceito: "Armadura Yokai",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 4,
        Estilos: 6,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 3,
        Chute: 4,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Power Uppercut, Dragon Punch, Double Hit Punch, Hundred Hand Slap, Cobra Charm, Yoga Teleport, Deflecting Weapon, Dashing Blade, Battojutsu, Esquives, Displacement, Telekinesis, Fireball, Bear Hug, Foot Sweep, Toughskin",
        Combos: "Espada Jab para Dashing Blade (Dizzy); Esquives para Cobra Charm para Hundred Hand Slap (Dizzy); Jumping Forward para Yoga Teleport para Espada Fierce; Dashing Blade para Deflecting Weapon para Dragon Punch; Fireball para Dashing Blade (dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 9,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(BishamonDS());