function JackWH() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);
    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Jack",
        Estilo: "Ninjitsu Espanhol",
        Jogador: "NPC",
        Assinatura: "Lambe o sangue das garras",
        Conceito: "Assassino estripador",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Backflip, Flying Body Spear, Jump, Kippup, Knee Basher, Shock Treatment, Throw, Tumbling Attack",
        Combos: "Tumbling Attack para Knee Basher (Dizzy), Garra Strong para Garra Strong para Shock Treatment (Dizzy), Backflip para Flying Body Spear",
        Gloria: 4,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(JackWH());
