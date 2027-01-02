function VictorOrtega() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 5);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 3);

    return {
        Nome: "Victor Ortega",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Ergue o cinturão de campeão e deixa a multidão gritar seu nome",
        Conceito: "Campeão lendário do wrestling",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Forca: 6,
        Destreza: 3,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 2,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 6,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Jump, Buffalo Punch, Fireball, Accuracy, Psychokinetic Channeling, Throw, Suplex, Back Breaker, Pile Driver, Power Bomb, Spinning Pile Driver",
        Combos: "Jab para Buffalo Punch, Strong para Spinning Pile Driver (Dizzy)",
        Gloria: 9,
        Honra: 7,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(VictorOrtega());
