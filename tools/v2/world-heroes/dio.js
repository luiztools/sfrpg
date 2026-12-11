function Dio() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Cibernético", 4);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Dio",
        Estilo: "Jeet Kune Dô",
        Jogador: "NPC",
        Assinatura: "Encara o oponente em silêncio",
        Conceito: "Soldado artificial",
        Cronica: "World Heroes 2",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Dashing Punch, Dashing Uppercut, Fireball, Iron Claw, Jump, Kippup, Throw, Vertical Rolling Attack",
        Combos: "Dashing Punch para Dashing Uppercut (Dizzy), Fireball para Dashing Punch, Vertical Rolling Attack para Iron Claw (Dizzy)",
        Gloria: 6,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function NeoDio() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Neo Dio",
        Estilo: "Jeet Kune Dô",
        Jogador: "NPC",
        Assinatura: "Encara o oponente em silêncio",
        Conceito: "Soldado artificial que se crê um novo deus",
        Cronica: "World Heroes Perfect",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Beast Roll, Rolling Attack, Ice Blast, Dashing Punch, Dashing Uppercut, Fireball, Freeze Strike, Iron Claw, Jump, Kippup, Shock Treatment, Throw, Vertical Rolling Attack",
        Combos: "Dashing Punch para Dashing Uppercut (Dizzy), Fireball para Dashing Punch, Vertical Rolling Attack para Iron Claw (Dizzy), Beast Roll para Shock Treatment",
        Gloria: 7,
        Honra: 0,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
if (getParameterByName('age') === 'neo') npc = NeoDio();
else npc = Dio();
npc = calcPC(npc);
