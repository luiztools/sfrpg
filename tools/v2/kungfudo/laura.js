function LauraKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Recursos", 3);

    const laura = {
        Nome: "Laura",
        Estilo: "Capoeira",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Salto acrobático",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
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
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Double Hit Kick, Backflip Kick, Cartwheel Kick, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };
    return laura;
}

const npc = calcPC(LauraKungFuDoFighting());