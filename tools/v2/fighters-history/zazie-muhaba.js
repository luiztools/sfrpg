function ZazieMuhaba() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Elemental (Fogo)", 4);
    antecedentes[2] = newCaracteristica("Empresário", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Recursos", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 3);
    talentos[1] = newCaracteristica("Procurar", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 2);

    return {
        Nome: "Zazie Muhaba",
        Estilo: "Karatê Shotokan",
        Jogador: "NPC",
        Assinatura: "Vibração",
        Conceito: "Pacifista",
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
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 1,
        Computador: 1,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 2,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Double Hit Kick, Esquives, Flaming Fist, Flaming Heel, Foot Sweep, Hundred Hand Slap, Jump, Kippup, Neck Choke, Power Up, Power Uppercut, Throw",
        Combos: "Esquives para Power Up para Power Uppercut (Dizzy), Jumping Short para Power Up para Double Hit Kick (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 9,
        ForcaVontade: 5,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(ZazieMuhaba());
