function Goro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Recursos", 1);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    return {
        Nome: "Goro",
        Estilo: "Karatê Rindoukan",
        Escola: "Dojô de Chinatown",
        Jogador: "NPC",
        Assinatura: "Muda de guarda e espera o ataque",
        Conceito: "Carateca contratado pelo Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Deflecting Punch, Dashing Punch, Knife Hand Strike, Disengage, Throw",
        Combos: "Deflecting Punch para Dashing Punch, Jab para Knife Hand Strike",
        Gloria: 2,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Livre",
        Posto: 3
    };
}

let npc;
const age = getParameterByName('age');
npc = Goro();

npc = calcPC(npc);
