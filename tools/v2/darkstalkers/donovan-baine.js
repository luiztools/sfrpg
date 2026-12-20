function Dee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fúria Assassina (DS)", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Aliados", 3);
    antecedentes.push(newCaracteristica("Artefato (Dhylec)", 6));
    antecedentes.push(newCaracteristica("Artefato (Dama de Ferro)", 5));
    antecedentes.push(newCaracteristica("Criatura Sobrenatural", 1));

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    
    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Dee",
        Estilo: "Kabaddi (Kenjutsu)",
        Escola: "Templo no Tibete",
        Jogador: "NPC",
        Assinatura: "Dhylec flutuando",
        Conceito: "Caçador amaldiçoado",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Telepathy, Mind Reading, Regeneration, Chi Kun Healing, Dragon Punch, Slide Kick, Foot Sweep, Power Uppercut, San He, Dive Kick, Chi Push, Telekinesis",
        Artefatos: { "Dhylec": "Ice Blast, Shock Treatment", "Dama de Ferro": "Absorb Soul" },
        Combos: "Bloqueio para Espada Strong para Dragon Punch; Espada Jumping Jab para Ice Blast para Espada Berserk; Foot Sweep para San He para Shock Treatment (Dizzy); Espada Jumping Jab para Slide Kick para Espada Berserk",
        Gloria: 5,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function Donovan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fúria Assassina (DS)", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Aliados", 3);
    antecedentes.push(newCaracteristica("Artefato (Dhylec)", 6));
    antecedentes.push(newCaracteristica("Artefato (Dama de Ferro)", 5));
    antecedentes.push(newCaracteristica("Criatura Sobrenatural", 1));

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    
    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Donovan Baine",
        Estilo: "Kabaddi (Kenjutsu)",
        Escola: "Templo no Tibete",
        Jogador: "NPC",
        Assinatura: "Dhylec flutuando",
        Conceito: "Caçador amaldiçoado",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Telepathy, Mind Reading, Regeneration, Chi Kun Healing, Dragon Punch, Slide Kick, Foot Sweep, Power Uppercut, San He, Dive Kick, Chi Push, Telekinesis",
        Artefatos: { "Dhylec": "Ice Blast, Shock Treatment", "Dama de Ferro": "Absorb Soul" },
        Combos: "Bloqueio para Espada Strong para Dragon Punch; Espada Jumping Jab para Ice Blast para Espada Berserk; Foot Sweep para San He para Shock Treatment (Dizzy); Espada Jumping Jab para Slide Kick para Espada Berserk",
        Gloria: 5,
        Honra: 8,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if(getParameterByName('age') === 'dee') npc = Dee();
else npc = Donovan();

npc = calcPC(npc);