function KooboEBaabo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);

    const armas = [];
    armas[0] = "Bastão Improvisado";

    return {
        Nome: "Koobo e Baabo",
        Estilo: "Kickboxe",
        Escola: "Laboratórios do Sindicato",
        Jogador: "NPC",
        Assinatura: "Pula sem parar, rindo",
        Conceito: "Ciborgue de caveira do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Telekinesis, Flying Heel Stomp, Multiple Stomp, Air Smash, Power Uppercut, Jump",
        Combos: "Flying Heel Stomp para Multiple Stomp, Bastão Improvisado Strong para Power Uppercut",
        Gloria: 1,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 4
    };
}

let npc = KooboEBaabo();
npc = calcPC(npc);
