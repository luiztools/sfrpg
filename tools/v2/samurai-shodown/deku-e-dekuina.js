function DekuEDekuina() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[2] = newCaracteristica("Item de Poder (Cimitarra de Yuga)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);
    const armas = [];
    armas[0] = "Cimitarra";

    return {
        Nome: "Deku",
        Estilo: "Jeet Kune Dô (Kenjutsu)",
        Escola: "Imitação de Haohmaru",
        Jogador: "NPC",
        Assinatura: "Flutua com braços cruzados.",
        Conceito: "Copia falha de Humano",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 1,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ItensDePoder: { "Cimitarra de Yuga": "Extendible Limbs" },
        ManobrasEspeciais: "Jump, Kippup, Throw, Back Roll Throw, Dragon Punch, Power Uppercut, Lunging Punch, Psychokinetic Channeling, Ground Fireball, Levitation",
        Combos: "Espada Strong para Espada Fierce para Ground Fireball (Dizzy), Lunging Punch para Dragon Punch (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function Dekuina() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[2] = newCaracteristica("Item de Poder (Lâminas de Yuga)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Kodachi";

    return {
        Nome: "Dekuina",
        Estilo: "Jeet Kune Dô (Kenjutsu)",
        Escola: "Imitação de Shiki",
        Jogador: "NPC",
        Assinatura: "Flutua com braços cruzados.",
        Conceito: "Copia falha de Humano",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 1,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ItensDePoder: { "Lâminas de Yuga": "Extendible Limbs" },
        ManobrasEspeciais: "Jump, Kippup, Throw, Back Roll Throw, Flying Heel Stomp, Double Hit Punch, Triple Strike, Shoot Upper, Psychokinetic Channeling, Flying Body Spear, Ground Fireball, Levitation",
        Combos: "Espada Jumping Jab para Espada Strong para Shoot Upper (Dizzy), Flying Heel Stomp para Double Hit Punch para Flying Body Spear (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'dekuina') npc = Dekuina();
else npc = DekuEDekuina();
npc = calcPC(npc);
