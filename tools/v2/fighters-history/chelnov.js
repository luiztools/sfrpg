function Chelnov() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 3);
    pericias[1] = newCaracteristica("Reparos", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);
    conhecimentos[1] = newCaracteristica("Cibernética", 5);

    return {
        Nome: "Chelnov",
        Estilo: "Jeet Kune Dô",
        Jogador: "NPC",
        Assinatura: "Demonstra poder",
        Conceito: "Cientista militar",
        Cronica: "Fighter's History",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 5,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 0,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 0,
        LutaCega: 3,
        Conducao: 5,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 5,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 5,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Accuracy, Condensed Energy, Daikyou Burning, Extendible Limbs, Face Slam, Fireball, Flying Fireball, Improved Fireball, Jump, Kippup, Power Uppercut, Throw",
        Combos: "Daikyou Burning para Throw (Dizzy), Fireball para Improved Fireball (Dizzy), Strong para Fireball (Dizzy)",
        Gloria: 6,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(Chelnov());
