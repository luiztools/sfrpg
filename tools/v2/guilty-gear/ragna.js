function RagnaGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Artefato (Aramasa)", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    tecnicas[1] = newCaracteristica("Lança", 5);

    const armas = [];
    armas[0] = "Espada Larga";
    armas[1] = "Foice de Guerra";

    return {
        Nome: "Ragna the Bloodedge",
        Estilo: "Kenjutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A Blood-Scythe e o Azure Grimoire",
        Conceito: "O Ceifador de almas",
        Cronica: "Guilty Gear -Strive-",
        Forca: 7,
        Destreza: 6,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Power Uppercut, Dragon Punch, Ax Kick, Flying Knee Thrust, Dive Kick, Dashing Punch, Dashing Uppercut, Dashing Blade, Spinning Clothesline, Foot Sweep, Shockwave, Throw, Leech, Claw, Power Up",
        Combos: "Dashing Punch para Dragon Punch (Dizzy), Espada Strong para Shockwave",
        Gloria: 6,
        Honra: 4,
        Chi: 9,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 10,
    };
}

const npc = calcPC(RagnaGGS());
