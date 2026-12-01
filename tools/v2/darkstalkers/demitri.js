function DemitriDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Lacaios (Darkstalkers)", 4);
    antecedentes[1] = newCaracteristica("Lacaios (Humanos)", 4);
    antecedentes[2] = newCaracteristica("Arena", 4);
    antecedentes[3] = newCaracteristica("Contatos", 5);
    antecedentes[4] = newCaracteristica("Recursos", 5);
    antecedentes[5] = newCaracteristica("Staff", 1);
    antecedentes[6] = newCaracteristica("Criatura Sobrenatural", 5);
    
    const talentos = [];
    
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Demitri Maximoff",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Uma grande quantidade de chi fluindo em seu corpo",
        Conceito: "Nobre Vampiro",
        Cronica: "Darkstalkers",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 6,
        Interrogacao: 5,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 2,
        Labia: 5,
        LutaCega: 6,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 5,
        Medicina: 5,
        Misterios: 6,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Soco: 6,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 6,
        Esportes: 5,
        Foco: 6,
        ManobrasEspeciais: "Jump, Throw, Kippup, Bite, Wing Slash, Flying Fireball, Power Uppercut, Dragon Punch, Air Throw, Fireball, Diving Hawk, Head Bite, Flying Thrust Kick, Telepathy, Mind Reading, Mind Control, Repeating Fireball, Deaths Visage, Flight, Leech",
        Combos: "Diving Hawk para Head Bite; Flying Fireball para Dragon Punch (Dizzy); Deaths Visage para Flying Thrust Kick para Throw (Dizzy); Deaths Visage para Flying Fireball para Leech",
        Gloria: 10,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(DemitriDS());