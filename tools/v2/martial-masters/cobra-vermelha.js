function CobraVermelha() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Arena", 2);
    antecedentes[5] = newCaracteristica("Staff", 3);

    return {
        Nome: "Cobra Vermelha",
        Estilo: "Kung Fu (Serpente)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Se olha no espelho",
        Conceito: "Dançarina",
        Cronica: "Martial Masters",
        Equipe: "Seita do Lótus Branco",
        Time: "Seita do Lótus Branco",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 5,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 0,
        Arena: 5,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Cobra Charm, Deflecting Punch, Entrancing Cobra, Eye Rake, Flying Thrust Kick, Foot Sweep, Hair Throw, Jump, Kippup, Knife Hand Strike, Monkey Grab Punch, Musical Accompaniment, Punch Defense, Rekka Ken, Throw",
        Combos: "Deflecting Punch para Knife Hand Strike para Flying Thrust Kick (Dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(CobraVermelha());
