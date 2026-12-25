function Soeno() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Soeno",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô do Grupo Okada",
        Jogador: "NPC",
        Assinatura: "Sequência de socos",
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
        Soco: 4,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Double Hit Punch, Double Hit Kick, Jump",
        Combos: "Double Hit Punch para Double Hit Kick",
        Gloria: 2,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 9,
        Divisao: "Tradicional",
        Posto: 2
    };
}

const npc = calcPC(Soeno());
