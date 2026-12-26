function LilyKane() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);

    const armas = [];
    armas[0] = "Bastão";

    const personagem = {
        Nome: "Lily Kane",
        Estilo: "Bojutsu",
        Escola: "Billy Kane",
        Jogador: "NPC",
        Assinatura: "Gira o Bastão",
        Conceito: "Irmã caçula",
        Cronica: "Fatal Fury",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Power Uppercut, Handstand Kick",
        Combos: "Bastão Strong para Bastão Fierce; Handstand Kick para Jump",
        Gloria: 1,
        Honra: 2,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 1
    };
    return personagem;
}

let npc = LilyKane();

npc = calcPC(npc);
