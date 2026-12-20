//versão do filme Dragão: A História de Bruce Lee (1993): dono de escola e campeão dos anciões
function JohnnySun() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Johnny Sun",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Cronica: "Dragon",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Neck Choke, Foot Sweep, Double Hit Kick, Stepping Front Kick, Flying Kick, Kick Defense, Punch Defense",
        Combos: "Jab para Stepping Front Kick, Short para Foot Sweep, Double Hit Kick para Flying Kick (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(JohnnySun());
