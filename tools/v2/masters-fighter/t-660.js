function T660() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Cibernético", 4);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Cibernética", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);
    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "T-660",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Cruza os braços",
        Conceito: "Experimento",
        Cronica: "The Master's Fighter",
        Forca: 3,
        Destreza: 6,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 5,
        Inteligencia: 2,
        Raciocinio: 2,
        Interrogacao: 1,
        Intimidacao: 4,
        Manha: 0,
        Labia: 0,
        Prontidao: 4,
        Perspicacia: 2,
        Conducao: 0,
        Furtividade: 5,
        Lideranca: 0,
        LutaCega: 5,
        Seguranca: 4,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Estilos: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 2,
        Bloqueio: 4,
        Chute: 3,
        Esportes: 4,
        Foco: 5,
        Soco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Fireball, Jump, Kippup, Rolling Attack, Throw, Wall Spring, Yoga Flame",
        Combos: "Garra Fierce para Garra Fierce (Dizzy), Rolling Attack para Garra Fierce (Dizzy)",
        Gloria: 0,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc = T660();
npc = calcPC(npc);
