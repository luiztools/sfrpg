function LiuYungmie() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Liu Yungmie",
        Estilo: "Tae Kwon Dô",
        Escola: "Família",
        Jogador: "NPC",
        Assinatura: "Pernas",
        Conceito: "Jovem mestra",
        Cronica: "Fighter's History",
        Forca: 3,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 6,
        Foco: 4,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Air Smash, Flash Kick, Flying Fireball, Foot Sweep, Jump, Kippup, Slash Kick, Somersault Kick, Sonic Boom, Throw, Wall Spring",
        Combos: "Jumping Forward para Somersault Kick (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(LiuYungmie());
