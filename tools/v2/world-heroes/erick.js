function Erick() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Elemental (Gelo)", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Machado", 4);
    const armas = [];
    armas[0] = "Machado Curto";
    armas[1] = "Escudo";

    return {
        Nome: "Erick",
        Estilo: "Wrestling (Glimae)",
        Jogador: "NPC",
        Assinatura: "Toca a corneta viking",
        Conceito: "Chefe de um clã viking",
        Cronica: "World Heroes",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flying Head Butt, Head Butt, Ice Blast, Jump, Psychokinetic Channeling, Pile Driver, Spinning Pile Driver, Throw, Buffalo Punch, Dashing Blade, Sonic Boom",
        Combos: "Ice Blast para Bull Head (Dizzy), Machado Fierce para Sonic Boom, Jumping Fierce para Head Butt para Spinning Pile Driver (Dizzy)",
        Gloria: 5,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Erick());
