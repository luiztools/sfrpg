function Dulton() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Dulton",
        Estilo: "Karatê Shotokan",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Vira o boné",
        Conceito: "Lutador Andarilho",
        Cronica: "Double Dragon",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 5,
        Computador: 2,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Head Butt, Spinning Back Fist, Triple Strike, Double Hit Kick, Foot Sweep, Wounded Knee, Throw, Knee Basher, Jump, Fireball, Improved Fireball, Repeating Fireball",
        Combos: "Repeating Fireball para Repeating Fireball para Fireball, Double Hit Punch para Double Hit Punch para Power Uppercut, Double Hit Punch para Double Hit Punch para Roundhouse, Double Hit Punch para Double Hit Punch para Triple Strike, Jumping Forward para Wounded Knee para Knee Basher, Bloqueio para Improved Fireball",
        Gloria: 7,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

const npc = calcPC(Dulton());
