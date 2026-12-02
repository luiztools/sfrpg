function KyKiskeGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Fama", 5);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Item de Poder (Furaiken)", 6);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Furaiken";

    return {
        Nome: "Ky Kiske",
        Estilo: "Silat (Kenjutsu)",
        Escola: "Treinamento da Ordem Sacra",
        Jogador: "NPC",
        Assinatura: "Eletricidade",
        Conceito: "Líder da Ordem Sacra de Cavaleiros da Luz",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 6,
        Manha: 4,
        Labia: 4,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 7,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 5,
        Investigacao: 5,
        Medicina: 5,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Weapon Uppercut, Jump, Killing Blade, Chi Push, Fireball, Improved Fireball, Battojutsu, Flying Fireball, Slide Kick, Forward Flip Knee, Power Up, Condensed Energy",
        Combos: "Slide Kick para Espada Jab, Espada Jab para Forward Flip Knee (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(KyKiskeGG());
