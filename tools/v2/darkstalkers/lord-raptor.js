function LordRaptorDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Arena", 3);
    antecedentes[4] = newCaracteristica("Mascote", 5);
    
    const talentos = [];
    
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
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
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
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Bite, Power Uppercut, Air Throw, Esquives, Flying Thrust Kick, Extendible Limbs, Lightning Leg, Musical Accompaniment, Hurricane Kick, Stunning Shout, Slide Kick, Yoga Teleport, Siberian Bear Crusher, Shock Treatment, Humanshift",
        Combos: "Jumping Short para Strong para Hurricane Kick (Dizzy); Bloqueio para Flying Thrust Kick para Lightning Leg; Stunning Shout para Flying Thrust Kick; Esquives para Hurricane Kick (Dizzy)",
        Gloria: 10,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(LordRaptorDS());