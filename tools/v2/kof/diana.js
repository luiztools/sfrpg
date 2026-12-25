function Diana() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Apoio", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 2);

    const armas = [];
    armas[0] = "Rapier";

    const personagem = {
        Nome: "Diana",
        Estilo: "Kenjutsu",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Borboletas",
        Conceito: "Agente de elite",
        Cronica: "The King of Fighters",
        Equipe: "NESTS",
        Time: "NESTS Team",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 2,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        NovosTalentos: talentos,
        Armas: armas,
        ManobrasEspeciais: "Jump, Empty Step, Slide Kick, Dashing Blade, Double Hit Punch, Hundred Hand Slap, Weapon Defense, Deflecting Weapon, Displacement",
        Combos: "Double Hit Punch para Dashing Blade (Dizzy); Slide Kick para Rapier Fierce (Dizzy); Jumping Forward para Hundred Hand Slap;",
        Gloria: 5,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
    return personagem;
}

let npc = Diana();

npc = calcPC(npc);
