function JeanPierre() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Empresário", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 2);
    conhecimentos[1] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Jean Pierre",
        Estilo: "Savate",
        Jogador: "NPC",
        Assinatura: "Pose com rosa",
        Conceito: "Ginasta olímpico",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 5,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 6,
        Foco: 3,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Air Throw, Flash Kick, Foot Sweep, Hundred Hand Slap, Jump, Kippup, Power Uppercut, Slide Kick, Sonic Boom, Spinning Back Fist, Thigh Press, Throw",
        Combos: "Slide Kick para Flash Kick (Dizzy)",
        Gloria: 8,
        Honra: 4,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(JeanPierre());
