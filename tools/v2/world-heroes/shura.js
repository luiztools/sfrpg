function Shura() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Shura",
        Estilo: "Thai Kickboxe",
        Jogador: "NPC",
        Assinatura: "Reza o Wai Khru antes da luta",
        Conceito: "Campeão de Muay Thai",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Dashing Punch, Dashing Uppercut, Double Hit Kick, Elbow Smash, Flying Twin Kick, Jump, Kippup, Knee Basher, Throw, Tiger Knee",
        Combos: "Elbow Smash para Dashing Punch para Dashing Uppercut (Dizzy), Tiger Knee para Double Hit Knee (Dizzy), Flying Twin Kick para Knee Basher",
        Gloria: 4,
        Honra: 6,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(Shura());
