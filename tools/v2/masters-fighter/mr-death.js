function MrDeath() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Mr. Death",
        Estilo: "Karatê Shotokan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Whoa tatatatatá",
        Conceito: "Artista marcial",
        Cronica: "The Master's Fighter",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 4,
        Interrogacao: 3,
        Intimidacao: 5,
        Manha: 2,
        Labia: 0,
        Prontidao: 3,
        Perspicacia: 5,
        Conducao: 0,
        Furtividade: 4,
        Lideranca: 0,
        LutaCega: 5,
        Seguranca: 4,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 0,
        Estilos: 5,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 3,
        Bloqueio: 3,
        Chute: 5,
        Esportes: 5,
        Foco: 5,
        Soco: 5,
        ManobrasEspeciais: "Dive Kick, Fireball, Foot Sweep, Ice Blast, Improved Fireball, Jump, Kick Defense, Kippup, Multiple Stomp, Power Uppercut, Repeating Fireball, Throw",
        Combos: "Ice Blast para Repeating Fireball (Dizzy), Ice Blast para Multiple Stomp (Dizzy), Forward para Forward (Dizzy)",
        Gloria: 10,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

let npc = MrDeath();
npc = calcPC(npc);
