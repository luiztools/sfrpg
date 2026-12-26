function TestamentGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Staff", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 6);

    const armas = [];
    armas[0] = "Foice de Guerra";

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 6);

    return {
        Nome: "Testament",
        Estilo: "Kabaddi (Sojutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Sadismo",
        Conceito: "Mente maligna por trás do torneio",
        Equipe: "Sacred Order",
        Time: "Sacred Order",
        Cronica: "Guilty Gear -Strive-",
        Forca: 5,
        Destreza: 6,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 7,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 0,
        Manha: 6,
        Labia: 6,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 6,
        Medicina: 2,
        Misterios: 6,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Shockwave, Fireball, Improved Fireball, Acid Breath, Jump, Pin, Throw, Suplex, Power Uppercut, Power Up, Condensed Energy",
        Combos: "Lança Jab para Lança Jab para Lança Jab (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function TestamentGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Staff", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 6);

    const armas = [];
    armas[0] = "Foice de Guerra";

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 6);

    return {
        Nome: "Testament",
        Estilo: "Kabaddi (Sojutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Sadismo",
        Conceito: "Mente maligna por trás do torneio",
        Equipe: "Sacred Order",
        Time: "Sacred Order",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 6,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 7,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 0,
        Manha: 6,
        Labia: 6,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 6,
        Medicina: 2,
        Misterios: 6,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Shockwave, Fireball, Improved Fireball, Acid Breath, Jump, Pin, Throw, Suplex, Power Uppercut, Power Up, Condensed Energy",
        Combos: "Lança Jab para Lança Jab para Lança Jab (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = TestamentGGGG1();
else npc = TestamentGG();
npc = calcPC(npc);
