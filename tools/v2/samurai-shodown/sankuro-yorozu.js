function SankuroYorozu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Martelo", 4);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 4);
    tecnicas[2] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Marreta";
    armas[1] = "Pistola";
    armas[2] = "Granada";

    return {
        Nome: "Sankuro",
        Estilo: "Wrestling (Medieval Europeu)",
        Escola: "Gangue de rua",
        Jogador: "NPC",
        Assinatura: "Gargalha e insulta o oponente.",
        Conceito: "Líder de gangue e Criminoso mercenário",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 5,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Punch, Power Uppercut, Dragon Punch, Double Hit Kick, Throw, Jump, Kippup, Slide Kick, Acid Breath, Inferno Strike, Sonic Boom, Back Breaker, Bear Hug, Regeneration, Entrancing Cobra, ",
        Combos: "Inferno Strike para Martelo Jab para Buffalo Punch (Dizzy), Martelo Jumping Fierce para Buffalo Punch para Bear Hug (Dizzy), Martelo Jumping Fierce para Buffalo Punch para Acid Breath (Dizzy), Sonic Boom para Double Hit Kick para Slide Kick (Dizzy), Entrancing Cobra para Regeneration, Pistola Shot para Movimento para Pistola Shot",
        Gloria: 6,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = SankuroYorozu();
npc = calcPC(npc);
