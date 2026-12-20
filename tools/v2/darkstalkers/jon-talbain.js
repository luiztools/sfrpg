function TalbainDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Híbrido Animal (Lobo)", 5);
    antecedentes[4] = newCaracteristica("Recursos", 1);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 4);

    const armas = [];
    armas[0] = "Nunchaku";

    return {
        Nome: "Jon Talbain",
        Estilo: "Wu Shu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Uiva pro céu",
        Conceito: "Lutador de Rua",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Pounce, Power Uppercut, Air Throw, Back Roll Throw, Head Bite, Fireball, Flash Kick, Tearing Bite, Head Butt, Improved Fireball, Wolfshift",
        Combos: "Pounce para Head Bite (Dizzy); Fireball para Flash Kick",
        Gloria: 3,
        Honra: 10,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function TalbainHumano() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 4);

    const armas = [];
    armas[0] = "Nunchaku";

    return {
        Nome: "Jon Talbain (forma humana)",
        Estilo: "Wu Shu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Uiva pro céu",
        Conceito: "Lutador de Rua",
        Cronica: "Darkstalkers",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Power Uppercut, Air Throw, Back Roll Throw, Fireball, Flash Kick, Head Butt, Improved Fireball, Wolfshift",
        Combos: "Fireball para Flash Kick",
        Gloria: 3,
        Honra: 10,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'humano') npc = TalbainHumano();
else npc = TalbainDS();
npc = calcPC(npc);
