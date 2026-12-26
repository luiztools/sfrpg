function DizzyGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 4);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Híbrido Animal", 5);

    return {
        Nome: "Dizzy",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Necro e Undine",
        Conceito: "Gear com vontade própria",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 5,
        Vigor: 7,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 8,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Fireball, Improved Fireball, Ice Blast, Ground Fireball, Shinkuu Hadouken, Wing Slash, Jump, Power Up, Condensed Energy",
        Combos: "Fireball para Ice Blast (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10,
    };
}

function DizzyGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 4);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Híbrido Animal", 5);

    return {
        Nome: "Dizzy",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Necro e Undine",
        Conceito: "Gear com vontade própria",
        Cronica: "Guilty Gear X",
        Forca: 4,
        Destreza: 5,
        Vigor: 7,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Fireball, Improved Fireball, Ice Blast, Ground Fireball, Shinkuu Hadouken, Wing Slash, Jump, Power Up, Condensed Energy",
        Combos: "Fireball para Ice Blast (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = DizzyGGGG1();
else npc = DizzyGG();
npc = calcPC(npc);
