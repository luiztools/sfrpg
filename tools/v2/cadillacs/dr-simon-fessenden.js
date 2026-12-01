function DrSimonFessenden() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Híbrido Animal", 8);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Dr. Simon Fessenden",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ruge para o alto",
        Conceito: "Cientista louco",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 2,
        Inteligencia: 5,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 0,
        Labia: 3,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 4,
        Investigacao: 3,
        Medicina: 5,
        Misterios: 3,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Claw, Bite, Upper Tail Strike, Bear Hug, Venom, Regeneration, Eye Rake, Ripping Bite, Tearing Bite",
        Combos: "Bloqueio para Tearing Bite (Dizzy), Bloqueio para Bear Hug para Ripping Bite (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(DrSimonFessenden());
