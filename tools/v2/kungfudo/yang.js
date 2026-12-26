function YangKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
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
        Percepcao: 1,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 1,
        Foco: 5,
        ManobrasEspeciais: "Jump, Fireball, Repeating Fireball",
        Combos: "Bloqueio para Repeating Fireball",
        Gloria: 2,
        Honra: 1,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return yang;
}

const npc = calcPC(YangKungFuDoFighting());