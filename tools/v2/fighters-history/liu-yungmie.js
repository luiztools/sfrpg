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
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 1,
        Estilos: 3,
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
