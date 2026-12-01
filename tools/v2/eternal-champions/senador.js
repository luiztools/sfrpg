function Senador() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Staff", 2);

    return {
        Nome: "Senador",
        Estilo: "Savate",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Faz sinal de vitória com os dedos",
        Conceito: "Político",
        Cronica: "Eternal Champions",
        Forca: 3,
        Destreza: 4,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 0,
        Labia: 5,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 2,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Double Hit Punch, Fireball, Repeating Fireball, Backflip Kick, Esquives, Foot Sweep, Kick Defense, Double Hit Kick, Pin",
        Combos: "Esquives para Foot Sweep (Dizzy), Kick Defense para Double Hit Kick (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 20,
        Divisao: "Livre",
        Posto: 5,
        Vitorias: 19,
        Derrotas: 5,
        Empates: 6,
        KOs: 12
    };
}

const npc = calcPC(Senador());
