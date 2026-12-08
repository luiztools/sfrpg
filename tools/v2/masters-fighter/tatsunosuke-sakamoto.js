function TatsunosukeSakamoto() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Arena", 1);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Fama", 1);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 3);
    talentos[1] = newCaracteristica("Instrução", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Bokken";

    return {
        Nome: "Tatsunosuke Sakamoto",
        Estilo: "Kenjutsu",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Soberba",
        Conceito: "Professor",
        Cronica: "The Master's Fighter",
        Forca: 3,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Manha: 2,
        Labia: 0,
        Prontidao: 2,
        Perspicacia: 3,
        Conducao: 1,
        Furtividade: 3,
        Lideranca: 2,
        LutaCega: 5,
        Seguranca: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Estilos: 2,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 2,
        Bloqueio: 5,
        Chute: 0,
        Esportes: 2,
        Foco: 5,
        Soco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Strike, Fireball, Ground Fireball, Jump, Kippup, Throw, Weapon Sweep, Weapon Uppercut",
        Combos: "Espada Strong para Espada Strong para Buffalo Strike (Dizzy), Fireball para Fireball (Dizzy), Jump para Espada Strong para Espada Fierce (Dizzy)",
        Gloria: 7,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 3,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7
    };
}

let npc = TatsunosukeSakamoto();
npc = calcPC(npc);
