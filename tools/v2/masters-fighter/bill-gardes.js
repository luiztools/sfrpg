function BillGardes() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Arena", 1);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);
    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 2);

    return {
        Nome: "Bill Gardes",
        Estilo: "Wrestling",
        Escola: "Ruas",
        Jogador: "NPC",
        Assinatura: "Encarada",
        Conceito: "Motociclista",
        Cronica: "The Master's Fighter",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 1,
        Raciocinio: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Manha: 4,
        Labia: 0,
        Prontidao: 1,
        Perspicacia: 0,
        Conducao: 3,
        Furtividade: 0,
        Lideranca: 3,
        LutaCega: 0,
        Seguranca: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Estilos: 2,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 1,
        NovasPericias: pericias,
        Antecedentes: antecedentes,
        Apresamento: 4,
        Bloqueio: 4,
        Chute: 4,
        Esportes: 4,
        Foco: 1,
        Soco: 4,
        ManobrasEspeciais: "Argentine Back Breaker, Buffalo Punch, Head Butt, Head Butt Hold, Jump, Jumping Shoulder Butt, Pile Driver, Power Uppercut, Soccer Kick, Throw",
        Combos: "Bloqueio para Buffalo Punch (Dizzy), Throw para Jumping Shoulder Butt (Dizzy), Short para Soccer Kick",
        Gloria: 8,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = BillGardes();
npc = calcPC(npc);
