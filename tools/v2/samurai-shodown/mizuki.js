function Mizuki() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Fúria Assassina (SS)", 5);
    antecedentes[4] = newCaracteristica("Mascote", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Leque", 5);
    const armas = [];
    armas[0] = "Leque";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 3);

    return {
        Nome: "Mizuki",
        Estilo: "Soul Power",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Risada Diabólica",
        Conceito: "Demônio e Sacerdotisa de Ambrosia",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 6,
        Manha: 3,
        Labia: 6,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 4,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 6,
        Estilos: 6,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 7,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Hundred Hand Slap, Double Hit Kick, Foot Sweep, Slide Kick, Throw, Hair Throw, Brain Cracker, Jump, Kippup, Pile Driver, Improved Fireball, Fireball, Yoga Teleport, Telepathy, Cobra Charm, Chi Kun Healing, Ghost Form, Inferno Strike, Mind Reading, Levitation, Confuse",
        Combos: "Jab para Hundred Hand Slap para Leque Fierce (Dizzy), Yoga Teleport para Hundred Hand Slap para Inferno Strike (Dizzy), Improved Fireball para Ghost Form para Improved Fireball para Inferno Strike, Yoga Teleport para Pile Driver, Cobra Charm para Inferno Strike para Improved Fireball (Dizzy)",
        Gloria: 8,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function Maju() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 5);

    return {
        Nome: "Maju",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Rosnado demoníaco",
        Conceito: "Encarnação demoníaca de Ambrosia",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 5,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 1,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Bite, Head Butt, Throw, Head Butt Hold, Head Bite, Jump, Kippup, Improved Fireball, Yoga Teleport, Telepathy, Cobra Charm, Ghost Form, Hyper Tackle, Confuse",
        Combos: "Improved Fireball para Movimento para Head Butt (Dizzy), Improved Fireball para Movimento para Head Bite (Dizzy), Movimento para Head Butt para Hyper Tackle (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'maju') npc = Maju();
else npc = Mizuki();
npc = calcPC(npc);
