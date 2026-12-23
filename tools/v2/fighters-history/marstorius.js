function Marstorius() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 2);
    talentos[1] = newCaracteristica("Política", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 1);
    conhecimentos[1] = newCaracteristica("Finanças", 1);

    return {
        Nome: "Marstorius",
        Estilo: "Sanbo",
        Jogador: "NPC",
        Assinatura: "Flexiona os bíceps para a plateia",
        Conceito: "Lutador veterano",
        Cronica: "Fighter's History",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 1,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Air Smash, Ax Kick, Back Breaker, Dashing Punch, Foot Sweep, Jump, Kippup, Power Uppercut, Siberian Bear Crusher, Siberian Suplex, Suplex, Throw",
        Combos: "Dashing Punch para Siberian Suplex (Dizzy)",
        Gloria: 9,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 8
    };
}

const npc = calcPC(Marstorius());
