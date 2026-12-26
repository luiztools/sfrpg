function Giuliano() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);

    const armas = [];
    armas[0] = "Glaive";
    armas[1] = "Escudo";

    return {
        Nome: "Giuliano",
        Estilo: "Medieval Europeu",
        Escola: "Gladiador romano",
        Jogador: "NPC",
        Assinatura: "Cavalga e esmaga",
        Conceito: "Gladiador chefe da Itália",
        Cronica: "Double Dragon III (1990)",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Hurricane Kick, Foot Sweep, Head Butt, Jump",
        Combos: "Escudo Strike para Hurricane Kick, Escudo Strike para Foot Sweep",
        Gloria: 3,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function SaucerBlade() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    return {
        Nome: "Saucer Blade",
        Estilo: "Briga",
        Escola: "Guardião das Pedras",
        Jogador: "NPC",
        Assinatura: "Disco giratório indestrutível",
        Conceito: "Disco de lâminas encantado",
        Cronica: "Double Dragon III (1990)",
        Forca: 4,
        Destreza: 3,
        Vigor: 3,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 1,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Rolling Attack, Jump",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Livre",
        Posto: 1
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'saucer-blade')
    npc = SaucerBlade();
else
    npc = Giuliano();

npc = calcPC(npc);
