function HuitzilDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 6);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Serra Elétrica", 5);
    
    const armas = [];
    armas[0] = "Serra Elétrica";

    return {
        Nome: "Huitzil",
        Estilo: "Jeet Kune Dô",
        Escola: "Programado",
        Jogador: "NPC",
        Assinatura: "Protege crianças",
        Conceito: "Phobos Consciente",
        Cronica: "Darkstalkers",
        Forca: 7,
        Destreza: 4,
        Vigor: 7,
        Carisma: 2,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 6,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 5,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 5,
        Investigacao: 0,
        Medicina: 5,
        Misterios: 0,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 4,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Flight, Balance, Maka Wara, San He, Ice Blast, Fireball, Repeating Fireball, Extendible Limbs, Flying Body Spear, Ground Fighting",
        Combos: "Ice Blast para Repeating Fireball",
        Gloria: 0,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function PhobosDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 3);

    const armas = [];
    armas[0] = "Bazuca";

    return {
        Nome: "Soldado Phobos",
        Estilo: "Jeet Kune Dô",
        Escola: "Programado",
        Jogador: "NPC",
        Assinatura: "Olhos acendendo em infravermelho",
        Conceito: "Robô de guerra",
        Cronica: "Darkstalkers",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 5,
        Inteligencia: 2,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 5,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 5,
        Investigacao: 0,
        Medicina: 5,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 1,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Flight, Balance, Extendible Limbs, Flying Body Spear",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 8,
        Divisao: "Livre",
        Posto: 2
    };
}

let npc;
if (getParameterByName('age') === 'phobos') npc = PhobosDS();
else npc = HuitzilDS();
npc = calcPC(npc);