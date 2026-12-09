function GohHinogami() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Apoio", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Goh Hinogami",
        Estilo: "Jiu Jitsu",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Equipe: "J6",
        Time: "J6",
        Assinatura: "Abre os braços e chama o adversário para lutar",
        Conceito: "Assassino / treinador de assassinos",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 2,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Back Roll Throw, Foot Sweep, Grappling Defense, Breakfall, Kippup, Suplex, Head Butt, Pin, Face Slam, Dislocate Limb, Arm Wrist Lock, Back Breaker, Esquives",
        Combos: "Jab para Strong para Face Slam (Dizzy), Short para Back Breaker para Pin, Esquives para Dislocate Limb para Suplex (Dizzy), Head Butt para Back Roll Throw para Pin, Bloqueio para Face Slam para Pin",
        Gloria: 6,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

function GohHinogamiVF4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Apoio", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Goh Hinogami",
        Estilo: "Jiu Jitsu",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Equipe: "J6",
        Time: "J6",
        Assinatura: "Abre os braços e chama o adversário para lutar",
        Conceito: "Assassino / treinador de assassinos",
        Cronica: "Virtua Fighter 4E",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 2,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Back Roll Throw, Foot Sweep, Grappling Defense, Breakfall, Kippup, Suplex, Head Butt, Pin, Face Slam, Dislocate Limb, Arm Wrist Lock, Back Breaker, Esquives",
        Combos: "Jab para Strong para Face Slam (Dizzy), Short para Back Breaker para Pin, Esquives para Dislocate Limb para Suplex (Dizzy), Head Butt para Back Roll Throw para Pin",
        Gloria: 5,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'vf4') npc = GohHinogamiVF4();
else npc = GohHinogami();
npc = calcPC(npc);
