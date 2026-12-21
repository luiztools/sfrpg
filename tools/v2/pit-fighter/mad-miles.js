function MadMiles() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 1);

    return {
        Nome: "Mad Miles",
        Estilo: "Forças Especiais",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Bate continência antes de atacar",
        Conceito: "Ex-militar",
        Cronica: "Pit-Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 0,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Spinning Back Fist, Foot Sweep, Neck Choke, Suplex, Throw, Jump, Flying Knee Thrust",
        Combos: "",
        Gloria: 1,
        Honra: 2,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(MadMiles());
