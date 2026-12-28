function DanielLaRussoKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Daniel LaRusso",
        Estilo: "Karatê Rindoukan",
        Escola: "Professor particular (Sr. Miyagi)",
        Jogador: "NPC",
        Assinatura: "Faixa branca com o sol nascente",
        Conceito: "Estudante",
        Cronica: "Karatê Kid (1984)",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Jump, Flamingo Stance, Esquives",
        Combos: "Bloqueio para Flamingo Roundhouse",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 11,
        Divisao: "Tradicional",
        Posto: 2
    };
}

function DanielLaRussoCobraKai() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Daniel LaRusso",
        Estilo: "Karatê Rindoukan",
        Escola: "Miyagi-Dô (LaRusso Auto Group)",
        Jogador: "NPC",
        Assinatura: "Faixa branca com o sol nascente",
        Conceito: "Empresário e sensei",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Deflecting Punch, Jump, Flamingo Stance, Esquives, Kippup, Maka Wara, Knife Hand Strike, Foot Sweep, Power Uppercut, Chi Kun Healing, Dim Mak",
        Combos: "Bloqueio para Flamingo Roundhouse, Deflecting Punch para Knife Hand Strike (Dizzy), Kick Defense para Foot Sweep",
        Gloria: 4,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 17,
        Divisao: "Tradicional",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'ck') npc = DanielLaRussoCobraKai();
else npc = DanielLaRussoKarateKid();
npc = calcPC(npc);
