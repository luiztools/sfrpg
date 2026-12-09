function VanessaLewis() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Apoio", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Vanessa Lewis",
        Estilo: "Vale-Tudo",
        Escola: "J6",
        Jogador: "NPC",
        Assinatura: "Presta continência",
        Conceito: "Mercenária",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Suplex, Kippup, Spinning Back Fist, Spinning Knuckle, Double Hit Kick, Buffalo Punch, Foot Sweep, Flying Tackle, Brain Cracker, Kick Defense, Double Dread Kick, Choke Throw, Knee Basher, Neck Choke, Arm Wrist Lock, Esquives",
        Combos: "Esquives para Spinning Knuckle para Double Dread Kick (Dizzy), Flying Tackle para Brain Cracker (Dizzy), Esquives para Choke Throw para Neck Choke, Kick Defense para Knee Basher, Forward para Double Dread Kick para Foot Sweep (Dizzy)",
        Gloria: 5,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

function VanessaLewisVF4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Apoio", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Vanessa Lewis",
        Estilo: "Vale-Tudo",
        Escola: "J6",
        Jogador: "NPC",
        Assinatura: "Presta continência",
        Conceito: "Mercenária",
        Cronica: "Virtua Fighter 4E",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Suplex, Kippup, Spinning Back Fist, Spinning Knuckle, Double Hit Kick, Buffalo Punch, Foot Sweep, Flying Tackle, Brain Cracker, Kick Defense, Double Dread Kick, Choke Throw, Knee Basher, Neck Choke, Arm Wrist Lock, Esquives",
        Combos: "Esquives para Spinning Knuckle para Double Dread Kick (Dizzy), Flying Tackle para Brain Cracker (Dizzy), Esquives para Choke Throw para Neck Choke, Kick Defense para Knee Basher",
        Gloria: 4,
        Honra: 4,
        Chi: 1,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'vf4') npc = VanessaLewisVF4();
else npc = VanessaLewis();
npc = calcPC(npc);
