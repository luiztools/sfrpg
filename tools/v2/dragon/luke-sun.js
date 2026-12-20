//versão do filme Dragão: A História de Bruce Lee (1993): o irmão mais novo de Johnny, que ataca Bruce na fábrica de gelo
function LukeSun() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Luke Sun",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Cronica: "Dragon",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Foot Sweep, Kick Defense, Punch Defense, Spinning Back Fist, Elbow Smash, Triple Strike, Double Hit Kick",
        Combos: "Spinning Back Fist para Elbow Smash, Jab para Triple Strike (Dizzy), Short para Foot Sweep",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(LukeSun());
