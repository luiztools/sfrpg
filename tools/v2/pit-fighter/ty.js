function Ty() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Ty",
        Estilo: "Kickboxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Chute alto",
        Conceito: "Campeão de kickboxing",
        Cronica: "Pit-Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 2,
        Labia: 2,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Elbow Smash, Double Hit Kick, Flying Knee Thrust, Throw, Jump, Kippup",
        Combos: "",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(Ty());
