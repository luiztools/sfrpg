function LordRaptorDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);
    antecedentes[4] = newCaracteristica("Mascote", 5);
    
    const talentos = [];

    const pericias = [];
    pericias[0] = newCaracteristica("Performance", 5);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Serra Elétrica", 3);
    
    const armas = [];
    armas[0] = "Serra Elétrica";

    return {
        Nome: "Lord Raptor",
        Estilo: "Kickboxe",
        Escola: "Academias australianas variadas",
        Jogador: "NPC",
        Assinatura: "Solo de guitarra sobrenatural",
        Conceito: "Roqueiro Zumbi",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 6,
        Labia: 4,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 6,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Bite, Power Uppercut, Air Throw, Esquives, Flying Thrust Kick, Extendible Limbs, Lightning Leg, Musical Accompaniment, Hurricane Kick, Stunning Shout, Slide Kick, Yoga Teleport, Siberian Bear Crusher, Shock Treatment, Humanshift",
        Combos: "Jumping Short para Strong para Hurricane Kick (Dizzy); Bloqueio para Flying Thrust Kick para Lightning Leg; Stunning Shout para Flying Thrust Kick; Esquives para Hurricane Kick (Dizzy)",
        Gloria: 10,
        Honra: 1,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(LordRaptorDS());