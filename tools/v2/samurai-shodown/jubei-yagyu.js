function JubeiYagyu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);
    antecedentes[4] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Faca", 5);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Wakizashi";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 4);

    return {
        Nome: "Jubei",
        Estilo: "Kenjutsu",
        Escola: "Clã Yagyu",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "Agente secreto do Xogum",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Shockwave, Final Wave, Ground Fireball, Deflecting Weapon, Shoot Upper, Dragon Punch, Hundred Hand Slap, Missile Reflection",
        Combos: "Espada Jumping Fierce para Espada Strong para Hundred Hand Slap (Dizzy), Espada Jumping Fierce para Espada Fierce para Shockwave (Dizzy), Aparar para Foot Sweep para Dragon Punch, Jumping Forward para Ground Fireball para Final Wave",
        Gloria: 6,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = JubeiYagyu();
npc = calcPC(npc);
