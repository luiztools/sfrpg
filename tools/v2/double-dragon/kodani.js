function Kodani() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Kodani",
        Estilo: "Sumô",
        Escola: "Heya de sumô",
        Jogador: "NPC",
        Assinatura: "Tapas em sequência e investida de cabeça",
        Conceito: "Lutador de sumô do Grupo Okada",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Okada",
        Forca: 6,
        Destreza: 3,
        Vigor: 7,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Hundred Hand Slap, Flying Head Butt, Head Butt, Air Smash, Bear Hug, Throw, Jump",
        Combos: "Jump para Air Smash, Head Butt para Bear Hug",
        Gloria: 4,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(Kodani());
