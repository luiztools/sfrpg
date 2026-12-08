function Commissioner() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Aliados", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 3);

    return {
        Nome: "Commissioner",
        Estilo: "Forças Especiais",
        Escola: "Polícia de Wood Oak",
        Jogador: "NPC",
        Assinatura: "Estala o pescoço e ajeita o colete",
        Conceito: "Chefe de polícia corrupto",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 4,
        Labia: 2,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 5,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Dashing Punch, Haymaker, Hair Throw, Dashing Clothesline, Neck Choke, Grappling Defense, Throw",
        Combos: "Haymaker para Hair Throw, Jab para Dashing Punch",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Livre",
        Posto: 5
    };
}

let npc;
const age = getParameterByName('age');
npc = Commissioner();

npc = calcPC(npc);
