function SenhorHan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 3);
    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Senhor Han",
        Estilo: "Ninjitsu Espanhol",
        Jogador: "NPC",
        Cronica: "Dragon",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Wall Spring, Slide Kick, Double Hit Kick, Acid Breath",
        Combos: "Slide Kick para Garra Jab para Garra Fierce (Dizzy)",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 5
    };
}

const npc = calcPC(SenhorHan());
