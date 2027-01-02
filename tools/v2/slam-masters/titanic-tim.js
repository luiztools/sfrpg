function TitanicTim() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Empresário", 2);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Titanic Tim",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Abre os braços enormes e solta um urro, olhando o oponente de cima",
        Conceito: "Último gigante do wrestling",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Deadly Brothers",
        Forca: 5,
        Destreza: 2,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Foot Sweep, Spinning Foot Sweep, Air Smash, Throw, Neck Choke, Back Breaker, Argentine Back Breaker, Iron Claw, Bear Hug, Flying Knee Thrust",
        Combos: "Short para Spinning Foot Sweep",
        Gloria: 6,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(TitanicTim());
