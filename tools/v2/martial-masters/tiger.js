function Tiger() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 2);
    antecedentes[4] = newCaracteristica("Aliados", 2);
    antecedentes[5] = newCaracteristica("Fama", 1);

    return {
        Nome: "Tiger",
        Estilo: "Kung Fu (Tigre)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Crucifixo com a bíblia",
        Conceito: "Missionário cristão",
        Cronica: "Martial Masters",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Backflip Kick, Dashing Punch, Dashing Uppercut, Drunken Monkey Roll, Elbow Smash, Haymaker, Head Butt, Jump, Jumping Shoulder Butt, Power Uppercut, Rekka Ken",
        Combos: "Dashing Uppercut para Power Uppercut para Jumping Shoulder Butt (Dizzy)",
        Gloria: 8,
        Honra: 8,
        Chi: 6,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Tiger());
