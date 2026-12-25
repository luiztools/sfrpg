function Casey() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Staff", 4);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Pistola";

    return {
        Nome: "Casey Okada",
        Estilo: "Jeet Kune Dô",
        Escola: "Professores particulares",
        Jogador: "NPC",
        Assinatura: "Pistola em punho e salto mortal",
        Conceito: "Chefe do Grupo Okada",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Okada",
        Forca: 4,
        Destreza: 7,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flying Kick, Reverse Frontal Kick, Double Hit Kick, Cartwheel Kick, Backflip, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Backflip para Reverse Frontal Kick",
        Gloria: 6,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Livre",
        Posto: 8
    };
}

function Shannon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Staff", 4);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Pistola";

    return {
        Nome: "Shannon Okada",
        Estilo: "Jeet Kune Dô",
        Escola: "Professores particulares",
        Jogador: "NPC",
        Assinatura: "Atira sem querer acertar",
        Conceito: "Irmã gêmea da chefe do Grupo Okada",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Okada",
        Forca: 4,
        Destreza: 7,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flying Kick, Reverse Frontal Kick, Double Hit Kick, Backflip, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Backflip para Double Hit Kick",
        Gloria: 4,
        Honra: 5,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'shannon')
    npc = Shannon();
else
    npc = Casey();

npc = calcPC(npc);
