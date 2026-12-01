function CondorBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 5);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Apoio", 3);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Fama", 1);

    return {
        Nome: "Condor Heads",
        Estilo: "Luta-Livre Nativo Americana",
        Jogador: "NPC",
        Assinatura: "Moicano e penas",
        Conceito: "Guerreiro místico",
        Cronica: "Breakers",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 4,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 7,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Air Smash, Throw, Suplex, Neck Choke, Head Butt Hold, Bear Hug, Pile Driver, Spinning Pile Driver, Choke Throw, Buffalo Punch, Slide Kick, Grappling Defense, Jump, Kippup, Chi Kun Healing",
        Combos: "Roundhouse para Choke Throw (Dizzy); Jumping Short para Spinning Pile Driver; Bloqueio para Suplex; Jab para Buffalo Punch para Choke Throw (Dizzy); Spinning Pile Driver para Spinning Pile Driver",
        Gloria: 6,
        Honra: 9,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(CondorBreakers());
