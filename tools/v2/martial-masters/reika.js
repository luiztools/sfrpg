function Reika() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Reika",
        Estilo: "Jeet Kune Dô",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Faz careta para o adversário",
        Conceito: "Adolescente chinesa do campo",
        Cronica: "Martial Masters",
        Forca: 3,
        Destreza: 6,
        Vigor: 3,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Air Smash, Double Dread Kick, Double Hit Kick, Fireball, Jump, Kippup, Monkey Grab Punch, Rekka Ken, Scissor Kick, Throw",
        Combos: "Double Dread Kick para Scissor Kick (Dizzy), Rekka Ken para Throw para Air Smash (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Reika());
