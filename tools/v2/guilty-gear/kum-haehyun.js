function HaehyunXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 5);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Aliados", 3);

    return {
        Nome: "Kum Haehyun",
        Estilo: "Tae Kwon Dô",
        Escola: "Tradição da família Kum",
        Jogador: "NPC",
        Assinatura: "O exoesqueleto Jeon Ryok",
        Conceito: "Afinadora de ki",
        Cronica: "Guilty Gear Xrd",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 2,
        Investigacao: 3,
        Medicina: 5,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 6,
        ManobrasEspeciais: "Jump, Power Uppercut, Dragon Punch, Double Hit Kick, Flash Kick, Tiger Knee, Dive Kick, Slide Kick, Hyper Fist, Head Butt, Fireball, Improved Fireball, Shinkuu Hadouken, Chi Kun Healing, Dim Mak, Chi Push, Power Up, Condensed Energy",
        Combos: "Slide Kick para Dragon Punch, Power Uppercut para Flash Kick (Dizzy), Fireball para Dive Kick",
        Gloria: 4,
        Honra: 5,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Livre",
        Posto: 8,
    };
}

const npc = calcPC(HaehyunXrd());
