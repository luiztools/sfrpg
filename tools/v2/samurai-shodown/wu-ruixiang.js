function WuRuixiang() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Item de Poder (Escudo Feng Shui)", 5);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    const armas = [];
    armas[0] = "Escudo";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Wu-Ruixiang",
        Estilo: "Soul Power",
        Escola: "Dojô do Clã Wu",
        Jogador: "NPC",
        Assinatura: "Ajeita os óculos, muito envergonhada.",
        Conceito: "Aprendiz de Mística",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 5,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 6,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Slide Kick, Throw, Zen No Mind, Fireball, Improved Fireball, Fire Strike, Wall, Heal, Sense Element, Flying Fireball, Missile Reflection, Energy Reflection, San He, Drunken Monkey Roll, Shock Treatment",
        ItensDePoder: { "Escudo Feng Shui": "Air Blast, Drench" },
        Combos: "Bloqueio para Fire Strike para Drench (Dizzy), Escudo Strike para Escudo Jumping Strike para Flying Fireball (Dizzy), Wall para Escudo Strike para Shock Treatment (Dizzy), Escudo Strike para San He para Improved Fireball (Dizzy), Escudo Jumping Strike para Energy Reflection para Improved Fireball (Dizzy), Air Blast para Drunken Monkey Roll para Flying Fireball (Dizzy)",
        Gloria: 5,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = WuRuixiang();
npc = calcPC(npc);
