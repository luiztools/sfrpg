function Zamza() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);

    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Zamza",
        Estilo: "Maculelê",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Ruge e mostra as garras",
        Conceito: "Assassino procurado",
        Cronica: "Streets of Rage 2",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Attack, Backflip, Wall Spring, Jump",
        Combos: "Jump para Garra Fierce, Tumbling Attack para Garra Strong",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 4
    };
}

function ZamzaSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);

    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Zamza",
        Estilo: "Maculelê",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Ruge e mostra as garras",
        Conceito: "Assassino procurado",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 4,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Attack, Backflip, Wall Spring, Jump",
        Combos: "Jump para Garra Fierce, Tumbling Attack para Garra Strong, Bloqueio para Tumbling Attack",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 5
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = ZamzaSoR4();
else
    npc = Zamza();
npc = calcPC(npc);
