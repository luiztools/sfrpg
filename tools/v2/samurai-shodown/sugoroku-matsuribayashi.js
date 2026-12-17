function SugorokuMatsuribayashi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Contatos", 2);
    antecedentes[4] = newCaracteristica("Fama", 1);
    antecedentes[5] = newCaracteristica("Item de Poder (Canhão de Fogos de Artifício)", 2);
    antecedentes[6] = newCaracteristica("Recursos", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Martelo", 5);
    
    const armas = [];
    armas[0] = "Marreta";
    
    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Ciências", 3);

    return {
        Nome: "Sugoroku",
        Estilo: "Sumô (Medieval Europeu)",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Assinatura: "Gargalhadas e Fogos de Artifício.",
        Conceito: "Mestre do Festival do Fogo",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 4,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosConhecimentos: novosConhecimentos,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Toughskin, San He, Hyper Tackle, Throw, Spinning Clothesline, Face Slam, Back Breaker, Bear Hug, Air Smash, Foot Sweep, Buffalo Punch",
        ItensDePoder: { "Canhão de Fogos de Artifício": "Flying Head Butt" },
        Combos: "Flying Head Butt para Spinning Clothesline para Back Breaker, San He para Buffalo Punch para Throw (Dizzy), Movimento para Hyper Tackle para Air Smash, Bloqueio para Throw para Flying Head Butt, Aparar para Back Breaker para Throw (Dizzy)",
        Gloria: 8,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = SugorokuMatsuribayashi();
npc = calcPC(npc);
