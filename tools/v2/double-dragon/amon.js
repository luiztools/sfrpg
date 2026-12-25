function Amon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Herança de Clã", 5);
    antecedentes[3] = newCaracteristica("Arena", 3);
    antecedentes[4] = newCaracteristica("Recursos", 4);

    return {
        Nome: "Amon",
        Estilo: "Ninjitsu",
        Escola: "Ninpo de Ryuga",
        Jogador: "NPC",
        Assinatura: "Tira o capuz ninja",
        Conceito: "Ninja",
        Cronica: "Double Dragon",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 5,
        Conducao: 5,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Punch, Head Butt, Rekka Ken, Monkey Grab Punch, Triple Strike, Double Hit Kick, Double Hit Knee, Handstand Kick, Slide Kick, Punch Defense, Kick Defense, Throw, Air Throw, Hair Throw, Drunken Monkey Roll, Jump, Kippup, Wall Spring, Shock Treatment, Yoga Teleport",
        Combos: "Rekka Ken para Rekka Ken para Shock Treatment (Dizzy), Monkey Grab Punch para Monkey Grab Punch para Shock Treatment (Dizzy), Jumping Roundhouse para Handstand Kick para Shock Treatment (Dizzy), Jumping Fierce para Forward para Slide Kick, Bloqueio para Strong para Hair Throw, Yoga Teleport para Fierce",
        Gloria: 7,
        Honra: 8,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Amon());
