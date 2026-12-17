function ClubberLang() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Staff", 3);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    antecedentes[4] = newCaracteristica("Arena", 2);
    antecedentes[5] = newCaracteristica("Fama", 3);
    antecedentes[6] = newCaracteristica("Empresário", 3);

    const lutador = {
        Nome: "Clubber Lang",
        Estilo: "Boxe",
        Escola: "Academia profissional em Chicago",
        Jogador: "NPC",
        Assinatura: "Grita insultos ao oponente caído e ao corner dele",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Rocky III",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Lideranca: 1,
        Conducao: 1,
        Seguranca: 3,
        Sobrevivencia: 2,
        Furtividade: 4,
        Investigacao: 3,
        Medicina: 1,
        Arena: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Power Uppercut, Haymaker, Punch Defense, Turn Punch, Head Butt, Head Butt Hold, Elbow Smash",
        Combos: "Bloqueio para Haymaker para Turn Punch; Jab para Strong para Haymaker; Punch Defense para Fierce; Strong para Fierce; Head Butt para Elbow Smash; Bloqueio para Head Butt Hold",
        Gloria: 6,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 5
    };
    return lutador;
}

let npc = ClubberLang();
npc = calcPC(npc);
