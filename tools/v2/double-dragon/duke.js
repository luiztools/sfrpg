function Duke() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Staff", 3);

    return {
        Nome: "Duke",
        Estilo: "Kung Fu",
        Escola: "Assassinos das Sombras",
        Jogador: "NPC",
        Assinatura: "Olha para o adversário caído",
        Conceito: "Guarda-Costas",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 1,
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Heart Punch, Reverse Frontal Kick, Forward Flip Knee, Scissor Kick, Ansatsuken, Double Hit Punch, Power Uppercut, Head Butt, Buffalo Punch, Rekka Ken, Dim Mak, Triple Strike, Double Hit Kick, Double Hit Knee, Foot Sweep, Spinning Foot Sweep, Maka Wara, Throw, Air Throw, Suplex, Grappling Defense, Punch Defense, Kick Defense, Deflecting Punch, Drunken Monkey Roll, Jump, Kippup, Chi Kun Healing, Regeneration, Zen No Mind",
        Combos: "Deflecting Punch para Deflecting Punch para Deflecting Punch, Deflecting Punch para Triple Strike para Dim Mak (Dizzy), Rekka Ken para Dim Mak para Rekka Ken (Dizzy), Deflecting Punch para Suplex, Heart Punch para Scissor Kick, Double Hit Kick para Foot Sweep, Reverse Frontal Kick para Foot Sweep",
        Gloria: 9,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

function DukeSDD() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Staff", 3);

    return {
        Nome: "Duke",
        Estilo: "Kung Fu",
        Escola: "Duke Dojo",
        Jogador: "NPC",
        Assinatura: "Chute duplo giratório",
        Conceito: "Líder secreto dos Shadow Warriors",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Heart Punch, Double Hit Kick, Reverse Frontal Kick, Forward Flip Knee, Scissor Kick, Foot Sweep, Jump",
        Combos: "Heart Punch para Scissor Kick, Double Hit Kick para Foot Sweep, Reverse Frontal Kick para Foot Sweep",
        Gloria: 6,
        Honra: 0,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'sdd')
    npc = DukeSDD();
else
    npc = Duke();

npc = calcPC(npc);
