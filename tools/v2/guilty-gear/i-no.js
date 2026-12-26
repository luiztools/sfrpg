function INoGGXX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Paranormal", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Música", 5);

    return {
        Nome: "I-No",
        Estilo: "Soul Power",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A guitarra Marlene",
        Conceito: "Guitarrista viajante do tempo",
        Cronica: "Guilty Gear -Strive-",
        Forca: 3,
        Destreza: 7,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 7,
        Aparencia: 6,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 8,
        ManobrasEspeciais: "Jump, Slide Kick, Power Uppercut, Dive Kick, Flash Kick, Sonic Scythe, Fireball, Improved Fireball, Repeating Fireball, Thunderclap, Yoga Teleport, Musical Accompaniment, Power Up, Condensed Energy",
        Combos: "Short para Slide Kick, Fireball para Thunderclap (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10,
    };
}

function INoGGXXGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Paranormal", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Música", 5);

    return {
        Nome: "I-No",
        Estilo: "Soul Power",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A guitarra Marlene",
        Conceito: "Guitarrista viajante do tempo",
        Cronica: "Guilty Gear XX",
        Forca: 3,
        Destreza: 7,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 7,
        Aparencia: 6,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Jump, Slide Kick, Power Uppercut, Dive Kick, Flash Kick, Sonic Scythe, Fireball, Improved Fireball, Repeating Fireball, Thunderclap, Yoga Teleport, Musical Accompaniment, Power Up, Condensed Energy",
        Combos: "Short para Slide Kick, Fireball para Thunderclap (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = INoGGXXGG1();
else npc = INoGGXX();
npc = calcPC(npc);
