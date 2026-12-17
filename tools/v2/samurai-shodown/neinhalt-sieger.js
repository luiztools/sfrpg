function NeinhaltSieger() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Item de Poder (Krayfish Klaw)", 5);
    antecedentes[5] = newCaracteristica("Mascote", 2);
    antecedentes[6] = newCaracteristica("Recursos", 4);
    const armas = [];
    armas[0] = "Krayfish Klaw";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Equitação", 3);
    novasPericias[1] = newCaracteristica("Etiqueta", 1);
    novasPericias[2] = newCaracteristica("Armeiro", 4);

    return {
        Nome: "Neinhalt",
        Estilo: "Forças Especiais",
        Escola: "Guarda Real da Prússia",
        Jogador: "NPC",
        Assinatura: "Levanta o escudo do seu reino.",
        Conceito: "Knight Chefe da guarda real",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 5,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 6,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 4,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Buffalo Punch, Handstand Kick, Slide Kick, Missile Reflection, Energy Reflection, Air Throw, Back Breaker, Brain Cracker, Pile Driver, Air Smash, Jump, Flying Tackle",
        ItensDePoder: { "Krayfish Klaw": "Flaming Fist, Fire Strike" },
        Combos: "Slide Kick para Power Uppercut para Pile Driver (Dizzy), Jumping Fierce para Strong para Brain Cracker (Dizzy), Jumping Fierce para Strong para Fire Strike (Dizzy), Bloqueio para Energy Reflection para Fire Strike, Bloqueio para Flying Tackle",
        Gloria: 8,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = NeinhaltSieger();
npc = calcPC(npc);
