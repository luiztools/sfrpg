function Bruce() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Mascote", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 4);

    const pericias = [];
    pericias[0] = newCaracteristica("Doma de Animais", 4);

    const armas = [];
    armas[0] = "Chicote";

    return {
        Nome: "Bruce",
        Estilo: "Kickboxe",
        Escola: "Circo da cidade",
        Jogador: "NPC",
        Assinatura: "Estala o chicote no chão",
        Conceito: "Palhaço e domador",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Os Palhaços",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 3,
        Labia: 4,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Foot Sweep, Slide Kick, Kippup, Jump",
        Combos: "Chicote Strong para Slide Kick",
        Gloria: 1,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Bruce());
