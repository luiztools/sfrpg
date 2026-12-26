function Baker() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 2);

    const armas = [];
    armas[0] = "Cimitarra";

    return {
        Nome: "Baker",
        Estilo: "Kung Fu (Kenjutsu)",
        Escola: "Shadow Warriors",
        Jogador: "NPC",
        Assinatura: "Gira com as duas espadas",
        Conceito: "Espadachim dos Shadow Warriors",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 2,
        Destreza: 3,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 1,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Spinning Clothesline, Dashing Blade, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

const npc = calcPC(Baker());
