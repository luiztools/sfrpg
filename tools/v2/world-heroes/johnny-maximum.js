function JohnnyMaximum() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 4);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Aliados", 2);

    return {
        Nome: "Johnny Maximum",
        Estilo: "Wrestling",
        Jogador: "NPC",
        Assinatura: "Comemora como num touchdown",
        Conceito: "Astro do futebol americano",
        Cronica: "World Heroes",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Fireball, Air Smash, Head Butt, Hyper Tackle, Jump, Jumping Shoulder Butt, Suplex, Throw, Soccer Kick, San He, Double Hit Kick",
        Combos: "Hyper Tackle para Hyper Tackle para Hyper Tackle (Dizzy), Jumping Shoulder Butt para Air Smash (Dizzy), Fireball para Hyper Tackle",
        Gloria: 6,
        Honra: 4,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(JohnnyMaximum());
