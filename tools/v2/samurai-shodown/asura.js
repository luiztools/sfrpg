function Asura() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[4] = newCaracteristica("Item de Poder (Arma Mutante)", 6);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Lança", 5);
    tecnicas[2] = newCaracteristica("Arco", 5);
    tecnicas[3] = newCaracteristica("Bastão", 5);
    tecnicas[4] = newCaracteristica("Machado", 5);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Arco Longo";
    armas[2] = "Lança";
    armas[3] = "Foice de Guerra";
    armas[4] = "Machado Grande";
    armas[5] = "Escudo";
    armas[6] = "Bastão Longo";

    return {
        Nome: "Asura",
        Estilo: "Kenjutsu",
        Escola: "Makai",
        Jogador: "NPC",
        Assinatura: "Surgem 2 asas de sombra",
        Conceito: "Vingador de Makai",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 4,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ArmasAlternadas: ["Escudo"],
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Dragon Punch, Psychokinetic Channeling, Fireball, Improved Fireball, Lunging Punch, Levitation, Ax Kick, Shoot Upper, Power Uppercut, Leech, Toughskin",
        Combos: "Improved Fireball para Ax Kick para Dragon Punch (Dizzy), Aparar para Espada Fierce para Leech (Dizzy), Lunging Punch para Espada Fierce",
        Gloria: 8,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function ShadowAsura() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[4] = newCaracteristica("Item de Poder (Espada Sombra)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Shadow Asura",
        Estilo: "Kenjutsu",
        Escola: "Makai",
        Jogador: "NPC",
        Assinatura: "Sua sombra com 4 asas avança sobre a área em seu entorno",
        Conceito: "Servo de Yuga",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Psychokinetic Channeling, Fireball, Improved Fireball, Shock Treatment, Entrancing Cobra, Flight, Levitation, Shrouded Moon, Blind, Toughskin, Balance, Yoga Teleport, Missile Reflection, Energy Reflection",
        ItensDePoder: { "Espada Sombra": "Extendible Limbs" },
        Combos: "Shrouded Moon para Espada Fierce para Entrancing Cobra, Blind para Improved Fireball para Espada Fierce (Dizzy), Improved Fireball para Aparar para Shock Treatment (Dizzy), Improved Fireball para Shrouded Moon para Improved Fireball",
        Gloria: 8,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
if (getParameterByName('age') === 'shadow') npc = ShadowAsura();
else npc = Asura();
npc = calcPC(npc);
