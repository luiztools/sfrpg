function JamKuradoberiGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Jam Kuradoberi",
        Estilo: "Kung Fu",
        Escola: "Escola de Kung Fu da China",
        Jogador: "NPC",
        Assinatura: "Culinária marcial",
        Conceito: "Chef lutadora e caçadora de recompensas",
        Cronica: "Guilty Gear -Strive-",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Double Hit Kick, Reverse Frontal Kick, Dragon Kick, Flash Kick, Lightning Leg, Deflecting Punch, Punch Defense, Kick Defense, Fireball, Jump, Power Up, Condensed Energy",
        Combos: "Short para Double Hit Kick (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Livre",
        Posto: 8,
    };
}

function JamKuradoberiGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Jam Kuradoberi",
        Estilo: "Kung Fu",
        Escola: "Escola de Kung Fu da China",
        Jogador: "NPC",
        Assinatura: "Culinária marcial",
        Conceito: "Chef lutadora e caçadora de recompensas",
        Cronica: "Guilty Gear X",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Double Hit Kick, Reverse Frontal Kick, Dragon Kick, Flash Kick, Lightning Leg, Deflecting Punch, Punch Defense, Kick Defense, Fireball, Jump, Power Up, Condensed Energy",
        Combos: "Short para Double Hit Kick (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Livre",
        Posto: 7,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = JamKuradoberiGGGG1();
else npc = JamKuradoberiGG();
npc = calcPC(npc);
