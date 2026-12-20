function RyokoIzumo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Ryoko Izumo",
        Estilo: "Jiu Jitsu",
        Jogador: "NPC",
        Assinatura: "Ajeita a faixa do judogi",
        Conceito: "Jovem prodígio do judô",
        Cronica: "World Heroes",
        Forca: 3,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Air Throw, Breakfall, Choke Throw, Energy Ball, Drunken Monkey Roll, Stepping Front Kick, Double Dread Kick, Pile Driver, Grappling Defense, Ground Fighting, Jump, Kippup, Throw",
        Combos: "Energy Ball para Choke Throw, Choke Throw para Stepping Front Kick (Dizzy), Bloqueio para Choke Throw (Dizzy)",
        Gloria: 3,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(RyokoIzumo());
