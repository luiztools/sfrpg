function Estel() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Aliados", 1);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Granada";
    armas[1] = "Flashbang";

    return {
        Nome: "Estel Aguirre",
        Estilo: "Forças Especiais",
        Escola: "Academia de polícia e as Operações Especiais",
        Jogador: "NPC",
        Assinatura: "Ajusta o boné e aponta para o alvo",
        Conceito: "Chefe da equipe de Operações Especiais da polícia",
        Cronica: "Streets of Rage 4",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Elbow Smash, Backflip Kick, Flying Knee Thrust, Spinning Back Fist, Head Butt, Choke Throw, Back Roll Throw, Sleeper, Grappling Defense, Throw, Jump",
        Combos: "Jab para Elbow Smash para Backflip Kick, Spinning Back Fist para Back Roll Throw",
        Gloria: 3,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
const age = getParameterByName('age');
npc = Estel();

npc = calcPC(npc);
