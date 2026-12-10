function Gamp() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 2);
    talentos[1] = newCaracteristica("Instrução", 1);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 2);
    conhecimentos[1] = newCaracteristica("Direito", 2);
    conhecimentos[2] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Gamp",
        Estilo: "Luta-Livre Nativo Americana",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Prece",
        Conceito: "Ativista",
        Cronica: "The Master's Fighter",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 2,
        Raciocinio: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Manha: 2,
        Labia: 2,
        Prontidao: 3,
        Perspicacia: 3,
        Conducao: 1,
        Furtividade: 2,
        Lideranca: 0,
        LutaCega: 2,
        Seguranca: 1,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Estilos: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 3,
        Bloqueio: 4,
        Chute: 3,
        Esportes: 3,
        Foco: 4,
        Soco: 3,
        ManobrasEspeciais: "Fireball, Flying Body Spear, Flying Fireball, Foot Sweep, Jump, Kippup, Lightning Bolt, Power Uppercut, Scissor Kick, Shock Treatment, Spinning Back Fist, Suplex, Throw",
        Combos: "Scissor Kick para Scissor Kick (Dizzy), Throw para Lightning Bolt",
        Gloria: 5,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = Gamp();
npc = calcPC(npc);
