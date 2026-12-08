function Beyo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Planta)", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 4);

    const armas = [];
    armas[0] = "Chicote";

    return {
        Nome: "Beyo",
        Estilo: "Kickboxe",
        Escola: "Ruas de Wood Oak",
        Jogador: "NPC",
        Assinatura: "Deixa a serpente sibilar no ombro",
        Conceito: "Encantadora de serpentes do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Venom, Acid Breath, Acid Puke, Strangle Throw, Double Hit Kick, Double Dread Kick, Jump",
        Combos: "Strangle Throw para Acid Puke, Double Dread Kick para Chicote Fierce",
        Gloria: 2,
        Honra: 1,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function Riha() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Fogo)", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 4);

    const armas = [];
    armas[0] = "Chicote";

    return {
        Nome: "Riha",
        Estilo: "Kickboxe",
        Escola: "Ruas de Wood Oak",
        Jogador: "NPC",
        Assinatura: "Sopra chamas pela boca da serpente",
        Conceito: "Encantadora de serpentes do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flaming Fist, Fire Strike, Heat Wave, Flaming Heel, Double Hit Kick, Double Dread Kick, Jump",
        Combos: "Double Dread Kick para Fire Strike, Short para Heat Wave",
        Gloria: 2,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'riha')
    npc = Riha();
else
    npc = Beyo();

npc = calcPC(npc);
