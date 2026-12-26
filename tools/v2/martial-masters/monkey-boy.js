function MonkeyBoy() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Arena", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);
    const armas = ["Pedra"];

    return {
        Nome: "Monkey Boy",
        Estilo: "Kung Fu (Macaco)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Macacada",
        Conceito: "Estudante de artes marciais",
        Cronica: "Martial Masters",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 5,
        Labia: 4,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Backflip, Brain Cracker, Ducking Fierce, Elbow Smash, Flying Body Spear, Jump, Kippup, Lunging Punch, Slide Kick",
        Combos: "Flying Body Spear para Elbow Smash para Ducking Fierce (Dizzy), Lunging Punch para Elbow Smash para Ducking Fierce (Dizzy), Backflip para Arremesso",
        Gloria: 6,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(MonkeyBoy());
