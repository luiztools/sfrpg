function Warden() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Espada Larga";
    armas[1] = "Armadura Completa de Placas";

    return {
        Nome: "Warden",
        Estilo: "Medieval Europeu",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Ergue espada e flâmula!",
        Conceito: "Soldado/Cavaleiro",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 5,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 6,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Power Uppercut, Haymaker, Widowmaker, Buffalo Punch, Ax Kick, Double Hit Punch, Jumping Shoulder Butt, Head Butt, Brain Cracker",
        Combos: "Aparar para Widowmaker para Espada Fierce, Jumping Shoulder Butt para Power Uppercut, Bloqueio para Double Hit Punch para Foot Sweep (Dizzy), Espada Jab para Espada Jab para Buffalo Punch (Dizzy), Bloqueio para Brain Cracker",
        Gloria: 6,
        Honra: 8,
        Chi: 2,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = Warden();
npc = calcPC(npc);
