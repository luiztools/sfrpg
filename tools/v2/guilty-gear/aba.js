function AbaGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Artefato (Paracelsus)", 3);
    antecedentes[2] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Machado", 5);

    const armas = [];
    armas[0] = "Machado Grande";
    armas[1] = "Paracelsus (Jealous Rage)";

    return {
        Nome: "A.B.A",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A chave Paracelsus",
        Conceito: "Homúnculo apaixonada",
        Cronica: "Guilty Gear -Strive-",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 4,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ArtefatosBonus: { "Paracelsus": 3 },
        ArmasSemPC: ["Machado Grande"],
        ManobrasEspeciais: "Jump, Power Uppercut, Spinning Clothesline, Triple Strike, Dashing Blade, Foot Sweep, Weapon Defense, Deflecting Weapon, Flying Kick, Throw, Choke Throw, Fireball, Ground Fireball, Regeneration",
        Combos: "Dashing Blade para Power Uppercut (Dizzy), Jab para Choke Throw",
        Gloria: 2,
        Honra: 4,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(AbaGGS());
