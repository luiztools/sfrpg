function IzunaGG2() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Izuna",
        Estilo: "Kenjutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Orelhas de raposa e o grampo vermelho e branco",
        Conceito: "Yokai andarilho do Backyard",
        Cronica: "Guilty Gear 2: Overture",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 6,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 5,
        Manha: 4,
        Labia: 4,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip, Empty Step, Power Uppercut, Dashing Blade, Tumbling Attack, Double Hit Punch, Foot Sweep, Fireball, Improved Fireball, Repeating Fireball, Ice Blast, Shock Treatment, Claw, Power Up, Condensed Energy",
        Combos: "Ice Blast para Dashing Blade (Dizzy)",
        Gloria: 3,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(IzunaGG2());
