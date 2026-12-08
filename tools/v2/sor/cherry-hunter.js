function Cherry() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Música", 4);
    pericias[1] = newCaracteristica("Mecânica", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);

    const armas = [];
    armas[0] = "Clava";

    return {
        Nome: "Cherry Hunter",
        Estilo: "Kickboxe",
        Escola: "Pai, Adam Hunter, e as ruas",
        Jogador: "NPC",
        Assinatura: "Dedilha um acorde na guitarra",
        Conceito: "Guitarrista",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 3,
        Destreza: 6,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flying Knee Thrust, Slide Kick, Haymaker, Monkey Grab Punch, Foot Sweep, Spinning Foot Sweep, Backflip Kick, Choke Throw, Flying Heel Stomp, Thunderclap, Light Feet, Throw, Jump",
        Combos: "Jab para Flying Knee Thrust para Backflip Kick, Jab para Slide Kick, Monkey Grab Punch para Monkey Grab Punch",
        Gloria: 2,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 6
    };
}

let npc;
const age = getParameterByName('age');
npc = Cherry();

npc = calcPC(npc);
