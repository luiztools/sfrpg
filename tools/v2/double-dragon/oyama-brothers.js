function OyamaBrothers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 3);

    return {
        Nome: "Oyama Brothers",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô de Seishin Karate",
        Jogador: "NPC",
        Assinatura: "Ataques velozes",
        Conceito: "Irmãos mestres de Karatê",
        Cronica: "Double Dragon III (1990)",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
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
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Hurricane Kick, Flying Kick, Elbow Smash, Throw, Back Roll Throw, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Elbow Smash para Foot Sweep, Back Roll Throw para Back Roll Throw",
        Gloria: 3,
        Honra: 6,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(OyamaBrothers());
