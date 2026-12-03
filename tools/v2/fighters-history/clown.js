function Clown() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Empresário", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);
    pericias[1] = newCaracteristica("Publicidade", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 2);

    return {
        Nome: "Clown",
        Estilo: "Capoeira",
        Escola: "Karnov",
        Jogador: "NPC",
        Assinatura: "Acrobacia feliz",
        Conceito: "Palhaço do mal",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Flying Punch, Foot Sweep, Ground Fighting, Jump, Kippup, Power Uppercut, Rolling Attack, Sonic Boom, Throw, Vertical Rolling Attack",
        Combos: "Forward para Rolling Attack (Dizzy)",
        Gloria: 9,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Clown());
