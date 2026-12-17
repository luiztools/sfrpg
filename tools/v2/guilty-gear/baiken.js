function BaikenGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    tecnicas[0] = newCaracteristica("Chicote", 4);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Kusarigama";

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 8);

    return {
        Nome: "Seishino Baiken",
        Estilo: "Kenjutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Técnicas milenares (battoujutsu)",
        Conceito: "Caçadora de Gears",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 8,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 7,
        Arena: 3,
        Computador: 8,
        Investigacao: 6,
        Medicina: 0,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 6,
        Bloqueio: 6,
        Apresamento: 6,
        Esportes: 6,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Ax Kick, Jump, Power Uppercut, Hundred Hand Slap, Rekka Ken, Fireball, Throw, Suplex, Air Throw, Double Hit Kick, Hurricane Kick, Foot Sweep, Power Up, Condensed Energy",
        Combos: "Espada Jab para Rekka Ken para Ax Kick (Dizzy)",
        Gloria: 3,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(BaikenGG());
