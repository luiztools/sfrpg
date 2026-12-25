function Mason() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Mason",
        Estilo: "Briga",
        Escola: "Ruas da Costa Oeste",
        Jogador: "NPC",
        Assinatura: "Dispara e acerta antes de você reagir",
        Conceito: "Capanga careca dos Renegades",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Renegades",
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
        Perspicacia: 0,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 1,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Dashing Punch, Head Butt, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 8,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(Mason());
