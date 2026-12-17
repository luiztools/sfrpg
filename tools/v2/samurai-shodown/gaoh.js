function Gaoh() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 7);
    const armas = [];
    armas[0] = "Jumonji Yari";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Gaoh",
        Estilo: "Sojutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ergue o punho e emana todo seu chi poderoso.",
        Conceito: "Daimyo de Hinowa e usurpador do título de Shogun",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 0,
        Labia: 4,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Head Butt, Head Butt Hold, Zen No Mind, Power Uppercut, Dashing Blade, Ground Fireball, Accuracy, Hundred Hand Slap, Power Up, Buffalo Punch",
        Combos: "Ground Fireball para Dashing Blade (Dizzy), Dashing Blade para Foot Sweep para Buffalo Punch (Dizzy), Head Butt para Head Butt Hold, Lança Jumping Jab para Movimento para Hundred Hand Slap para Lança Fierce (Dizzy), Bloqueio para Lança Fierce, Bloqueio para Movimento para Hundred Hand Slap (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function GaohSombrio() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Elemental (Fogo)", 1);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Fúria Assassina (SS)", 5);
    antecedentes[6] = newCaracteristica("Recursos", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 7);
    const armas = [];
    armas[0] = "Jumonji Yari";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Demon Gaoh",
        Estilo: "Sojutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ergue o punho e emana todo seu chi poderoso (A sombra de um samurai de armadura em chamas aparece atrás dele).",
        Conceito: "Daimyo de Hinowa e usurpador do título de Shogun",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 5,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 7,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 4,
        Manha: 0,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 5,
        Foco: 7,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Head Butt, Head Butt Hold, Zen No Mind, Power Uppercut, Dashing Blade, Ground Fireball, Accuracy, Flaming Fist, Fire Strike, Hundred Hand Slap, Elemental Rage, Yoga Flame, Elemental Skin, Buffalo Punch",
        Combos: "Ground Fireball para Dashing Blade (Dizzy), Fire Strike para Foot Sweep para Buffalo Punch (Dizzy), Head Butt para Elemental Rage, Lança Jumping Jab para Movimento para Hundred Hand Slap para Lança Fierce (Dizzy), Bloqueio para Lança Fierce para Yoga Flame, Bloqueio para Movimento para Hundred Hand Slap (Dizzy)",
        Gloria: 8,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
if (getParameterByName('age') === 'sombrio') npc = GaohSombrio();
else npc = Gaoh();
npc = calcPC(npc);
