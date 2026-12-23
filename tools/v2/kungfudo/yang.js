function YangKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Staff", 2);

    const yang = {
        Nome: "Yang",
        Estilo: "Kickboxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Pose de Luta",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 4,
        Percepcao: 2,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 1,
        Foco: 3,
        ManobrasEspeciais: "Jump, Fireball",
        Combos: "Bloqueio para Fireball",
        Gloria: 2,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return yang;
}

const npc = calcPC(YangKungFuDoFighting());