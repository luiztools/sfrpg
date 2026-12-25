function UrquidezBrothers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Urquidez Brothers",
        Estilo: "Kickboxe",
        Escola: "Circuito de full contact",
        Jogador: "NPC",
        Assinatura: "Golpe de pé com as mãos no chão",
        Conceito: "Irmãos campeões de artes marciais",
        Cronica: "Double Dragon III (1990)",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Handstand Kick, Flying Knee Thrust, Double Hit Kick, Hurricane Kick, Flying Kick, Foot Sweep, Spinning Foot Sweep, Jump",
        Combos: "Jump para Flying Knee Thrust, Double Hit Kick para Foot Sweep, Handstand Kick para Handstand Kick",
        Gloria: 4,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(UrquidezBrothers());
