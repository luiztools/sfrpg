function JCarn() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Staff", 4);
    antecedentes[3] = newCaracteristica("Sensei", 4);

    return {
        Nome: "J. Carn",
        Estilo: "Wrestling",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Conquistador mongol",
        Cronica: "World Heroes",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 2,
        Labia: 2,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Buffalo Punch, Fireball, Foot Sweep, Jump, Head Butt, Neck Choke, Spinning Back Fist, Throw, Final Wave, Slide Kick, Hyper Tackle, Vertical Rolling Attack",
        Combos: "Jump + Strong para Buffalo Punch para Final Wave, Bloqueio para Neck Choke para Buffalo Punch (Dizzy)",
        Gloria: 8,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(JCarn());
