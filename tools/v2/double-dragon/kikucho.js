function Kikucho() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Fama", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Kikucho",
        Estilo: "Kenjutsu",
        Escola: "Gangue de samurais",
        Jogador: "NPC",
        Assinatura: "Um único corte de espada longa",
        Conceito: "Líder de uma gangue de samurais",
        Cronica: "Double Dragon Advance",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Weapon Defense, Displacement, Foot Sweep, Jump",
        Combos: "Displacement para Power Uppercut",
        Gloria: 3,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Kikucho());
