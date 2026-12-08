function Floyd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 2);

    return {
        Nome: "Floyd Iraia",
        Estilo: "Wrestling",
        Escola: "Canteiros de obras e o laboratório de Dr. Zan",
        Jogador: "NPC",
        Assinatura: "Bate os punhos de metal um no outro",
        Conceito: "Ex-operário com braços cibernéticos",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 5,
        Chute: 1,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Shock Treatment, Extendible Limbs, Bear Hug, Iron Claw, Pile Driver, Spinning Pile Driver, Head Butt, Air Smash, Throw, Jump",
        Combos: "Jab para Shock Treatment, Throw para Air Smash",
        Gloria: 2,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
const age = getParameterByName('age');
npc = Floyd();

npc = calcPC(npc);
