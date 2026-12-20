//versão do filme Operação Dragão (Enter the Dragon, 1973): o veterano convidado para o torneio de Han
function WilliamsOperacaoDragao() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Williams",
        Estilo: "Karatê Shotokan",
        Jogador: "NPC",
        Cronica: "Operação Dragão",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Foot Sweep, Double Hit Kick, Double Dread Kick, Kick Defense, Punch Defense, Kippup",
        Combos: "Jab para Foot Sweep, Short para Double Hit Kick, Strong para Double Dread Kick",
        Gloria: 3,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(WilliamsOperacaoDragao());
