function Antonio() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Bumerangue";
    armas[1] = "Bumerangue Arremessado";

    return {
        Nome: "Antonio",
        Estilo: "Kickboxe",
        Escola: "Desertos da Austrália",
        Jogador: "NPC",
        Assinatura: "Gira o bumerangue no dedo",
        Conceito: "Ladrão armado",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 2,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Knee Basher, Foot Sweep, Kippup, Jump",
        Combos: "Knee Basher para Foot Sweep",
        Gloria: 2,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Antonio());
