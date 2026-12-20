function CombotTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    return {
        Nome: "Combot",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Variável",
        Conceito: "Robô",
        Cronica: "Tekken 4",
        Forca: 4,
        Destreza: 4,
        Vigor: 6,
        Carisma: 0,
        Manipulacao: 0,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 4,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

let npc = CombotTk4();
npc = calcPC(npc);
