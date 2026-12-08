function J() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 3);
    talentos[1] = newCaracteristica("Procurar", 1);
    const pericias = [];
    pericias[0] = newCaracteristica("Apostar", 1);
    pericias[1] = newCaracteristica("Publicidade", 2);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 1);
    conhecimentos[1] = newCaracteristica("Finanças", 3);
    conhecimentos[2] = newCaracteristica("Linguística", 1);

    return {
        Nome: "J",
        Estilo: "Thai Kickboxe",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Elegância",
        Conceito: "Executiva",
        Cronica: "The Master's Fighter",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Interrogacao: 2,
        Intimidacao: 2,
        Manha: 3,
        Labia: 3,
        Prontidao: 2,
        Perspicacia: 1,
        Conducao: 1,
        Furtividade: 0,
        Lideranca: 3,
        LutaCega: 0,
        Seguranca: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 2,
        Estilos: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 1,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 3,
        Bloqueio: 3,
        Chute: 5,
        Esportes: 5,
        Foco: 3,
        Soco: 5,
        ManobrasEspeciais: "Criminal Upper, Dragon Punch, Handstand Kick, Hurricane Kick, Jump, Kippup, Power Uppercut, Throw",
        Combos: "Hurricane Kick para Hurricane Kick para Hurricane Kick (Dizzy), Dragon Punch para Dragon Punch para Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc = J();
npc = calcPC(npc);
