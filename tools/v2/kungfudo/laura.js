function LauraKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);

    const laura = {
        Nome: "Laura",
        Estilo: "Capoeira",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Salto acrobático",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 5,
        Vigor: 2,
        Carisma: 4,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Backflip Kick, Cartwheel Kick, Double Hit Kick, Handstand Kick, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };
    return laura;
}

const npc = calcPC(LauraKungFuDoFighting());