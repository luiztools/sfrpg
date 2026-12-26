function LordKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Staff", 1);

    const lord = {
        Nome: "Lord",
        Estilo: "Ler Drit",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Levita com mãos eletrificadas",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 0,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 2,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 2,
        Foco: 3,
        ManobrasEspeciais: "Jump, Haymaker, Fireball",
        Combos: "Fireball para Fireball",
        Gloria: 3,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 3,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return lord;
}

const npc = calcPC(LordKungFuDoFighting());