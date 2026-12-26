function YagyuRanzou() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Herança de Clã", 5);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Fama", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Shuriken";
    armas[2] = "Bomba de Fumaça";

    return {
        Nome: "Yagyu Ranzou",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Clã Yagyu",
        Jogador: "NPC",
        Assinatura: "Divide-se em três e some na fumaça",
        Conceito: "Líder de um clã ninja",
        Cronica: "Double Dragon III (1990)",
        Forca: 3,
        Destreza: 6,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Soul Illusion, Dashing Blade, Flying Kick, Foot Sweep, Backflip, Jump",
        Combos: "Jump para Flying Kick, Dashing Blade para Foot Sweep",
        Gloria: 4,
        Honra: 2,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(YagyuRanzou());
