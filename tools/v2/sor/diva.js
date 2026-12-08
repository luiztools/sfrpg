function Diva() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 3);

    const armas = [];
    armas[0] = "Chicote Elétrico";

    return {
        Nome: "Diva",
        Estilo: "Kickboxe",
        Escola: "Ruas de Wood Oak",
        Jogador: "NPC",
        Assinatura: "Ergue a serpente acima da cabeça",
        Conceito: "Encantadora de serpentes do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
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
        ManobrasEspeciais: "Shock Treatment, Double Hit Kick, Double Dread Kick, Backflip Kick, Jump",
        Combos: "Double Dread Kick para Chicote Elétrico Fierce, Short para Shock Treatment",
        Gloria: 2,
        Honra: 1,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 4
    };
}

let npc;
const age = getParameterByName('age');
npc = Diva();

npc = calcPC(npc);
