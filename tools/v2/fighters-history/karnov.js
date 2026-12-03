function Karnov() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Arena", 5);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Empresário", 2);
    antecedentes[5] = newCaracteristica("Fama", 3);
    antecedentes[6] = newCaracteristica("Recursos", 5);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 2);
    talentos[1] = newCaracteristica("Instrução", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 3);

    return {
        Nome: "Karnov",
        Estilo: "Kabaddi",
        Jogador: "NPC",
        Assinatura: "V em chamas",
        Conceito: "Ricaço excêntrico",
        Cronica: "Fighter's History",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 2,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Buffalo Punch, Fireball, Flight, Flying Kick, Flying Thrust Kick, Foot Sweep, Head Butt, Jump, Kippup, Light Feet, Power Uppercut, Slide Kick, Throw, Yoga Flame",
        Combos: "Jumping Strong para Flying Kick (Dizzy), Flight para Yoga Flame (Dizzy)",
        Gloria: 10,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Karnov());
