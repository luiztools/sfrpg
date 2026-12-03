function HsienKoDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Aliados", 3);

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 6);
    
    const armas = [];
    armas[0] = "Shuriken";
    armas[1] = "Machadinha Arremessada";
    armas[2] = "Granada";

    return {
        Nome: "Hsien-Ko",
        Estilo: "Kung Fu",
        Escola: "Dojô Familiar Shao",
        Jogador: "NPC",
        Assinatura: "Membros separadoras",
        Conceito: "Jiang Shi DarkHunter",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 4,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Claw, Regeneration, Extendible Limbs, Balance, Double Jump, Fireball, Improved Fireball, Final Wave, Shockwave, Argentine Back Breaker, Energy Reflection",
        Combos: "Jab para Jumping Fierce para Final Wave; Improved Fireball para Shockwave para Strong (Dizzy); Shuriken para Jumping Forward para Shuriken; Jumping Jab para Hair Throw para Improved Fireball (Dizzy)",
        Gloria: 5,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

function MeiLingDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Aliados", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    
    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Mei-Ling",
        Estilo: "Kung Fu",
        Escola: "Dojô Familiar Shao",
        Jogador: "NPC",
        Assinatura: "Guarda seus selos e sorri",
        Conceito: "Sacerdotisa DarkHunter",
        Cronica: "Darkstalkers",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 4,
        Manha: 3,
        Labia: 4,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 3,
        Investigacao: 3,
        Medicina: 4,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Telepathy, Mind Reading, Chi Kun Healing, Cobra Charm, Zen No Mind, San He",
        Combos: "Espada Strong para San He para Espada Fierce",
        Gloria: 5,
        Honra: 10,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === "mei-ling") npc = MeiLingDS();
else npc = HsienKoDS();
npc = calcPC(npc);