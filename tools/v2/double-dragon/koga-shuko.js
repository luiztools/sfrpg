function KogaShuko() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Aliados", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Recursos", 6);
    antecedentes[5] = newCaracteristica("Staff", 4);
    antecedentes[6] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Koga Shuko",
        Estilo: "Jeet Kune Dô",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Brilho nos olhos",
        Conceito: "Mestre do Crime",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 6,
        Labia: 6,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 6,
        Seguranca: 5,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 3,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 6,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 7,
        Apresamento: 4,
        Esportes: 5,
        Foco: 7,
        ManobrasEspeciais: "Buffalo Punch, Head Butt, Power Uppercut, Triple Strike, Dim Mak, Double Hit Punch, Spinning Back Fist, Double Hit Kick, Foot Sweep, Slide Kick, Wounded Knee, Maka Wara, San He, Energy Reflection, Missile Reflection, Punch Defense, Kick Defense, Deflecting Punch, Iron Claw, Throw, Jump, Kippup, Chi Kun Healing, Fireball, Improved Fireball, Flying Fireball, Inferno Strike, Cobra Charm, Ghost Form, Mind Reading, Telepathy, Yoga Teleport",
        Combos: "Improved Fireball para Inferno Strike para Inferno Strike, Improved Fireball para Improved Fireball para Improved Fireball, Mind Reading para Punch Defense para Improved Fireball (Dizzy), Mind Reading para Kick Defense para Improved Fireball (Dizzy), Yoga Teleport para Improved Fireball para Iron Claw (Dizzy), Bloqueio para Iron Claw para Cobra Charm (Dizzy), Mind Reading para San He para Iron Claw (Dizzy)",
        Gloria: 10,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

const npc = calcPC(KogaShuko());
