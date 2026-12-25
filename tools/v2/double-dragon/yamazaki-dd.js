function Yamazaki() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Yamazaki",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô do Grupo Okada",
        Jogador: "NPC",
        Assinatura: "Chop saltando",
        Conceito: "Carateca a serviço do Grupo Okada",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Okada",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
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
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Knife Hand Strike, Flying Kick, Jump",
        Combos: "Jump para Knife Hand Strike",
        Gloria: 2,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 9,
        Divisao: "Tradicional",
        Posto: 2
    };
}

const npc = calcPC(Yamazaki());
