function ElStingray() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Staff", 2);

    return {
        Nome: "El Stingray",
        Estilo: "Wrestling (Lucha Libre)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Manda beijos para as mulheres da plateia e salta para a corda mais alta",
        Conceito: "Luchador galanteador",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Deadly Brothers",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 2,
        Labia: 4,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 3,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Jump, Head Butt, Flying Head Butt, Flying Heel Stomp, Multiple Stomp, Flying Body Spear, Cannon Drill, Wall Spring, Light Feet, Backflip, Throw, Suplex, Back Breaker, Back Roll Throw, Thigh Press, Air Smash",
        Combos: "Wall Spring para Flying Body Spear",
        Gloria: 6,
        Honra: 4,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(ElStingray());
