function Slice() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Arena", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 5);

    const armas = [];
    armas[0] = "Bumerangue";
    armas[1] = "Bumerangue Arremessado";

    return {
        Nome: "Slice",
        Estilo: "Kung Fu",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Segura um bumerangue em cada mão",
        Conceito: "Líder de quadrilha",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 5,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Punch Defense, Throw, Power Uppercut, Light Feet, Killing Blade, Kippup, Jump, Dim Mak",
        Combos: "Movimento para Fierce (Dizzy)",
        Gloria: 4,
        Honra: 1,
        Chi: 4,
        ForcaVontade: 3,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 5
    };
}

function Slissauro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Arena", 4);
    antecedentes[3] = newCaracteristica("Híbrido Animal", 8);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 6);

    const armas = [];
    armas[0] = "Bumerangue";
    armas[1] = "Bumerangue Arremessado";

    return {
        Nome: "Slissauro",
        Estilo: "Kung Fu",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Segura um bumerangue em cada mão",
        Conceito: "Híbrido dinossauro",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 6,
        Destreza: 6,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 6,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Punch Defense, Throw, Power Uppercut, Light Feet, Killing Blade, Kippup, Jump, Dim Mak, Bite, Claw",
        Combos: "Movimento para Fierce (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'slice') npc = Slice();
else if (age === 'slissauro') npc = Slissauro();
else npc = Slice();
npc = calcPC(npc);
