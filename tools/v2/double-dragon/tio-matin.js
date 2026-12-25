function TioMatin() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Apoio", 1);

    const armas = [];
    armas[0] = "Escudo Pesado";

    return {
        Nome: "Tio Matin",
        Estilo: "Forças Especiais",
        Escola: "Exército",
        Jogador: "NPC",
        Assinatura: "Toma uma xícara de chá depois da luta",
        Conceito: "Veterano pacífico",
        Cronica: "Double Dragon Gaiden (2023)",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        Armas: armas,
        ManobrasEspeciais: "Back Breaker, Power Bomb, Throw, Air Throw, Jumping Shoulder Butt, Jump",
        Combos: "Jumping Shoulder Butt para Power Bomb",
        Gloria: 3,
        Honra: 7,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(TioMatin());
