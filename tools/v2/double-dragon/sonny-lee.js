function SonnyLee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Sonny Lee",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Camiseta amarela",
        Conceito: "Primo distante dos irmãos Lee",
        Cronica: "Double Dragon III (1990)",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Hurricane Kick, Flying Kick, Flying Knee Thrust, Head Butt, Suplex, Elbow Smash, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Head Butt para Suplex, Elbow Smash para Foot Sweep",
        Gloria: 3,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(SonnyLee());
