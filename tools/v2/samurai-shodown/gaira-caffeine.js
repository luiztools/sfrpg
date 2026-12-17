function GairaCaffeine() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Sensei", 4);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);
    
    const armas = [];
    armas[0] = "Corrente";
    
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Gaira",
        Estilo: "Kung Fu",
        Escola: "Templo Koka-In",
        Jogador: "NPC",
        Assinatura: "Sorriso e Prece Budista",
        Conceito: "Exorcista em treino",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Air Throw, Air Smash, Throw, Head Butt, Triple Strike, Monkey Grab Punch, Hundred Hand Slap, Deaths Visage, Chi Kun Healing, Zen No Mind, San He, Buffalo Punch, Pin, Toughskin",
        Combos: "San He para Hundred Hand Slap para Buffalo Punch, Monkey Grab Punch para Triple Strike para Head Butt, Air Throw para Chicote Jumping Strong para Chicote Fierce, Deaths Visage para Hundred Hand Slap, San He para Throw para Pin (Dizzy)",
        Gloria: 5,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = GairaCaffeine();
npc = calcPC(npc);
