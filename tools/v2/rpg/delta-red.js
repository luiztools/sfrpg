function Wolfman() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Pistola";

    const personagem = {
        Nome: "Keith B. Wolfman",
        Estilo: "Forças Especiais",
        Escola: "MI6",
        Jogador: "NPC",
        Assinatura: "Duas pistolas",
        Conceito: "Coronel MI6",
        Cronica: "Street Fighter 2",
        Equipe: "MI6",
        Time: "Delta Red",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        NovosTalentos: [],
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 4,
        NovasPericias: [],
        Arena: 1,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        NovosConhecimentos: [],
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 1,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Spinning Back Fist, Suplex, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 2
    };
    return personagem;
}

function Lita() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 2);
    tecnicas[1] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Espada Larga";
    armas[1] = "Faca Arremessada";

    const personagem = {
        Nome: "Lita C. Luwanda",
        Estilo: "Forças Especiais (Kenjutsu)",
        Escola: "MI6",
        Jogador: "NPC",
        Assinatura: "Espada longa",
        Conceito: "Tenente MI6",
        Cronica: "Street Fighter 2",
        Equipe: "MI6",
        Time: "Delta Red",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 0,
        Perspicacia: 1,
        Manha: 2,
        Labia: 2,
        NovosTalentos: [],
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 3,
        NovasPericias: [],
        Arena: 0,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 0,
        Estilos: 0,
        NovosConhecimentos: [],
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Spinning Back Fist, Suplex, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 2
    };
    return personagem;
}

function McCoy() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);
    antecedentes[4] = newCaracteristica("Cibernético", 3);

    const personagem = {
        Nome: "Matthew R. McCoy",
        Estilo: "Forças Especiais",
        Escola: "MI6",
        Jogador: "NPC",
        Assinatura: "Implantes cibernéticos",
        Conceito: "Major MI6",
        Cronica: "Street Fighter 2",
        Equipe: "MI6",
        Time: "Delta Red",
        Forca: 5,
        Destreza: 2,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        NovosTalentos: [],
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 3,
        NovasPericias: [],
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        NovosConhecimentos: [],
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 1,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: [],
        ManobrasEspeciais: "Suplex, Throw, Buffalo Punch, Head Butt, Brain Cracker",
        Combos: "",
        Gloria: 3,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 2
    };
    return personagem;
}

function Ginzu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);
    antecedentes[4] = newCaracteristica("Paranormal", 1);
    antecedentes[5] = newCaracteristica("Mascote", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 2);

    const armas = [];
    armas[0] = "Pistola";

    const personagem = {
        Nome: "George Ginzu",
        Estilo: "Forças Especiais",
        Escola: "Delta Red",
        Jogador: "NPC",
        Assinatura: "Mascote estranho",
        Conceito: "Hacker paranormal",
        Cronica: "Street Fighter 2",
        Equipe: "MI6",
        Time: "Delta Red",
        Forca: 2,
        Destreza: 2,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        NovosTalentos: [],
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 5,
        Furtividade: 2,
        Sobrevivencia: 2,
        NovasPericias: [],
        Arena: 0,
        Computador: 5,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 1,
        Estilos: 0,
        NovosConhecimentos: [],
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 1,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump",
        Combos: "",
        Gloria: 1,
        Honra: 1,
        Chi: 4,
        ForcaVontade: 2,
        Saude: 8,
        Divisao: "Duelistas",
        Posto: 1
    };
    return personagem;
}

function Hanna() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);
    antecedentes[4] = newCaracteristica("Paranormal", 1);
    antecedentes[5] = newCaracteristica("Mascote", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 2);

    const armas = [];
    armas[0] = "Pistola";

    const personagem = {
        Nome: "Hanna Ackerson",
        Estilo: "Forças Especiais",
        Escola: "Delta Red",
        Jogador: "NPC",
        Assinatura: "Mascotes",
        Conceito: "Equipe de Apoio",
        Cronica: "Street Fighter 4",
        Equipe: "MI6",
        Time: "Delta Red",
        Forca: 2,
        Destreza: 2,
        Vigor: 2,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 1,
        Labia: 2,
        NovosTalentos: [],
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 1,
        Sobrevivencia: 1,
        NovasPericias: [],
        Arena: 0,
        Computador: 4,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        NovosConhecimentos: [],
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump",
        Combos: "",
        Gloria: 0,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 2,
        Saude: 5,
        Divisao: "Duelistas",
        Posto: 1
    };
    return personagem;
}

let npc;
if (getParameterByName('age') === 'lita')
    npc = Lita();
else if (getParameterByName('age') === 'mccoy')
    npc = McCoy();
else if (getParameterByName('age') === 'george-ginzu')
    npc = Ginzu();
else if (getParameterByName('age') === 'hanna-ackerson')
    npc = Hanna();
else
    npc = Wolfman();

npc = calcPC(npc);
