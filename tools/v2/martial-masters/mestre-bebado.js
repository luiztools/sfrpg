function MestreBebado() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Mestre Bêbado",
        Estilo: "Kung Fu (Punho Bêbado)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Bebe vinho deitado",
        Conceito: "Mestre bêbado",
        Cronica: "Martial Masters",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 5,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Buffalo Punch, Deflecting Punch, Drunken Monkey Roll, Ducking Fierce, Haymaker, Jump, Lunging Punch, Monkey Grab Punch, Punch Defense, Regeneration, Spinning Back Fist, Wall Spring",
        Combos: "Spinning Back Fist para Haymaker para Buffalo Punch (Dizzy), Drunken Monkey Roll para Lunging Punch para Buffalo Punch (Dizzy), Wall Spring para Ducking Fierce para Lunging Punch (Dizzy)",
        Gloria: 8,
        Honra: 7,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(MestreBebado());
