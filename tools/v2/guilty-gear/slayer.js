function SlayerGGXX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 3);

    return {
        Nome: "Slayer",
        Estilo: "Boxe",
        Escola: "Autodidata",
        Equipe: "Assassins Guild",
        Time: "Assassins Guild",
        Jogador: "NPC",
        Assinatura: "Cachimbo e haicais",
        Conceito: "Vampiro cavalheiro",
        Cronica: "Guilty Gear -Strive-",
        Forca: 8,
        Destreza: 6,
        Vigor: 7,
        Carisma: 6,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 7,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Empty Step, Dashing Punch, Dashing Uppercut, Buffalo Punch, Haymaker, Spinning Back Fist, Power Uppercut, Dragon Punch, Double Hit Kick, Dive Kick, Jumping Shoulder Butt, Head Bite, Bite, Wing Slash, Claw, Power Up",
        Combos: "Dashing Punch para Dashing Uppercut (Dizzy), Jab para Buffalo Punch",
        Gloria: 6,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10,
    };
}

function SlayerGGXXGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 3);

    return {
        Nome: "Slayer",
        Estilo: "Boxe",
        Escola: "Autodidata",
        Equipe: "Assassins Guild",
        Time: "Assassins Guild",
        Jogador: "NPC",
        Assinatura: "Cachimbo e haicais",
        Conceito: "Vampiro cavalheiro",
        Cronica: "Guilty Gear XX",
        Forca: 8,
        Destreza: 6,
        Vigor: 7,
        Carisma: 6,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Empty Step, Dashing Punch, Dashing Uppercut, Buffalo Punch, Haymaker, Spinning Back Fist, Power Uppercut, Dragon Punch, Double Hit Kick, Dive Kick, Jumping Shoulder Butt, Head Bite, Bite, Wing Slash, Claw, Power Up",
        Combos: "Dashing Punch para Dashing Uppercut (Dizzy), Jab para Buffalo Punch",
        Gloria: 6,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = SlayerGGXXGG1();
else npc = SlayerGGXX();
npc = calcPC(npc);
