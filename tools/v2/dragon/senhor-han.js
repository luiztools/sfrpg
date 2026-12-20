//versão do filme Operação Dragão (Enter the Dragon, 1973): o monge Shaolin renegado, senhor da ilha do torneio
function SenhorHan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Cibernético", 1);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Recursos", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 4);
    tecnicas[1] = newCaracteristica("Lança", 2);
    const armas = [];
    armas[0] = "Garra";
    armas[1] = "Lança";

    return {
        Nome: "Senhor Han",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Cronica: "Operação Dragão",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Foot Sweep, Slide Kick, Double Hit Kick, Deflecting Punch, Kick Defense, Punch Defense",
        Combos: "Garra Jab para Garra Fierce, Slide Kick para Garra Strong (Dizzy), Deflecting Punch para Garra Fierce",
        Gloria: 6,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(SenhorHan());
