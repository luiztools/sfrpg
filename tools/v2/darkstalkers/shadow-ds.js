function ShadowDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Staff", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    return {
        Nome: "Shadow",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Uma sombra azul que salta de corpo em corpo, com uma risada distorcida",
        Conceito: "Coletor de Almas",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 1,
        Manipulacao: 4,
        Aparencia: 0,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 4,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 6,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Throw, Claw",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(ShadowDS());
