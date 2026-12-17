function Basara() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const armas = [];
    armas[0] = "Kusarigama";

    return {
        Nome: "Basara",
        Estilo: "Jeet Kune Dô",
        Escola: "Makai",
        Jogador: "NPC",
        Assinatura: "Risada enlouquecida e desaparece gradativamente.",
        Conceito: "Yurei assassino",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 4,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Throw, Power Uppercut, Toughskin, Yoga Teleport, Deaths Visage, Psychic Vise, Ghost Form, Double Hit Punch, Slide Kick, Leech, Weapon Choke, Foot Sweep, Fireball, Claw",
        Combos: "Psychic Vise para Double Hit Punch para Leech (Dizzy), Chicote Jumping Fierce para Chicote Fierce para Chicote Fierce (Dizzy), Deaths Visage para Chicote Fierce para Slide Kick (Dizzy)",
        Gloria: 6,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Basara();
npc = calcPC(npc);
