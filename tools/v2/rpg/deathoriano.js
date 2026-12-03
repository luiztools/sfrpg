function Deathoriano() {
    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Deathoriano",
        Estilo: "Kabaddi",
        Jogador: "NPC",
        Assinatura: "Observa",
        Conceito: "Alienígena",
        Cronica: "Great Grapple",
        Forca: 4,
        Destreza: 7,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 0,
        Conducao: 4,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 5,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 0,
        Antecedentes: [],
        Soco: 4,
        Chute: 4,
        Bloqueio: 0,
        Apresamento: 4,
        Esportes: 5,
        Foco: 0,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Cannon Drill, Dislocate Limb, Flying Body Spear, Head Butt, Jump, Slide Kick",
        Combos: "Jumping Forward para Cannon Drill para Slide Kick (Dizzy)",
        Gloria: 0,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Deathoriano());
