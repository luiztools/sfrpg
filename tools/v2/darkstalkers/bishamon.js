function Oboro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Fúria Assassina (DS)", 1);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Artefato (Armadura de Hannya)", 2);
    antecedentes[4] = newCaracteristica("Artefato (Katana de Hannya)", 0);

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Armadura de Hannya";

    return {
        Nome: "Oboro Bishamon",
        Estilo: "Kenjutsu",
        Escola: "Itto-Ryu",
        Jogador: "NPC",
        Assinatura: "Face no meio da armadura",
        Conceito: "Armadura Yokai",
        Cronica: "Darkstalkers",
        Forca: 6,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 6,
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
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ArtefatosBonus: { "Armadura de Hannya": 2 },
        ManobrasEspeciais: "Jump, Throw, Kippup, Power Uppercut, Dragon Punch, Double Hit Punch, Hundred Hand Slap, Cobra Charm, Yoga Teleport, Dashing Blade, Battojutsu, Esquives, Displacement, Telekinesis, Fireball, Bear Hug, Foot Sweep, Toughskin",
        Combos: "Espada Jab para Dashing Blade (Dizzy); Esquives para Cobra Charm para Hundred Hand Slap (Dizzy); Jumping Forward para Yoga Teleport para Espada Fierce; Dashing Blade para Dragon Punch; Fireball para Dashing Blade (dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function BishamonDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Fúria Assassina (DS)", 1);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Artefato (Armadura de Hannya)", 2);
    antecedentes[4] = newCaracteristica("Artefato (Katana de Hannya)", 0);

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Armadura de Hannya";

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
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ArtefatosBonus: { "Armadura de Hannya": 2 },
        ManobrasEspeciais: "Jump, Throw, Kippup, Power Uppercut, Dragon Punch, Double Hit Punch, Hundred Hand Slap, Cobra Charm, Yoga Teleport, Dashing Blade, Battojutsu, Esquives, Displacement, Telekinesis, Fireball, Bear Hug, Foot Sweep, Toughskin",
        Combos: "Espada Jab para Dashing Blade (Dizzy); Esquives para Cobra Charm para Hundred Hand Slap (Dizzy); Jumping Forward para Yoga Teleport para Espada Fierce; Dashing Blade para Dragon Punch; Fireball para Dashing Blade (dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if(getParameterByName('age') === 'oboro') npc = Oboro();
else npc = BishamonDS();

npc = calcPC(npc);