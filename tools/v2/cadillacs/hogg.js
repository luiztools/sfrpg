function Hogg() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 3);

    const armas = [];
    armas[0] = "Granada";

    return {
        Nome: "Hogg",
        Estilo: "Forças Especiais",
        Escola: "Gangue de motoqueiros",
        Jogador: "NPC",
        Assinatura: "Risada acelerando a moto",
        Conceito: "Líder de gangue de motoqueiros",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 5,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 1,
        NovasTecnicas: tecnicas,
        NovasPericias: pericias,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Hit Kick, Brain Cracker, Suplex, Foot Sweep, Slide Kick, Ax Kick, Spinning Back Fist, Throw",
        Combos: "Movimento para Throw, Ax Kick para Brain Cracker, Double Hit Kick para Fierce (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 9,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(Hogg());
