//http://www.convertcsv.com/csv-to-json.htm
//PP (Pontos de Poder, do post): [{ "Estilo": custo }, ...]; "Outros" = qualquer outro estilo; chave de antecedente
//(Elemental (Ar), Híbrido Animal, Paranormal...) também vale; Obs = observação do custo; sem PP = sem custo (básicas)
//PR (pré-requisitos, do post; usados pelo parâmetro buff da ficha, aplicarBuff): "Jump" = manobra; { "Soco": 4 } = técnica/atributo/antecedente
//com nível; { Manobra: "Bite", Obs: "..." } = manobra com observação; { Ou: [...] } = alternativas (um array dentro de Ou = todos
//os itens juntos); Obs = restrição do pré-requisito; sem PR = sem pré-requisitos
const manobras = {
	//básicas
	"Jab": { Tecnica: "Soco", ModVel: 2, ModDano: -1, ModMov: 0, Sistema: "Básica" },
	"Strong": { Tecnica: "Soco", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "Básica" },
	"Fierce": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: -1, Sistema: "Básica" },
	"Short": { Tecnica: "Chute", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Básica" },
	"Forward": { Tecnica: "Chute", ModVel: 0, ModDano: 2, ModMov: -1, Sistema: "Básica" },
	"Roundhouse": { Tecnica: "Chute", ModVel: -2, ModDano: 4, ModMov: -1, Sistema: "Básica" },
	"Apresamento": { Tecnica: "Apresamento", ModVel: 0, ModDano: 0, ModMov: "Um", Vantagens: ["Ignora Bloqueio"], Sistema: "Básica. Ignora Bloqueio" },
	"Bloqueio": { Tecnica: "Bloqueio", ModVel: 4, Vantagens: ["Knockdown"], Sistema: "Básica. Interrupção. +2 Vel próx. turno. Impede KD." },
	"Movimento": { Tecnica: "Esportes", ModVel: 3, ModMov: 3, Sistema: "Básica" },
	"Berserk": { Tecnica: "Arma Branca", ModVel: -2, ModDano: 4, ModMov: -3, FdV: 1, Sistema: "Básica" },
	"Aparar": { Tecnica: "Arma Branca", ModVel: 4, Vantagens: ["Knockdown"], Sistema: "Básica. Interrupção. +2 Vel próx. turno. Impede KD." },
	"Desarmar": { Tecnica: "Arma Branca", ModVel: -1, Sistema: "Básica. Role FOR + Técnica - ABS do alvo para saber quantos hexes caiu a arma" },
	"Bite": { Tecnica: "Híbrido Animal/Mordida", ModVel: 1, ModDano: 1, ModMov: -1, PR: [{ Ou: [{ "Híbrido Animal": 1 }, { "Mordida": 1, Obs: "mascotes" }] }], Sistema: "Básica de Híbrido Animal. Mascotes usam a técnica Mordida" },
	"Tail Slash": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 1, ModMov: 1, Sistema: "Básica de Híbrido Animal" },
	"Fin Slash": { Tecnica: "Híbrido Animal", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Básica de Híbrido Animal. Ataque com barbatanas" },
	"Wing Slash": { Tecnica: "Híbrido Animal", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Básica de Híbrido Animal. Ataque com asas" },
	"Quill Sweep": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 1, ModMov: 1, Sistema: "Básica de Híbrido Animal" },
	"Tentacle Squeeze": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 0, ModMov: 1, Alcance: 2, Sistema: "Básica de Híbrido Animal. Ataque com tentáculos, alcance de 2 hex" },
	"Claw": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 2, ModMov: 0, Sistema: "Básica de Híbrido Animal" },
	"Horn": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 3, ModMov: -1, Sistema: "Básica de Híbrido Animal" },
	"Sting": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 3, ModMov: -1, PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal. Ataque com ferrão (mesmos modificadores do Horn)" },
	"Web": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 0, ModMov: "Um", Alcance: "Vigor", Vantagens: ["Anula Ataque"], PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal. Projétil de teia que agarra o adversário, alcance de Vigor em hex (precisa de Linha de Visão); se causar dano e o alvo ainda não tinha agido, ele perde a ação; o alvo precisa de 1 sucesso em teste de Força ao final do turno para se soltar e poder agir no turno seguinte com -2 Vel (a menos que tenha perdido a ação, como no Knockdown)" },
	"Slime": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 0, ModMov: "Um", Alcance: "Vigor", Vantagens: ["Anula Ataque"], PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal (mesmos efeitos do Web). Projétil de meleca que agarra o adversário, alcance de Vigor em hex (precisa de Linha de Visão); se causar dano e o alvo ainda não tinha agido, ele perde a ação; o alvo precisa de 1 sucesso em teste de Força ao final do turno para se soltar e poder agir no turno seguinte com -2 Vel (a menos que tenha perdido a ação, como no Knockdown)" },
	"Tongue Slap": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 0, ModMov: -2, Alcance: 3, PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal. Golpe de chicote com a língua, alcance extra de 2 hex" },
	"Tongue Hold": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 0, ModMov: "Um", Alcance: 2, Vantagens: ["Ignora Bloqueio"], PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal. Agarra com a língua, alcance de 2 hex; efeito igual ao Apresamento básico (Ignora Bloqueio)" },
	"Tongue Disarm": { Tecnica: "Híbrido Animal", ModVel: 0, ModDano: 1, ModMov: "Um", Alcance: 2, PR: [{ "Híbrido Animal": 1 }], Sistema: "Básica de Híbrido Animal. Agarra com a língua, alcance de 2 hex; efeito igual ao Desarmar das armas brancas" },
	"Mordida Jab": { Tecnica: "Mordida", ModVel: 2, ModDano: -2, ModMov: 0, Sistema: "Básica de Mascote" },
	"Mordida Strong": { Tecnica: "Mordida", ModVel: 1, ModDano: 0, ModMov: -1, Sistema: "Básica de Mascote" },
	"Mordida Fierce": { Tecnica: "Mordida", ModVel: 0, ModDano: 2, ModMov: -2, Sistema: "Básica de Mascote. -1 Honra se o mascote matar o alvo" },
	"Bite Hold": { Tecnica: "Mordida", ModVel: 0, ModDano: 0, ModMov: "Um", Vantagens: ["Sustentado"], Sistema: "Básica de Mascote. Sustentado" },
	"Athletic": { Tecnica: "Tarkatan", ModVel: "Especial", ModDano: "Nenhum", ModMov: "Nenhum", Sistema: "Passiva Tarkatan: -2 de dificuldade para tarefas com Esportes, exceto dano" },

	//soco
	"Buffalo Punch": { Tecnica: "Soco", ModVel: -2, ModDano: 5, ModMov: "Um", PR: [{ "Soco": 2 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Pankration": 1 }, { "Glimae": 1 }, { "Lucha Libre": 1 }, { "Kalaripayt": 1 }, { "Louva-a-Deus": 1 }, { "Kenpo": 1 }, { "Outros": 2 }], Sistema: "" },
	"Bull Head": { Tecnica: "Soco", ModVel: -1, ModDano: 4, ModMov: 1, FdV: 1, Vantagens: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Soco": 3 }, { "Esportes": 2 }, "Head Butt"], PP: [{ "Wrestling": 3 }, { "Yagli Gures": 3 }, { "Híbrido Animal": 3 }, { "Outros": 4 }], Sistema: "Esquiva de projétil antes de iniciar o movimento; linha reta, KD; pode ser carregada por até 3 turnos, ganhando +1 VEL e dano a cada turno carregado (mas resultando em Movimento Um) e reduzindo, enquanto carregada, os três modificadores das manobras utilizadas em 1" },
	"Bull Horn": { Tecnica: "Soco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Buff: false, PC: 1, FdV: 1, PR: [{ "Soco": 5 }, { "Esportes": 3 }, "Bull Head"], PP: [{ "Wrestling": 4 }, { "Yagli Gures": 4 }, { "Híbrido Animal": 4 }, { "Outros": 5 }], Sistema: "Semelhante a Turn Punch. Ver descrição." },
	"Dashing Punch": { Tecnica: "Soco", ModVel: 0, ModDano: 4, ModMov: 2, FdV: 1, PR: [{ "Soco": 4 }, { "Esportes": 1 }], PP: [{ "Boxe": 4 }, { "Vale-Tudo": 4 }, { "Bojutsu": 4 }, { "Maculelê": 4 }, { "Karatê Rindoukan": 4 }, { "Kickboxe": 5 }], Sistema: "" },
	"Dashing Uppercut": { Tecnica: "Soco", ModVel: 0, ModDano: 4, ModMov: 2, FdV: 1, Vantagens: ["Anti-Aérea"], PR: ["Dashing Punch"], PP: [{ "Boxe": 1 }, { "Vale-Tudo": 1 }, { "Bojutsu": 1 }, { "Maculelê": 1 }, { "Kickboxe": 2 }], Sistema: "KD vs. Aérea" },
	"Dim Mak": { Tecnica: "Soco", ModVel: 0, ModDano: 0, ModMov: 0, Chi: 1, Vantagens: ["Enfraquece Perm"], PR: [{ "Soco": 4 }, { "Foco": 3 }, "Chi Kun Healing"], PP: [{ "Kung Fu": 4 }, { "Aikidô": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Tai Chi Chuan": 4 }, { "Soul Power": 4 }, { "Kalaripayt": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Mão de Veneno": 3 }], Sistema: "Pode retardar o dano se desejado; -1 para qualquer atributo físico" },
	"Zan Ei": { Tecnica: "Soco", ModVel: 0, ModDano: 5, ModMov: 0, Chi: 2, Vantagens: ["Dano Agravado", "Move Depois", "Enfraquece Perm"], PR: [{ "Soco": 5 }, { "Foco": 5 }, { "Esportes": 2 }, { "Medicina": 4 }, "Ansatsuken", "Dim Mak"], PP: [{ "Kung Fu": 5 }], Sistema: "Precisa de movimento para atravessar o hex do oponente e parar no mínimo 1 hex atrás dele; funciona como Dim Mak (pode retardar o dano; reduz Atributos Físicos, recuperados como Dano Agravado); manobra assassina, causa dano agravado; custa 1 Honra temporária e 1 permanente se matar" },
	"Dragon Punch": { Tecnica: "Soco", ModVel: 0, ModDano: 6, ModMov: -2, FdV: 1, Vantagens: ["Anti-Aérea", "Esquiva de Projétil", "Knockback"], Desvantagens: ["Esquiva Condicional"], PR: [{ "Soco": 4 }, "Jump", "Power Uppercut"], PP: [{ "Karatê Shotokan": 4 }, { "Kung Fu": 5, Exceto: ["Punho Bêbado"] }, { "Jeet Kune Dô": 5 }, { "Silat": 5 }, { "Thai Kickboxe": 5 }, { "Boxe": 5 }, { "Kickboxe": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Vale-Tudo": 5 }, { "Soul Power": 5 }], Sistema: "KD vs. Aérea; empurra 1 hex; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Ear Pop": { Tecnica: "Soco", ModVel: -1, ModDano: -4, ModMov: -1, Vantagens: ["Ignora Vigor"], Desvantagens: ["Perde Honra"], PR: [{ "Soco": 2 }], PP: [{ "Ninjitsu Espanhol": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Sumô": 2 }, { "Baraqah": 2 }, { "Jeet Kune Dô": 2 }, { "Jiu Jitsu": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Krav Maga": 2 }, { "Outros": 3 }], Sistema: "Ignora o Vigor; -1 Honra por uso" },
	"Fist Sweep": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: -2, Vantagens: ["Knockdown", "Agachamento"], PR: [{ "Soco": 3 }], PP: [{ "Boxe": 2 }, { "Kickboxe": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Karatê Rindoukan": 2 }, { "Kalaripayt": 2 }, { "Soul Power": 2 }], Sistema: "Agachamento, KD" },
	"Flaming Dragon Punch": { Tecnica: "Soco", ModVel: -1, ModDano: "6/6", ModMov: -2, Chi: 1, FdV: 1, Vantagens: ["Knockdown", "Esquiva de Projétil", "Knockback"], Desvantagens: ["Ataque Condicional", "Esquiva Condicional"], PR: [{ "Soco": 5 }, { "Foco": 2 }, "Dragon Punch"], PP: [{ "Thai Kickboxe": 4 }, { "Karatê Shotokan": 4 }, { "Dragão": 4 }], Sistema: "KD e empurra 1 hex; Dois hits se alvo estiver adjacente (vc não se mover); pode esquivar de projétil mas não pode atacar quem lançou" },
	"Head Butt": { Tecnica: "Soco", ModVel: 0, ModDano: 3, ModMov: -2, PR: [{ "Soco": 1 }], PP: [{ "Boxe": 1 }, { "Capoeira": 1 }, { "Kabaddi": 1 }, { "Sumô": 1 }, { "Pankration": 1 }, { "Vale-Tudo": 1 }, { "Kalaripayt": 1 }, { "Krav Maga": 1 }, { "Karatê Rindoukan": 1 }, { "Outros": 2 }], Sistema: "" },
	"Jumping Hammer Punch": { Tecnica: "Soco", ModVel: 0, ModDano: 4, ModMov: 1, FdV: 1, Vantagens: ["Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Soco": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Wrestling": 3 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de Fireball como Jump; KD se causar dano" },
	"Electro Bolt": { Tecnica: "Foco", ModVel: 1, ModDano: 6, ModMov: "Nenhum", Chi: 1, Alcance: 5, Sistema: "Arco de eletricidade com alcance de até 5 hex. Exclusiva dos Robôs de Elite." },
	"Gore": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: -4, Vantagens: ["Knockback"], Sistema: "Chifrada; se acertar, o oponente é arremessado 3 hex para trás. Exclusiva do touro Diablo." },
	"Hundred Hand Slap": { Tecnica: "Soco", ModVel: -2, ModDano: "0/0/0", ModMov: "Um", FdV: 1, PR: [{ "Soco": 5 }], PP: [{ "Sumô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Kung Fu": 5 }, { "Sanbo": 5 }, { "Baraqah": 5 }, { "Jeet Kune Dô": 5 }, { "Silat": 5 }], Sistema: "Três hits" },
	"Hundred Shots": { Tecnica: "Soco", ModVel: 1, ModDano: -2, ModMov: "Dois", FdV: 2, Vantagens: ["Impacto Técnico", "Anti-Aérea", "Aérea", "Esquiva de Projétil"], Desvantagens: ["Mesmo Hex", "Ataque Condicional"], PR: [{ "Soco": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Silat": 3 }, { "Jeet Kune Dô": 3 }, { "Tae Kwon Dô": 3 }, { "Boxe": 3 }, { "Tai Chi Chuan": 3 }, { "Kickboxe": 3 }, { "Karatê Rindoukan": 4 }, { "Lua": 4 }, { "Kenpo": 4 }, { "Outros": 5 }], Sistema: "Usa o movimento para entrar no hex do oponente; Hits = Esportes; cada novo tapa só se o anterior causar dano; KD vs. Aérea; Aérea; esquiva de projétil como Jump" },
	"Hyper Fist": { Tecnica: "Soco", ModVel: 1, ModDano: "0/0/0", ModMov: "Um", FdV: 1, PR: [{ "Soco": 4 }, "Power Uppercut"], PP: [{ "Kickboxe": 4 }, { "Boxe": 4 }, { "Vale-Tudo": 4 }, { "Forças Especiais": 5 }, { "Ler Drit": 5 }, { "Jeet Kune Dô": 5 }, { "Karatê Rindoukan": 5 }], Sistema: "Três hits" },
	"Monkey Grab Punch": { Tecnica: "Soco", ModVel: -2, ModDano: 1, ModMov: 0, Vantagens: ["Ignora Bloqueio"], PR: [{ "Soco": 1 }, { "Apresamento": 1 }], PP: [{ "Ninjitsu Espanhol": 1 }, { "Kung Fu": 1, Exceto: ["Chin Na"] }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Silat": 1 }, { "Tai Chi Chuan": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Outros": 2 }], Sistema: "Ignora Bloqueio" },
	"Power Uppercut": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Anti-Aérea"], PR: [{ "Soco": 1 }], PP: [{ "Outros": 1 }], Sistema: "KD vs. Aérea" },
	"Shoot Upper": { Tecnica: "Soco", ModVel: 0, ModDano: "2/3", ModMov: -1, FdV: 1, Vantagens: ["Knockback"], Desvantagens: ["Ataque Condicional"], PR: [{ "Soco": 2 }, "Power Uppercut"], PP: [{ "Kickboxe": 2 }, { "Outros": 3 }], Sistema: "Dois hits; Como Double Dread Kick, com dois testes de dano: o 1º, com +2 DAN, empurra o alvo 1 hex para trás, o atacante usa o resto do movimento para o 2º teste com +3; pode lançar o alvo ao ar com o 1º golpe para acertá-lo com o 2º" },
	"Rekka Ken": { Tecnica: "Soco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", FdV: 1, PC: 3, PR: [{ "Soco": 4 }, { "Esportes": 2 }], PP: [{ "Kung Fu": 4 }, { "Bojutsu": 4 }, { "Maculelê": 4 }, { "Karatê Rindoukan": 4 }, { "Kickboxe": 5 }, { "Wu Shu": 5 }, { "Boxe": 5 }, { "Vale-Tudo": 5 }, { "Kenjutsu": 5 }, { "Majestic Crow Kung Fu": 5 }], Sistema: "Deve ser jogado com um Soco Básico, adiciona +3 na VEL; pode ser jogado por até 3 turnos consecutivos, somando para atordoar; mas neste caso deve se exibir após senão -3 Glória" },
	"Shockwave": { Tecnica: "Soco", ModVel: 0, ModDano: 0, Chi: 1, Alcance: "Forca", Vantagens: ["Knockdown", "Área"], Desvantagens: ["Não afeta Aérea"], PR: [{ "Soco": 4 }, { "Foco": 2 }], PP: [{ "Luta-Livre Nativo Americana": 3 }, { "Jiu Jitsu": 3 }, { "Palma de Ferro": 3 }, { "Outros": 4 }], Sistema: "Afeta (Força) hex em liha reta; todos os alvos na linha sofrem o dano e sofrem KD automático; não afeta lutadores que estão executando uma Aérea" },
	"Spinning Back Fist": { Tecnica: "Soco", ModVel: -1, ModDano: 2, ModMov: 1, PR: [{ "Soco": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Forças Especiais": 1 }, { "Kickboxe": 1 }, { "Baraqah": 1 }, { "Pankration": 1 }, { "Bojutsu": 1 }, { "Maculelê": 1 }, { "Krav Maga": 1 }, { "Kenjutsu": 1 }, { "Tae Kwon Dô": 1 }, { "Vale-Tudo": 1 }, { "Outros": 2 }], Sistema: "" },
	"Spinning Clothesline": { Tecnica: "Soco", ModVel: 0, ModDano: 0, ModMov: -2, FdV: 1, Vantagens: ["Área", "Impacto Dinâmico", "Knockback"], Desvantagens: ["Não afeta Agachamento"], PR: [{ "Soco": 4 }, { "Esportes": 3 }], PP: [{ "Sanbo": 3 }, { "Capoeira": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Maculelê": 4 }, { "Forças Especiais": 5 }, { "Elemental (Ar)": 5 }, { "Shan Tsung": 4 }], Sistema: "Acerta todos os hex adjacentes, empurrando 1 hex; o lutador pode se mover e rolar o dano novamente, não afeta oponentes em Manobras de Agachamento" },
	"Spinning Knuckle": { Tecnica: "Soco", ModVel: -1, ModDano: "1/1", ModMov: 3, FdV: 1, Vantagens: ["Esquiva de Projétil"], PR: [{ "Soco": 3 }, { "Esportes": 1 }, "Spinning Back Fist"], PP: [{ "Forças Especiais": 2 }, { "Ler Drit": 3 }, { "Kickboxe": 3 }, { "Wu Shu": 3 }, { "Baraqah": 3 }, { "Kenjutsu": 3 }, { "Outros": 4 }], Sistema: "Dois hits; esquiva de projétil" },
	"Triple Strike": { Tecnica: "Soco", ModVel: -2, ModDano: "Especial", PR: [{ "Soco": 2 }, { "Chute": 1 }], PP: [{ "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Outros": 2 }], Sistema: "Role 3 hits, use somente os dois maiores." },
	"Turbo Spinning Clothesline": { Tecnica: "Soco", ModVel: 1, ModDano: 0, ModMov: -1, FdV: 1, Vantagens: ["Área", "Impacto Dinâmico", "Knockback"], Desvantagens: ["Não afeta Agachamento"], PR: [{ "Esportes": 4 }, "Spinning Clothesline"], PP: [{ "Sanbo": 2 }, { "Capoeira": 4 }, { "Forças Especiais": 4 }, { "Maculelê": 4 }, { "Elemental (Ar)": 4 }], Sistema: "Acerta todos os hex adjacentes, empurrando 1 hex; o lutador pode se mover e rolar o dano novamente, não afeta oponentes em Manobras de Agachamento" },
	"Turn Punch": { Tecnica: "Soco", ModVel: -1, ModDano: 4, ModMov: "Dois", FdV: 1, PR: [{ "Soco": 5 }], PP: [{ "Boxe": 4 }, { "Thai Kickboxe": 4 }, { "Vale-Tudo": 4 }, { "Kickboxe": 5 }], Sistema: "Gaste 1 FV no 1º turno; a carta pode ficar na mesa e ser jogada outras em conjunto (-1 nos três mods. enquanto ela estiver na mesa); turno 2: +1 dano; turno 3: +1 vel, +2 dano; turno 4 ou posterior: +2 vel, +3 dano" },
	"Ducking Fierce": { Tecnica: "Soco", ModVel: -1, ModDano: 4, Vantagens: ["Agachamento"], PR: [{ "Soco": 2 }], PP: [{ "Karatê Rindoukan": 1 }, { "Ler Drit": 1 }, { "Pankration": 1 }, { "Soul Power": 1 }, { "Krav Maga": 1 }, { "Kenpo": 1 }, { "Outros": 2 }], Sistema: "Agachamento" },
	"Elbow Smash": { Tecnica: "Soco", ModVel: 2, ModDano: 2, ModMov: "Um", PR: [{ "Soco": 1 }], PP: [{ "Thai Kickboxe": 1 }, { "Jiu Jitsu": 1 }, { "Karatê Rindoukan": 1 }, { "Louva-a-Deus": 1 }, { "Punho do Leopardo": 1 }, { "Outros": 2 }], Sistema: "" },
	"Boshi Ken": { Tecnica: "Soco", ModVel: -1, ModDano: 2, ModMov: 0, PR: [{ "Soco": 3 }, "Shikan Ken"], PP: [{ "Ninjitsu": 2 }, { "Garça Azul": 2 }, { "Kenpo": 2 }], Sistema: "Se bem sucedido, o alvo terá -1 MOV no próximo turno" },
	"Haymaker": { Tecnica: "Soco", ModVel: -2, ModDano: 4, ModMov: -2, PR: [{ "Soco": 1 }], PP: [{ "Outros": 2 }], Sistema: "" },
	"Shikan Ken": { Tecnica: "Soco", ModVel: 1, ModDano: 1, ModMov: 0, Vantagens: ["Anti-Aérea", "Knockback"], PR: [{ "Soco": 2 }], PP: [{ "Ninjitsu": 3 }, { "Karatê Rindoukan": 4 }, { "Garça Azul": 3 }, { "Kenpo": 4 }], Sistema: "Se bem sucedido, o atacante deve vencer um disputa de FOR para empurrar alvo 1 hex; KD vs. Aérea" },
	"Shuto": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: -2, Vantagens: ["Ignora Toughskin"], PR: [{ "Soco": 3 }, "Shikan Ken"], PP: [{ "Ninjitsu": 2 }, { "Karatê Rindoukan": 2 }], Sistema: "Ignora Toughskin, armaduras, etc.; contra um oponente sem armadura, causa +4 DAN" },
	"Widowmaker": { Tecnica: "Soco", ModVel: -3, ModDano: 5, ModMov: "Dois", Vantagens: ["Knockdown", "Aérea", "Esquiva de Projétil"], Desvantagens: ["Não afeta Aérea"], PR: [{ "Soco": 3 }, "Jump", "Haymaker"], PP: [{ "Outros": 1 }], Sistema: "Se bem sucedido, o alvo sofre KD; não afeta lutadores em Aérea; Aérea; esquiva de projétil" },
	"Heart Punch": { Tecnica: "Soco", ModVel: -1, ModDano: 5, ModMov: -2, Desvantagens: ["Dano Dizzy", "Não entra em combo"], PR: [{ "Soco": 3 }, { "Foco": 1 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Tae Kwon Dô": 3 }, { "Forças Especiais": 3 }, { "Sumô": 3 }, { "Boxe": 4 }, { "Kickboxe": 4 }, { "Kung Fu": 4 }, { "Mão de Veneno": 3 }], Sistema: "Dano somente para atordoar, não perde Saúde; não pode fazer parte de Combo Atordoante" },
	"Knife Hand Strike": { Tecnica: "Soco", ModVel: 1, ModDano: -1, ModMov: -1, Vantagens: ["Ignora Vigor"], PR: [{ "Soco": 3 }], PP: [{ "Karatê Shotokan": 3 }, { "Kung Fu": 3 }, { "Karatê Rindoukan": 3 }, { "Forças Especiais": 4 }, { "Outros": 5 }], Sistema: "Dano aplicado contra ½ do Vigor do alvo caso não esteja bloqueando" },
	"Lunging Punch": { Tecnica: "Soco", ModVel: 0, ModDano: 1, ModMov: 1, Vantagens: ["Ignora Bloqueio", "Agachamento"], PR: [{ "Soco": 3 }, { "Esportes": 1 }], PP: [{ "Boxe": 2 }, { "Karatê Shotokan": 2 }, { "Kickboxe": 2 }, { "Outros": 3 }], Sistema: "Agachamento; apenas Kick Defense funciona" },
	"Dashing Clothesline": { Tecnica: "Soco", ModVel: -1, ModDano: 5, ModMov: 2, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Soco": 4 }, { "Esportes": 3 }], PP: [{ "Pankration": 4 }, { "Sanbo": 4 }, { "Wrestling": 4 }, { "Outros": 5 }], Sistema: "KD" },
	"Houzantou": { Tecnica: "Soco", ModVel: 0, ModDano: 2, ModMov: 1, FdV: 1, Vantagens: ["Knockdown", "Esquiva de Projétil"], Sistema: "Esquiva de projétil, KD" },
	"Jet Uppercut": { Tecnica: "Soco", ModVel: 1, ModDano: 5, ModMov: -3, FdV: 1, Vantagens: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], PR: [{ "Soco": 5 }, "Jump"], PP: [{ "Boxe": 4 }, { "Forças Especiais": 5 }, { "Kickboxe": 5 }], Sistema: "Aérea; esquiva de projétil como o Dragon Punch; KD vs. Aérea" },
	"Machine Gun Blow": { Tecnica: "Soco", ModVel: 0, ModDano: "0/0/0", ModMov: 2, FdV: 1, PR: [{ "Soco": 5 }, "Hyper Fist", "Dashing Punch"], PP: [{ "Boxe": 2 }, { "Kickboxe": 3 }], Sistema: "Três hits" },
	"Senkju Tai": { Tecnica: "Soco", ModVel: 0, ModDano: 4, ModMov: 0, FdV: 1, Vantagens: ["Knockdown"], Sistema: "KD" },
	"Snake Strike": { Tecnica: "Soco", ModVel: 1, ModDano: "1/1/1", ModMov: -1, Vantagens: ["Aérea", "Esquiva de Projétil"], Desvantagens: ["Ataque Condicional"], PR: [{ "Soco": 5 }, "Jump"], PP: [{ "Kung Fu": 3, Exceto: ["Dragão"] }, { "Forças Especiais": 3 }, { "Wu Shu": 4 }, { "Outros": 5 }], Sistema: "Aérea, esquiva de projétil; oponente interrompido em uma Aérea sofre Três hits" },
	"Thunderbolt": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: -1, Vantagens: ["Knockdown", "Aérea", "Esquiva de Projétil"], Desvantagens: ["Mesmo Hex"], PR: [{ "Soco": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Boxe": 4 }, { "Outros": 5 }], Sistema: "Aérea, esquiva de projétil, causa KD, tem de entrar no mesmo hex" },
	"Cross Counter": { Tecnica: "Bloqueio", ModVel: 2, ModDano: 4, ModMov: "Dois", FdV: 1, Vantagens: ["Knockdown", "Ignora Vigor", "Knockback", "Move Depois"], Desvantagens: ["Ataque Condicional"], PR: [{ "Bloqueio": 2 }, { "Soco": 2 }, { "Esportes": 1 }, { "Manipulação": 3 }], PP: [{ "Boxe": 3 }, { "Kickboxe": 3 }, { "Thai Kickboxe": 3 }, { "Aikidô": 3 }, { "Krav Maga": 3 }, { "Karatê Rindoukan": 3 }, { "Punho Bêbado": 3 }, { "Outros": 5 }], Sistema: "Se o lutador é mais rápido que o oponente, ele deve esperar o seu ataque para acertá-lo logo em seguida, de modo que ele absorve com apenas metade do seu Vigor, empurrando um hex e causando KD; o lutador pode seguir se movimentando após o soco, mantendo-se próximo do oponente; se derrubado ou Dizzy, o atacante não prossegue com o Cross Counter; conta como Manobra de Bloqueio, com bônus de Bloqueio -2 na ABS; se atingir antes de receber o ataque, não empurra, não causa KD e não tem bônus; não há ganho de +2 VEL no próximo turno" },
	"Double Hit Punch": { Tecnica: "Soco", ModVel: -1, ModDano: "0/0", ModMov: -1, Desvantagens: ["Ataque Condicional"], PR: [{ "Soco": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Kung Fu": 1, Exceto: ["Escorpião"] }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Kickboxe": 1 }, { "Boxe": 1 }, { "Silat": 1 }, { "Vale-Tudo": 1 }, { "Wrestling": 1 }, { "Forças Especiais": 1 }, { "Outros": 2 }], Sistema: "Dois hits; Oponentes aéreos ou agachados tomam apenas 1 hit" },
	"Burn Knuckle": { Tecnica: "Soco", ModVel: -1, ModDano: 5, ModMov: 3, Chi: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Soco": 3 }, { "Esportes": 3 }, { Ou: [{ "Foco": 2 }, { "Paranormal": 3, Obs: "somente para quem tem Paranormal" }] }], PP: [{ "Jeet Kune Dô": 3 }, { "Ler Drit": 3 }, { "Paranormal": 3 }, { "Silat": 3 }, { "Boxe": 4 }, { "Kickboxe": 4 }, { "Outros": 5 }], Sistema: "Linha reta, causa KD" },
	"Boxing Punches": { Tecnica: "Soco", ModVel: "", ModDano: "", ModMov: "", PR: [{ "Soco": 2 }], PP: [{ "Boxe": 1 }, { "Savate": 2 }, { "Kickboxe": 2 }, { "Thai Kickboxe": 2 }, { "Outros": 3 }], Sistema: "3 novos socos básicos" },
	"Cross/hook": { Tecnica: "Soco", ModVel: 0, ModDano: 2, ModMov: -1, Sistema: "Básica" },
	"Straight": { Tecnica: "Soco", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Básica" },
	"Uppercut": { Tecnica: "Soco", ModVel: -2, ModDano: 4, ModMov: -1, Sistema: "Básica" },
	"Flicker Jab": { Tecnica: "Soco", ModVel: 3, ModDano: -1, ModMov: "Um", Alcance: 2, PR: [{ "Soco": 3 }, { "Esportes": 1 }], PP: [{ "Boxe": 2 }, { "Sojutsu": 2 }, { "Outros": 3 }], Sistema: "Alcance 2 hex" },
	"Rabbit Punch": { Tecnica: "Soco", ModVel: 1, ModDano: 1, ModMov: -1, Vantagens: ["Ignora Vigor"], Desvantagens: ["Perde Honra", "Mesmo Hex"], PR: [{ "Soco": 3 }], PP: [{ "Boxe": 2 }, { "Kickboxe": 2 }, { "Outros": 3 }], Sistema: "Tem de entrar no hex; ignora metade do ABS total, -1 Honra" },
	"White Fang": { Tecnica: "Soco", ModVel: 0, ModDano: "2/2", ModMov: "Um", FdV: 1, Desvantagens: ["Ataque Condicional"], PR: [{ "Soco": 4 }], PP: [{ "Boxe": 3 }, { "Outros": 4 }], Sistema: "Dois hits. Agachados ou aéreos só levam um hit. Bloqueio só absorve um hit, exceto Punch Defense (sem o bônus)." },
	"Split Punch": { Tecnica: "Soco", ModVel: -1, ModDano: 2, ModMov: "Nenhum", Vantagens: ["Ignora Vigor", "Agachamento", "Atordoa"], Desvantagens: ["Perde Honra"], PR: [{ "Soco": 2 }, { "Esportes": 2 }], PP: [{ "Jeet Kune Dô": 3 }, { "Outros": 4 }], Sistema: "Agachamento. Ignora Vigor se não bloquear. Dizzy se causar 1 dano. Perde Honra." },
	"Tameshiwari": { Tecnica: "Soco", ModVel: 1, ModDano: "", ModMov: "Um", Chi: 1, FdV: 1, Vantagens: ["Knockdown", "Knockback"], PR: [{ "Soco": 5 }, { "Foco": 5 }, "Turn Punch"], PP: [{ "Karatê Shotokan": 4 }, { "Karatê Rindoukan": 4 }, { "Boxe": 4 }, { "Forças Especiais": 4 }, { "Kung Fu": 5, Exceto: ["Garça Azul", "Serpente", "Mão de Veneno", "Punho Bêbado", "Escorpião"] }, { "Tai Chi Chuan": 5 }, { "Ninjitsu": 5 }], Sistema: "Tem de carregar por um turno. No seguinte, FOR + SOCO x 2 de dano, causa KD mesmo bloqueando, empurra FOR hexes" },
	"Reaping Palm": { Tecnica: "Soco", ModVel: -2, ModDano: 4, ModMov: -1, FdV: 1, Vantagens: ["Knockdown", "Esquiva de Projétil"], Desvantagens: ["Esquiva Condicional"], PR: [{ "Soco": 4 }, { "Esportes": 1 }, { "Foco": 1 }], PP: [{ "Kung Fu": 3 }, { "Tai Chi Chuan": 3 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }, { "Outros": 5 }], Sistema: "Linha reta; KD; gastando 1 Chi, alcance +1 hex com dano +3; se for mais rápido e interromper, anula um projétil por turno gastando 1 Chi e com 2 sucessos em Raciocínio (sem causar dano)" },
	"Metsu Shoryuken": { Tecnica: "Soco", ModVel: 1, ModDano: 7, ModMov: -1, FdV: 1, Chi: 1, Vantagens: ["Anti-Aérea", "Esquiva de Projétil", "Dano Agravado"], Desvantagens: ["Perde Honra", "Ataque Condicional", "Esquiva Condicional"], PR: [{ "Soco": 5 }, { "Fúria Assassina": 3 }, "Dragon Punch"], PP: [{ "Karatê Shotokan": 3 }], Sistema: "KD vs. Aérea; empourra 1 hex; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva; Dano Agravado, -1 Honra; tem de estar com a Fúria Assassina ativada mas não acumula os efeitos dela" },
	"Short Swing Blow": { Tecnica: "Soco", ModVel: -2, ModDano: 3, ModMov: "Dois/Um", PR: [{ "Soco": 5 }, "Ducking Blow"], PP: [{ "Boxe": 2 }, { "Kickboxe": 3 }, { "Outros": 4 }], Sistema: "anda dois hexes para esquivar, anda um para bater" },
	"Alacer Wrist": { Tecnica: "Soco", ModVel: 1, ModDano: 0, ModMov: 2, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil", "Move Depois"], PR: [{ "Soco": 2 }, { "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 3 }, { "Baraqah": 3 }, { "Ninjitsu Espanhol": 3 }, { "Lucha Libre": 3 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de projétil como Jump; Linha Reta; o atacante pode fazer o ataque a qualquer momento e continuar o movimento" },

	//Chute
	"Air Hurricane Kick": { Tecnica: "Chute", ModVel: -1, ModDano: -1, ModMov: 1, Chi: 1, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil", "Área", "Impacto Dinâmico"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump", "Hurricane Kick"], PP: [{ "Karatê Shotokan": 1 }, { "Kung Fu": 1, Exceto: ["Tigre", "Louva-a-Deus"] }, { "Wu Shu": 1 }, { "Elemental (Ar)": 1 }, { "Majestic Crow Kung Fu": 1 }], Sistema: "Igual Hurricane Kick; salta sobre projéteis como Jump" },
	"Backflip Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 2, ModMov: "Dois", Vantagens: ["Move Depois"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Tae Kwon Dô": 1 }, { "Lucha Libre": 1 }, { "Ninjitsu Espanhol": 2 }, { "Capoeira": 2 }, { "Wu Shu": 2 }, { "Jeet Kune Dô": 2 }, { "Kung Fu": 3 }, { "Forças Especiais": 3 }, { "Lua": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Outros": 4 }], Sistema: "Mov para trás após dano" },
	"Double Dread Kick": { Tecnica: "Chute", ModVel: -2, ModDano: "1/4", ModMov: 1, FdV: 1, Vantagens: ["Knockback"], Desvantagens: ["Mesmo Hex", "Ataque Condicional"], PR: [{ "Chute": 3 }, "Double Hit Kick"], PP: [{ "Thai Kickboxe": 3 }, { "Kickboxe": 3 }, { "Vale-Tudo": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Karatê Shotokan": 4 }, { "Karatê Rindoukan": 4 }, { "Ler Drit": 4 }, { "Kung Fu": 4 }, { "Forças Especiais": 4 }], Sistema: "Dois hits; dois testes de dano: o 1º, com +1 DAN, joga o alvo 1 hex para trás; o atacante deve mover-se para o hex do oponente e fazer o 2º ataque com +4; pode usar o 2º ataque se o alvo estiver a alcance" },
	"Sanren Geki": { Tecnica: "Chute", ModVel: -2, ModDano: "1/1/4", ModMov: 1, FdV: 1, Chi: 1, Vantagens: ["Knockdown", "Knockback"], Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 5 }, { "Esportes": 2 }, "Double Dread Kick"], PP: [{ "Tae Kwon Dô": 4 }, { "Thai Kickboxe": 4 }, { "Karatê Rindoukan": 5 }, { "Tigre": 4 }], Sistema: "Três hits; Como Double Dread Kick, mas com três chutes: dano rolado três vezes; cada um dos dois primeiros empurra 1 hex e o lutador acompanha; o último causa KD" },
	"Double Hit Kick": { Tecnica: "Chute", ModVel: -2, ModDano: "1/1", ModMov: -1, Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Kung Fu": 1 }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Kickboxe": 1 }, { "Wu Shu": 1 }, { "Silat": 1 }, { "Vale-Tudo": 1 }, { "Tae Kwon Dô": 1 }, { "Soul Power": 1 }, { "Karatê Rindoukan": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Outros": 2 }], Sistema: "Dois hits a menos que o alvo esteja em Aérea ou Agachamento" },
	"Double Hit Knee": { Tecnica: "Chute", ModVel: 0, ModDano: "0/0", ModMov: -2, PR: [{ "Chute": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Capoeira": 1 }, { "Pankration": 1 }, { "Tae Kwon Dô": 1 }, { "Outros": 2 }], Sistema: "Dois hits" },
	"Dragon Kick": { Tecnica: "Chute", ModVel: -1, ModDano: "6/6", ModMov: -2, Chi: 1, FdV: 1, Vantagens: ["Knockdown", "Esquiva de Projétil", "Área", "Knockback"], Desvantagens: ["Ataque Condicional", "Esquiva Condicional"], PR: [{ "Chute": 5 }, { "Foco": 4 }, "Jump"], PP: [{ "Kung Fu": 5, Exceto: ["Serpente"] }, { "Silat": 5 }], Sistema: "Dois hits; KD e joga todos os alvos 1 hex para trás; 2 testes vs. alvo que estiver no hex adjacente no começo do movimento; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Flash Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 7, Chi: 1, FdV: 1, Vantagens: ["Anti-Aérea", "Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, { "Foco": 2 }], PP: [{ "Forças Especiais": 4 }, { "Tae Kwon Dô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sistema: "Aérea; KD vs. Aérea" },
	"Flying Knee Thrust": { Tecnica: "Chute", ModVel: 1, ModDano: 2, ModMov: 1, FdV: 1, Vantagens: ["Anti-Aérea", "Aérea"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Thai Kickboxe": 1 }, { "Ler Drit": 1 }, { "Forças Especiais": 1 }, { "Kickboxe": 1 }, { "Jeet Kune Dô": 1 }, { "Pankration": 1 }, { "Vale-Tudo": 1 }, { "Krav Maga": 1 }, { "Outros": 2 }], Sistema: "Aérea; KD vs. Aérea" },
	"Flying Thrust Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 6, ModMov: -2, FdV: 1, Vantagens: ["Anti-Aérea", "Esquiva de Projétil", "Knockback"], Desvantagens: ["Esquiva Condicional"], PR: [{ "Chute": 4 }, { "Esportes": 4 }, "Jump"], PP: [{ "Forças Especiais": 3 }, { "Karatê Rindoukan": 3 }, { "Wu Shu": 4 }, { "Tae Kwon Dô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sistema: "KD vs. Aérea; joga o alvo 1 hex para trás; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Flying Twin Kick": { Tecnica: "Chute", ModVel: 0, ModDano: "1/1", ModMov: 1, FdV: 1, Vantagens: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 5 }, "Jump", "Double Hit Kick"], PP: [{ "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Jeet Kune Dô": 3 }, { "Kickboxe": 4 }, { "Thai Kickboxe": 4 }], Sistema: "Dois hits; KD vs. Aérea se causar dano; contra oponente em Agachamento, só um hit e sem KD; Aérea; esquiva de projétil como Jump" },
	"Two Sided Jumping Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 2, ModMov: -1, Vantagens: ["Anti-Aérea", "Aérea", "Esquiva de Projétil", "Área", "Knockback"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Ninjitsu Espanhol": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Forças Especiais": 2 }, { "Kung Fu": 2, Exceto: ["Tigre"] }, { "Silat": 2 }], Sistema: "O lutador ocupa o hex central de uma linha reta de 3 hex, com um oponente em cada ponta, e o dano atinge os dois; KD vs. Aérea; oponentes no solo recuam 1 hex se falharem numa disputa de Força; Aérea após se posicionar; esquiva de projétil como Jump" },
	"Foot Sweep": { Tecnica: "Chute", ModVel: -2, ModDano: 3, ModMov: -2, Vantagens: ["Knockdown", "Agachamento"], PR: [{ "Chute": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Karatê Shotokan": 1 }, { "Forças Especiais": 1 }, { "Sumô": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Jiu Jitsu": 1 }, { "Pankration": 1 }, { "Tai Chi Chuan": 1 }, { "Vale-Tudo": 1 }, { "Tae Kwon Dô": 1 }, { "Karatê Rindoukan": 1 }, { "Yagli Gures": 1 }, { "Punho do Leopardo": 1 }, { "Outros": 2 }], Sistema: "Agachamento; KD" },
	"Kick Roll": { Tecnica: "Chute", ModVel: 1, ModDano: 2, ModMov: "Um", Vantagens: ["Agachamento"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Capoeira": 1 }, { "Outros": 2 }], Sistema: "Agachamento; rolamento para frente atacando com o pé" },
	"Forward Flip Knee": { Tecnica: "Chute", ModVel: -2, ModDano: 4, ModMov: "Dois", Vantagens: ["Aérea", "Anula Ataque"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Capoeira": 2 }, { "Wu Shu": 2 }, { "Ninjitsu Espanhol": 3 }, { "Ler Drit": 3 }, { "Kung Fu": 3 }, { "Forças Especiais": 3 }, { "Jeet Kune Dô": 3 }, { "Outros": 4 }], Sistema: "Aérea; não esquiva de projétil; somente acerta alvos no mesmo e/ou adjacente hex; o atacante move-se para trás do alvo e rola o dano; se o alvo foi interrompido, perde o ataque" },
	"Great Wall Of China": { Tecnica: "Chute", ModVel: -2, ModDano: "1/1/1", FdV: 2, PR: [{ "Chute": 5 }, "Lightning Leg"], PP: [{ "Wu Shu": 5 }, { "Tae Kwon Dô": 5 }, { "Majestic Crow Kung Fu": 5 }], Sistema: "Três hits, afeta 3 hex adjacentes e consecutivos" },
	"Handstand Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 4, ModMov: -2, Vantagens: ["Anti-Aérea"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Ninjitsu Espanhol": 1 }, { "Forças Especiais": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Soul Power": 1 }, { "Capoeira": 1 }, { "Lucha Libre": 1 }, { "Escorpião": 1 }, { "Outros": 2 }], Sistema: "KD vs. Aérea" },
	"Hurricane Kick": { Tecnica: "Chute", ModVel: 0, ModDano: -1, ModMov: -1, Chi: 1, FdV: 1, Vantagens: ["Aérea", "Área", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, { "Esportes": 3 }], PP: [{ "Karatê Shotokan": 4 }, { "Tae Kwon Dô": 4 }, { "Kung Fu": 5 }, { "Wu Shu": 5 }, { "Jeet Kune Dô": 5 }, { "Elemental (Ar)": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Shan Tsung": 4 }], Sistema: "Linha Reta; acerta todos os hex adjacentes e o mesmo hex, causando dano toda vez que se move; todos os alvos recuam um hex; Aérea" },
	"Lightning Leg": { Tecnica: "Chute", ModVel: -2, ModDano: "1/1/1", FdV: 1, PR: [{ "Chute": 4 }, "Double Hit Kick"], PP: [{ "Wu Shu": 3 }, { "Tae Kwon Dô": 3 }, { "Escorpião": 3 }, { "Thai Kickboxe": 4 }, { "Kung Fu": 4, Exceto: ["Tigre"] }, { "Jeet Kune Dô": 4 }, { "Silat": 4 }, { "Vale-Tudo": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Capoeira": 5 }, { "Forças Especiais": 5 }], Sistema: "Três hits" },
	"Slide Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 3, ModMov: 1, Vantagens: ["Knockdown"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Lucha Libre": 2 }, { "Kabaddi": 2 }, { "Yagli Gures": 2 }, { "Ninjitsu Espanhol": 2 }, { "Ler Drit": 2 }, { "Kickboxe": 2 }, { "Aikidô": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Kalaripayt": 2 }, { "Tae Kwon Dô": 2 }, { "Soul Power": 2 }, { "Krav Maga": 2 }, { "Outros": 3 }], Sistema: "KD a menos que o alvo esteja bloqueando, Agachamento" },
	"Spinning Foot Sweep": { Tecnica: "Chute", ModVel: -2, ModDano: 3, FdV: 1, Vantagens: ["Knockdown", "Agachamento"], PR: [{ "Chute": 2 }, { "Esportes": 1 }, "Foot Sweep"], PP: [{ "Forças Especiais": 1 }, { "Sumô": 1 }, { "Aikidô": 1 }, { "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Escorpião": 1 }, { "Outros": 2 }], Sistema: "Agachamento; KD a menos que o alvo esteja bloqueando" },
	"Stepping Front Kick": { Tecnica: "Chute", ModVel: 0, ModDano: "1/1", ModMov: 1, FdV: 1, Vantagens: ["Knockback"], Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 4 }, "Double Hit Kick"], PP: [{ "Kung Fu": 3 }, { "Jeet Kune Dô": 3 }, { "Silat": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Ler Drit": 4 }, { "Kickboxe": 4 }, { "Wu Shu": 4 }], Sistema: "Dois hits; o atacante se move para o hex do alvo para o 1º dano, forçando-o recuar um hex antes do 2º teste; só pode usar o 2º ataque se estiver a alcance" },
	"Whirlwind Kick": { Tecnica: "Chute", ModVel: -2, ModDano: 0, ModMov: -1, FdV: 2, Vantagens: ["Aérea", "Área", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, { "Esportes": 4 }], PP: [{ "Wu Shu": 4 }, { "Karatê Shotokan": 5 }, { "Tae Kwon Dô": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Karatê Rindoukan": 5 }], Sistema: "Linha Reta; acerta todos os hex adjacentes e o mesmo hex, causando dano toda vez que se move; todos os alvos recuam um hex; Aérea" },
	"Wounded Knee": { Tecnica: "Chute", ModVel: -2, ModDano: 3, ModMov: -1, Vantagens: ["Enfraquece Temp"], PR: [{ "Chute": 3 }], PP: [{ "Thai Kickboxe": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Kickboxe": 2 }, { "Baraqah": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Tae Kwon Dô": 2 }, { "Krav Maga": 2 }, { "Kenjutsu": 2 }, { "Punho do Leopardo": 2 }, { "Outros": 3 }], Sistema: "Alvo tem -2 VEL nos chutes -2 MOV em todas as manobras nos próximos 2 turnos se bem sucedido" },
	"Forward Slide Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 2, ModMov: 0, Vantagens: ["Knockdown"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Ler Drit": 2 }, { "Ninjitsu Espanhol": 3 }, { "Lucha Libre": 3 }], Sistema: "KD a menos que o alvo esteja bloqueando" },
	"Scissor Kick": { Tecnica: "Chute", ModVel: 0, ModDano: "3/3", ModMov: 3, FdV: 1, Vantagens: ["Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump"], PP: [{ "Ler Drit": 3 }, { "Jeet Kune Dô": 3 }, { "Tae Kwon Dô": 3 }, { "Ninjitsu Espanhol": 4 }, { "Wu Shu": 4 }], Sistema: "Dois hits; Aérea" },
	"Tiger Knee": { Tecnica: "Chute", ModVel: 3, ModDano: 2, ModMov: 0, FdV: 2, Vantagens: ["Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Thai Kickboxe": 4 }, { "Vale-Tudo": 4 }, { "Tae Kwon Dô": 4 }, { "Forças Especiais": 5 }, { "Kickboxe": 5 }, { "Jeet Kune Dô": 5 }, { "Tigre": 5 }], Sistema: "KD; Aérea; esquiva de projétil" },
	"Ax Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 4, ModMov: -2, Vantagens: ["Anti-Aérea", "Aérea", "Esquiva de Projétil", "Acerta Agachamento"], Desvantagens: ["Mesmo Hex"], PR: [{ "Chute": 2 }, "Jump"], PP: [{ "Savate": 2 }, { "Tae Kwon Dô": 2 }, { "Karatê Rindoukan": 2 }, { "Forças Especiais": 3 }, { "Kickboxe": 3 }, { "Vale-Tudo": 3 }, { "Kung Fu": 4 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }], Sistema: "Precisa entrar no hex do oponente; KD vs. Aérea; Acerta oponentes em Agachamento; Aérea; esquiva de projétil" },
	"Cartwheel Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 1, ModMov: 2, FdV: 1, Vantagens: ["Knockback"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu": 2 }, { "Wu Shu": 2 }, { "Outros": 3 }], Sistema: "Linha Reta; Dano = Força + Chute + 1 para cada hex que andou; o alvo recua 1 hex" },
	"Heel Stamp": { Tecnica: "Chute", ModVel: 2, ModDano: -4, ModMov: 1, Vantagens: ["Knockback", "Move Depois"], PR: [{ "Chute": 1 }, { "Esportes": 1 }], PP: [{ "Ninjitsu": 1 }, { "Tae Kwon Dô": 1 }, { "Outros": 3 }], Sistema: "O atacante recua 1 hex após o dano, o alvo recua [(Força + Esportes do atacante) - Força do alvo] hex" },
	"Reverse Frontal Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 3, ModMov: -1, Vantagens: ["Ignora Bloqueio"], PR: [{ "Chute": 3 }, "Double Hit Kick"], PP: [{ "Savate": 1 }, { "Kickboxe": 1 }, { "Tae Kwon Dô": 1 }, { "Wu Shu": 2 }, { "Outros": 3 }], Sistema: "Ignora bloqueios" },
	"Forward Backflip Kick": { Tecnica: "Chute", ModVel: 2, ModDano: "1/1", ModMov: "Dois", FdV: 1, Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump", "Backflip Kick"], PP: [{ "Capoeira": 1 }, { "Ninjitsu Espanhol": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Kung Fu": 2 }, { "Forças Especiais": 2 }, { "Outros": 3 }], Sistema: "Dois hits e KD se o atacante interromper um alvo em Aérea" },
	"Bushin Hurricane Kick": { Tecnica: "Chute", ModVel: 1, ModDano: -1, ModMov: "Um", Chi: 1, FdV: 1, Vantagens: ["Impacto Técnico", "Knockdown", "Área", "Knockback"], Sistema: "Todos ao redor são atingidos e empurrados para trás; oponentes no mesmo hex são puxados pelo golpe, podendo ser acertados até um número de vezes igual à Técnica Esportes do usuário; para cada novo ataque, devem ter sofrido dano no ataque anterior; KD no último acerto" },
	"Dankukyaku": { Tecnica: "Chute", ModVel: 0, ModDano: -1, ModMov: -1, FdV: 2, Vantagens: ["Aérea", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Karatê Shotokan": 3 }, { "Tae Kwon Dô": 3 }, { "Karatê Rindoukan": 3 }, { "Forças Especiais": 4 }, { "Kung Fu": 4 }, { "Wu Shu": 4 }, { "Jeet Kune Dô": 4 }, { "Majestic Crow Kung Fu": 4 }], Sistema: "Linha Reta; Aérea; causa dano a cada hex em que entra, e o alvo é jogado 1 hex para trás (knockback); pode seguir um único oponente, acertando-o a cada hex, até gastar o Movimento; o oponente pode Bloquear cada rolamento; os danos múltiplos não se combinam para Dizzy" },
	"Dive Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 2, ModMov: -1, Vantagens: ["Aérea", "Esquiva de Projétil", "Acerta Agachamento"], Desvantagens: ["Mesmo Hex"], PR: [{ "Chute": 2 }, { "Esportes": 2 }, "Jump"], PP: [{ "Tai Chi Chuan": 2 }, { "Karatê Rindoukan": 2 }, { "Kung Fu": 3 }, { "Thai Kickboxe": 3 }, { "Pankration": 3 }, { "Tae Kwon Dô": 3 }, { "Karatê Shotokan": 3 }, { "Wu Shu": 3 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de projétil; termina o ataque no hex do oponente; acerta oponentes em Agachamento" },
	"Power Kick": { Tecnica: "Chute", ModVel: -2, ModDano: 5, ModMov: "Dois", Vantagens: ["Anti-Aérea", "Knockback"], PR: [{ "Chute": 3 }], PP: [{ "Forças Especiais": 3 }, { "Karatê Shotokan": 3 }, { "Karatê Rindoukan": 3 }, { "Tae Kwon Dô": 3 }, { "Kickboxe": 4 }, { "Wu Shu": 4 }, { "Savate": 4 }, { "Outros": 5 }], Sistema: "Empurra a vítima 1 hex para trás; KD vs. Aérea se causar dano" },
	"Soccer Kick": { Tecnica: "Chute", ModVel: -2, ModDano: 4, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Chute": 2 }], PP: [{ "Outros": 2 }], Sistema: "Causa KD se causar dano" },
	"Rhino Horn": { Tecnica: "Chute", ModVel: -1, ModDano: 3, ModMov: 3, FdV: 1, Vantagens: ["Aérea"], PR: [{ "Chute": 4 }, { "Esportes": 3 }], PP: [{ "Capoeira": 3 }, { "Wu Shu": 4 }, { "Kung Fu": 4 }, { "Tae Kwon Dô": 4 }, { "Kickboxe": 4 }, { "Outros": 5 }], Sistema: "Aérea" },
	"Roundabout Kick": { Tecnica: "Chute", ModVel: -2, ModDano: 4, FdV: 1, Vantagens: ["Knockdown", "Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Karatê Shotokan": 2 }, { "Kickboxe": 2 }, { "Savate": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 3 }, { "Outros": 4 }], Sistema: "Acerta oponentes no mesmo hex ou adjacente igual à técnica Chute do lutador; causa KD; Aérea" },
	"Wheel Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 3, ModMov: 1, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump"], PP: [{ "Thai Kickboxe": 3 }, { "Capoeira": 3 }, { "Wu Shu": 3 }, { "Karatê Shotokan": 3 }, { "Karatê Rindoukan": 3 }, { "Jeet Kune Dô": 3 }, { "Kung Fu": 3 }, { "Outros": 4 }], Sistema: "Aérea, esquiva de projétil" },
	"Wind Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 3, ModMov: 2, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil"], Sistema: "Roundhouse voador com giro de corpo; Aérea; esquiva de projétil como o Jump" },
	"Gekiro": { Tecnica: "Chute", ModVel: 1, ModDano: -1, ModMov: "Um", FdV: 2, Alcance: 0, Vantagens: ["Impacto Técnico", "Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 3 }, { "Silat": 3 }, { "Kung Fu": 4 }, { "Karatê Shotokan": 4 }, { "Tae Kwon Dô": 4 }, { "Karatê Rindoukan": 4 }, { "Jiu Jitsu": 4 }, { "Outros": 5 }], Sistema: "Mesmo hex; Hits = Esportes; Causa KD; Aérea; esquiva de projétil como Jump" },
	"Flamingo Stance": { Tecnica: "Chute", ModVel: "Especial", ModDano: "Nenhum", ModMov: "Especial", PR: [{ "Chute": 3 }, { "Esportes": 1 }], PP: [{ "Tae Kwon Dô": 1 }, { "Outros": 2 }], Sistema: "+1 Vel em chutes; Movimento vira Um ou 1/2 (Aéreas)" },
	"Bushin Sempu Kyaku": { Tecnica: "Chute", ModVel: 1, ModDano: -1, ModMov: "Um", Chi: 1, FdV: 1, Vantagens: ["Impacto Técnico", "Knockdown", "Aérea", "Esquiva de Projétil", "Área"], Desvantagens: ["Mesmo Hex"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump", { Ou: [{ "Herança de Clã": 4, Obs: "somente ninjas" }, { Manobra: "Hurricane Kick", Obs: "somente Shotokan" }, { "Elemental": 4, Obs: "somente Elementais" }] }], PP: [{ "Ninjitsu": 4 }, { "Karatê Shotokan": 4 }, { "Elemental (Ar)": 4 }], Sistema: "Tem de entrar no hex. Acerta todos ao redor. Hits = Esportes. Se não causar dano, acaba. KD. Manobra Aérea; esquiva de projétil como Jump." },
	"Take Down": { Tecnica: "Chute", ModVel: "+0", ModDano: 2, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Chute": 3 }], PP: [{ "Tae Kwon Dô": 2 }, { "Ninjitsu": 2 }, { "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Outros": 4 }], Sistema: "Apresamento. KD." },
	"Flying Kick": { Tecnica: "Chute", ModVel: "+0", ModDano: 3, ModMov: 2, FdV: 1, Vantagens: ["Knockdown", "Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 4 }, "Jump"], PP: [{ "Kung Fu": 2, Exceto: ["Tigre", "Louva-a-Deus"] }, { "Jeet Kune Dô": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 4 }, { "Outros": 5 }], Sistema: "Aérea. KD." },
	"Bicycle Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 0, ModMov: 1, FdV: 1, Vantagens: ["Aérea", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, "Flying Kick"], PP: [{ "Kung Fu": 4, Exceto: ["Wudang"] }, { "Wu Shu": 5 }], Sistema: "Linha Reta; causando dano toda vez que entra no hex da vítima; o alvo recua um hex; Aérea" },
	"Somersault Kick": { Tecnica: "Chute", ModVel: -1, ModDano: "2/7", ModMov: "Um", Chi: 1, FdV: 1, Desvantagens: ["Ataque Condicional"], PR: [{ "Chute": 5 }, { "Esportes": 4 }, "Flash Kick"], PP: [{ "Forças Especiais": 2 }, { "Outros": 4 }], Sistema: "Dois hits se não andar" },
	"Slash Kick": { Tecnica: "Chute", ModVel: -1, ModDano: 5, ModMov: 3, Chi: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, { "Foco": 2 }], PP: [{ "Thai Kickboxe": 4 }, { "Outros": 5 }], Sistema: "Linha reta, causa KD" },
	"Shadow Kick": { Tecnica: "Chute", ModVel: 0, ModDano: 4, ModMov: 2, Chi: 1, Vantagens: ["Knockdown"], Desvantagens: ["Não afeta Agachamento"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, { "Foco": 2 }], PP: [{ "Jeet Kune Dô": 3 }, { "Karatê Shotokan": 3 }, { "Wu Shu": 3 }, { "Karatê Rindoukan": 3 }, { "Outros": 5 }], Sistema: "Causa KD. Não afeta agachamento." },
	"Rising Jaguar": { Tecnica: "Chute", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, FdV: 2, Sistema: "Manobra fanmade removida. Muito roubada." },
	"Spin Kick": { Tecnica: "Chute", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", FdV: 1, PC: 2, PR: [{ "Chute": 4 }, "Foot Sweep"], PP: [{ "Ninjitsu": 4 }, { "Capoeira": 4 }, { "Ninjitsu Espanhol": 4 }, { "Wu Shu": 4 }, { "Kung Fu": 5 }, { "Kickboxe": 5 }, { "Forças Especiais": 5 }], Sistema: "Deve ser jogado com um Chute Básico ou Foot Sweep (turno 2 ou 3), adiciona +2 na VEL; pode ser jogado por até 3 turnos consecutivos; se usar Foot Sweep, não pode usar de novo no turno seguinte;" },
	"Sonic Scythe": { Tecnica: "Chute", ModVel: -1, ModDano: 4, ModMov: "Nenhum", Alcance: 2, Chi: 1, PR: [{ "Chute": 4 }, "Flash Kick"], PP: [{ "Forças Especiais": 2 }, { "Ninjitsu": 2 }, { "Kung Fu": 3 }, { "Outros": 4 }], Sistema: "Alcance 2 hexes" },

	//bloqueio
	"Deflecting Punch": { Tecnica: "Soco", ModVel: 2, ModDano: 0, Vantagens: ["Contra Ataque"], PR: [{ "Bloqueio": 3 }, { "Soco": 1 }, "Punch Defense"], PP: [{ "Boxe": 1 }, { "Kung Fu": 1 }, { "Kickboxe": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Jiu Jitsu": 1 }, { "Silat": 1 }, { "Tai Chi Chuan": 1 }, { "Tae Kwon Dô": 1 }, { "Krav Maga": 1 }, { "Vale-Tudo": 1 }, { "Outros": 2 }], Sistema: "Bônus de BLOCK apenas para socos; Após a ABS faça um contra-soco (vs. qualquer ataque)" },
	"Energy Reflection": { Tecnica: "Bloqueio", ModVel: 1, Chi: 1, Vantagens: ["Esquiva de Projétil"], PR: [{ "Bloqueio": 4 }, { "Foco": 4 }, "Missile Reflection"], PP: [{ "Tai Chi Chuan": 2 }, { "Soul Power": 2 }, { "Kenjutsu": 2 }, { "Kabaddi": 3 }, { "Karatê Shotokan": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Jiu Jitsu": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Kalaripayt": 3 }, { "Outros": 4 }], Sistema: "Cada projétil requer 2 sucessos num teste de Raciocínio; 1 Chi por projétil" },
	"Energy Absorption": { Tecnica: "Bloqueio", ModVel: 2, ModDano: "Nenhum", ModMov: "Nenhum", Chi: 1, Vantagens: ["Anula Ataque"], Sistema: "Como Energy Reflection, mas anula o projétil de energia e absorve o Chi nele utilizado; 1 Chi por turno de ativação" },
	"Kick Defense": { Tecnica: "Bloqueio", ModVel: 4, PR: [{ "Bloqueio": 2 }], PP: [{ "Tae Kwon Dô": 0 }, { "Outros": 1 }], Sistema: "ABS+4 vs. Chute; -2 vs. outros" },
	"Maka Wara": { Tecnica: "Bloqueio", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Bloqueio": 4 }], PP: [{ "Kung Fu": 3 }, { "Karatê Shotokan": 3 }, { "Sumô": 3 }, { "Thai Kickboxe": 3 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Pankration": 3 }, { "Silat": 3 }, { "Tae Kwon Dô": 3 }, { "Krav Maga": 3 }, { "Karatê Rindoukan": 3 }, { "Wu Shu": 4 }, { "Jiu Jitsu": 4 }, { "Outros": 5 }], Sistema: "Passiva no bloqueio, causa dano no atacante;" },
	"Missile Reflection": { Tecnica: "Bloqueio", ModVel: 3, ModMov: -1, PR: [{ "Bloqueio": 4 }], PP: [{ "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Kenjutsu": 1 }, { "Outros": 2 }], Sistema: "DES para refletir projétil; armas de arremesso=1 sucesso; flechas=2; armas de fogo=3 e um pedaço de material; balas não podem ser refletidas no atirador" },
	"Punch Defense": { Tecnica: "Bloqueio", ModVel: 4, PR: [{ "Bloqueio": 2 }], PP: [{ "Outros": 1 }], Sistema: "ABS+4 vs. Soco; -2 vs. outros" },
	"San He": { Tecnica: "Bloqueio", ModVel: 2, Chi: 1, PR: [{ "Bloqueio": 3 }, { "Foco": 2 }], PP: [{ "Tai Chi Chuan": 2 }, { "Elemental (Planta)": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3 }, { "Sumô": 3 }, { "Wu Shu": 3 }, { "Ler Drit": 3 }, { "Aikidô": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Kalaripayt": 3 }, { "Soul Power": 3 }, { "Karatê Shotokan": 4 }, { "Kenjutsu": 4 }, { "Karatê Rindoukan": 4 }, { "Majestic Crow Kung Fu": 4 }], Sistema: "BlOCK x2 na ABS; não sofre KD e não pode ser forçado para fora do hex exceto por Apresamentos; o lutador não ganha +2 na VEL no próximo turno" },

	//apresamento
	"Air Suplex": { Tecnica: "Apresamento", ModVel: -1, ModDano: 4, ModMov: 0, Vantagens: ["Knockdown", "Aérea"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 3 }, { "Esportes": 3 }, "Jump", "Suplex"], PP: [{ "Lucha Libre": 1 }, { "Ninjitsu Espanhol": 1 }, { "Kabaddi": 2 }, { "Kalaripayt": 2 }, { "Glimae": 2 }, { "Outros": 3 }], Sistema: "Precisa interromper uma Aérea do oponente; KD; Atacante e alvo terminam no hex da interrupção; Aérea" },
	"Air Throw": { Tecnica: "Apresamento", ModVel: 2, ModDano: 5, ModMov: 0, FdV: 1, Vantagens: ["Knockdown", "Aérea", "Knockback", "Move Depois"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 2 }, { "Esportes": 1 }, "Jump", "Throw"], PP: [{ "Jiu Jitsu": 1 }, { "Vale-Tudo": 1 }, { "Soul Power": 1 }, { "Lucha Libre": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Wu Shu": 2 }, { "Ninjitsu Espanhol": 2 }, { "Aikidô": 2 }, { "Jeet Kune Dô": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Wrestling": 2 }, { "Glimae": 2 }, { "Yagli Gures": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Outros": 3 }], Sistema: "Precisa interromper uma Aérea do oponente; KD; o alvo pode ser arremessado a 3 hex do atacante; atacante termina seu movimento após o ataque; Aérea" },
	"Air Baton Throw": { Tecnica: "Apresamento", ModVel: 2, ModDano: 4, ModMov: -1, FdV: 1, Vantagens: ["Knockdown", "Aérea", "Knockback"], Desvantagens: ["Condição Rara"], PR: [{ "Bastão": 3 }, { "Apresamento": 2 }, { "Esportes": 1 }, "Jump", "Baton Throw"], PP: [{ "Bojutsu": 1 }], Sistema: "Precisa interromper uma Aérea do oponente; KD; o alvo pode ser arremessado a 3 hex do atacante; dano soma o mod. de dano do bastão; não pode se mover após o dano; Aérea" },
	"Arm Wrist Lock": { Tecnica: "Apresamento", ModVel: 0, ModDano: 0, ModMov: "Dois", Vantagens: ["Knockdown", "Sustentado"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 3 }, { "Soco e/ou Chute": 1 }], PP: [{ "Aikidô": 1 }, { "Jiu Jitsu": 1 }, { "Forças Especiais": 2 }, { "Kabaddi": 2 }, { "Krav Maga": 2 }, { "Outros": 3 }], Sistema: "Sustentado. KD. Somente pode ser usado no turno após bloquear soco ou chute e interrompendo o oponente." },
	"Back Breaker": { Tecnica: "Apresamento", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Lucha Libre": 2 }, { "Sanbo": 2 }, { "Jiu Jitsu": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Vale-Tudo": 2 }, { "Glimae": 2 }, { "Yagli Gures": 2 }, { "Kalaripayt": 2 }], Sistema: "KD" },
	"Argentine Back Breaker": { Tecnica: "Apresamento", ModVel: 0, ModDano: "2/0", ModMov: "Dois", FdV: 1, Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 4 }, { "Esportes": 2 }, "Throw"], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Lucha Libre": 3 }, { "Wrestling": 3 }, { "Forças Especiais": 3 }, { "Jiu Jitsu": 4 }, { "Outros": 5 }], Sistema: "Dois hits; Joga o oponente para cima, apara-o no ombro e depois o arremessa no chão a no máximo 3 hex; KD" },
	"Dark Spark": { Tecnica: "Apresamento", ModVel: -2, ModDano: "0/3", ModMov: "Nenhum", Chi: 1, Desvantagens: ["Ataque Condicional"], Sistema: "Dois hits; Prende o alvo com o garrote e o eletrifica: dois testes de dano em sequência, o 1º com Força + Apresamento e o 2º com Inteligência + Cibernético +3; se o 1º não causar dano, o 2º não é rolado; aplica os modificadores de VEL e DAN do Garrote (no 1º dano)" },
	"Back Roll Throw": { Tecnica: "Apresamento", ModVel: -1, ModDano: 4, ModMov: "Um", Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 2 }, { "Chute": 1 }, { "Esportes": 1 }, "Throw"], PP: [{ "Capoeira": 1 }, { "Karatê Shotokan": 1 }, { "Kickboxe": 1 }, { "Wu Shu": 1 }, { "Ninjitsu Espanhol": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Vale-Tudo": 1 }, { "Krav Maga": 1 }, { "Louva-a-Deus": 1 }, { "Outros": 2 }], Sistema: "O alvo é arremessado a FOR + CHUT hex; KD" },
	"Baton Throw": { Tecnica: "Apresamento", ModVel: -3, ModDano: 2, ModMov: "Um", Vantagens: ["Knockdown", "Knockback"], PR: [{ "Bastão": 2 }, { "Apresamento": 1 }], PP: [{ "Bojutsu": 1 }], Sistema: "O alvo é arremessado a (FOR) hex; KD" },
	"Bear Hug": { Tecnica: "Apresamento", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 2 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Glimae": 1 }, { "Yagli Gures": 1 }, { "Híbrido Animal": 2 }, { "Outros": 3 }], Sistema: "Sustentado" },
	"Brain Cracker": { Tecnica: "Soco", ModVel: 0, ModDano: 2, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 2 }, { "Soco": 1 }], PP: [{ "Thai Kickboxe": 1 }, { "Boxe": 1 }, { "Kabaddi": 1 }, { "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Kickboxe": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Kalaripayt": 1 }, { "Krav Maga": 1 }, { "Vale-Tudo": 1 }, { "Outros": 2 }], Sistema: "Sustentado" },
	"Bushin Musou Renge": { Tecnica: "Apresamento", ModVel: -2, ModDano: "4/4/4", ModMov: "Um", Chi: 1, FdV: 1, PR: [{ "Apresamento": 5 }, { "Foco": 4 }, "Ansatsuken", { "Herança de Clã": 5 }], PP: [{ "Ninjitsu": 5 }], Sistema: "Três hits baseado em Soco, Chute ou Apresamento; oponente absorve com Honra" },
	"Choke Throw": { Tecnica: "Apresamento", ModVel: -1, ModDano: 2, ModMov: 0, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Ninjitsu Espanhol": 1 }, { "Krav Maga": 1 }, { "Lua": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Kalaripayt": 2 }, { "Outros": 3 }], Sistema: "Pode interromper oponente em pé ou em Aérea; atacante e alvo terminam no mesmo hex; KD" },
	"Block And Grab": { Tecnica: "Apresamento", ModVel: 3, ModDano: 2, ModMov: "Um", FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Bloqueio": 2 }, "Throw"], PP: [{ "Aikidô": 2 }, { "Wrestling": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Karatê Shotokan": 2 }, { "Karatê Rindoukan": 2 }, { "Tai Chi Chuan": 2 }, { "Outros": 3 }], Sistema: "Bloqueio normal (adiciona Bloqueio na ABS e evita KD); após sofrer o dano, se não ficar Dizzy, agarra o membro do oponente e pode seguir com Throw usando estes modificadores (só então gasta FdV e aplica o dano); só contra Soco e Chute; Esportes e Foco são bloqueados mas não contra-atacados; Apresamento não é bloqueado; não funciona contra manobras agachadas" },
	"Clinch": { Tecnica: "Apresamento", ModVel: 2, ModDano: 0, ModMov: "Um", Vantagens: ["Anula Ataque"], PR: [{ "Apresamento": 1 }], PP: [{ "Outros": 1 }], Sistema: "Não causa dano real, apenas anula manobra do oponente se agarrar. +1 Vel em apresamentos no próximo turno." },
	"Daikyou Burning": { Tecnica: "Soco", ModVel: 0, ModDano: -1, ModMov: "Um/-2", FdV: 2, Vantagens: ["Knockdown", "Impacto Dinâmico"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 4 }, { "Esportes": 4 }, "Pile Driver"], PP: [{ "Ninjitsu": 4 }, { "Outros": 5 }], Sistema: "Só contra vítima em Knockdown ou Atordoada; entra no hex da vítima e a arrasta com o 2º modificador de Movimento; rola o dano a cada hex arrastado; dano calculado com Soco (punhos ou arma); KD no final" },
	"Disengage": { Tecnica: "Apresamento", ModVel: 1, ModMov: -2, PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Ninjitsu": 1 }, { "Jiu Jitsu": 1 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Ninjitsu Espanhol": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Glimae": 2 }, { "Krav Maga": 2 }, { "Yagli Gures": 2 }, { "Lucha Libre": 2 }, { "Tai Chi Chuan": 3 }, { "Outros": 4 }], Sistema: "Jogado quando estiver preso em Sustentado; o lutador pode fazer um 2º teste para sair do apresamento (Destreza vs. Força do atacante)" },
	"Dislocate Limb": { Tecnica: "Apresamento", ModVel: -1, ModDano: 1, ModMov: 1, PR: [{ "Apresamento": 3 }, { "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu": 2 }, { "Baraqah": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Luta-Livre Nativo Americana": 3 }, { "Sanbo": 3 }, { "Kabaddi": 3 }, { "Forças Especiais": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Wrestling": 3 }, { "Vale-Tudo": 3 }, { "Kalaripayt": 3 }, { "Krav Maga": 3 }, { "Garça Azul": 3 }, { "Chin Na": 2 }], Sistema: "O alvo tem -3 VEL para todas as Manobras; Socos do alvo tem também -2 no DAN. Alvo pode recolocar o braço no lugar, perdendo um turno." },
	"Displacement": { Tecnica: "Soco", ModVel: 2, ModDano: -1, ModMov: 1, FdV: 1, Vantagens: ["Anula Ataque"], Desvantagens: ["Ataque Condicional"], PR: [{ "Esportes": 2 }, { "Bloqueio": 2 }, { "Soco": 1 }], PP: [{ "Savate": 2 }, { "Ninjitsu Espanhol": 3 }, { "Wu Shu": 4 }, { "Punho Bêbado": 2 }], Sistema: "Precisa interromper um ataque; o lutador move-se para um dos lados esquivando do ataque e deve mover-se para o alvo à alcance de seu contra-soco" },
	"Elemental Rage": { Tecnica: "Apresamento", ModVel: 0, ModDano: 3, ModMov: "Um", Chi: 1, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Foco": 3 }, { Ou: [{ "Elemental (Qualquer)": 2 }, "Shock Treatment"] }], PP: [{ "Outros": 3 }], Sistema: "Dano igual a Inteligência + Apresamento +3; se causar dano, KD; ignora Grappling Defense" },
	"Eye Rake": { Tecnica: "Apresamento", ModVel: -2, ModDano: -3, ModMov: 0, Vantagens: ["Atordoa"], Desvantagens: ["Perde Honra"], PR: [{ "Apresamento": 1 }, { "Soco": 1 }], PP: [{ "Ninjitsu": 1 }, { "Lua": 1 }, { "Krav Maga": 1 }, { "Híbrido Animal": 1 }, { "Chin Na": 1 }, { "Outros": 2 }], Sistema: "Se funcionar, alvo deve rolar Percepção + Luta às Cegas, se falhar estará Dizzy no próximo turno; -1 Honra; em torneios -1 Glória também" },
	"Face Slam": { Tecnica: "Apresamento", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Força": 4 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sumô": 2 }, { "Sanbo": 3 }, { "Kalaripayt": 3 }, { "Jiu Jitsu": 3 }, { "Outros": 5 }], Sistema: "KD" },
	"Flying Tackle": { Tecnica: "Apresamento", ModVel: -1, ModDano: 0, ModMov: 2, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Outros": 2 }], Sistema: "Atacante e alvo sofrem KD se nenhum dano for causado; ambos voam por 2 hex a partir do hex do oponente; +2 VEL na próxima manobra se ela for um Apresamento" },
	"Grappling Defense": { Tecnica: "Apresamento", ModVel: 4, ModMov: -1, PR: [{ "Apresamento": 4 }], PP: [{ "Jiu Jitsu": 2 }, { "Vale-Tudo": 2 }, { "Luta-Livre Nativo Americana": 3 }, { "Sanbo": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Pankration": 3 }, { "Tai Chi Chuan": 3 }, { "Wrestling": 3 }, { "Glimae": 3 }, { "Lucha Libre": 3 }, { "Krav Maga": 3 }, { "Yagli Gures": 3 }, { "Ler Drit": 4 }, { "Kung Fu": 4, Exceto: ["Macaco"] }, { "Jeet Kune Dô": 4 }, { "Silat": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sistema: "Adiciona a técnica APRE ao VIG para absorver Apresamentos" },
	"Hair Throw": { Tecnica: "Apresamento", ModVel: -2, ModDano: 5, ModMov: "Dois", Vantagens: ["Knockdown", "Knockback", "Move Depois"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Throw"], PP: [{ "Kung Fu": 2, Exceto: ["Dragão", "Garça Branca"] }, { "Forças Especiais": 2 }, { "Jiu Jitsu": 2 }, { "Silat": 2 }, { "Vale-Tudo": 2 }, { "Soul Power": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Outros": 3 }], Sistema: "Deve entrar no hex do alvo e atravessá-lo; o alvo é jogado (FOR do atacante) hex na linha do movimento; KD" },
	"Head Bite": { Tecnica: "Apresamento", ModVel: 1, ModDano: 3, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 2 }], PP: [{ "Boxe": 1 }, { "Híbrido Animal": 1 }, { "Capoeira": 2 }, { "Sanbo": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Outros": 3 }], Sistema: "Sustentado" },
	"Head Butt Grab Attack": { Tecnica: "Soco", ModVel: -1, ModDano: 4, ModMov: "Um", PR: [{ "Apresamento": 2 }, "Head Butt"], PP: [{ "Boxe": 2 }, { "Sanbo": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sumô": 2 }, { "Forças Especiais": 3 }, { "Outros": 4 }], Sistema: "Apresamento; -2 Vel no próx. turno do oponente se causar dano" },
	"Head Butt Hold": { Tecnica: "Soco", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 2 }, "Head Butt"], PP: [{ "Boxe": 2 }, { "Kabaddi": 2 }, { "Sumô": 2 }, { "Thai Kickboxe": 2 }, { "Kalaripayt": 2 }, { "Glimae": 2 }, { "Soul Power": 2 }, { "Outros": 3 }], Sistema: "Sustentado" },
	"Improved Pin": { Tecnica: "Apresamento", ModVel: 0, ModDano: 2, ModMov: 1, FdV: 1, Alcance: 1, Vantagens: ["Sustentado"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Pin"], PP: [{ "Aikidô": 2 }, { "Baraqah": 2 }, { "Jiu Jitsu": 2 }, { "Lua": 2 }, { "Wrestling": 2 }, { "Lucha Libre": 2 }, { "Krav Maga": 2 }, { "Yagli Gures": 2 }, { "Forças Especiais": 3 }, { "Kung Fu": 3, Exceto: ["Serpente"] }, { "Pankration": 3 }, { "Silat": 3 }, { "Tai Chi Chuan": 3 }, { "Wu Shu": 3 }, { "Kalaripayt": 3 }, { "Wudang": 2 }, { "Outros": 4 }], Sistema: "Sustentado; atinge mesmo hex ou adjacente; turnos subsequentes DAN +1 e MOV Dois; o atacante ganha +3 FOR para sustentar mas precisa causar 2 dano ao invés de 1" },
	"Iron Claw": { Tecnica: "Apresamento", ModVel: -1, ModDano: 4, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 5 }], PP: [{ "Sanbo": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Wrestling": 4 }, { "Krav Maga": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Ler Drit": 5 }, { "Serpente": 4 }], Sistema: "Sustentado" },
	"Jaw Spin": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 5, Chi: 1, Desvantagens: ["Ataque Condicional"], PR: [{ "Apresamento": 4 }, { "Esportes": 3 }, "Tearing Bite"], PP: [{ "Híbrido Animal": 3 }], Sistema: "Precisa sofrer um ataque mais lento antes de executar esta manobra" },
	"Knee Basher": { Tecnica: "Chute", ModVel: -1, ModDano: 4, ModMov: "Um", Vantagens: ["Knockdown", "Sustentado", "Knockback"], PR: [{ "Apresamento": 2 }, { "Chute": 1 }], PP: [{ "Thai Kickboxe": 2 }, { "Capoeira": 2 }, { "Forças Especiais": 2 }, { "Sumô": 2 }, { "Kickboxe": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Lucha Libre": 2 }, { "Tae Kwon Dô": 2 }, { "Vale-Tudo": 2 }, { "Outros": 3 }], Sistema: "Sustentado; uma vez que o alvo é arremessado, ele é considerado KD" },
	"Power Bomb": { Tecnica: "Apresamento", ModVel: 0, ModDano: 6, ModMov: "Um", FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 4 }, "Back Breaker"], PP: [{ "Wrestling": 4 }, { "Sanbo": 4 }, { "Forças Especiais": 5 }], Sistema: "KD, vítima quica a até 2 hex de distância; o atacante escolhe a direção" },
	"Neck Choke": { Tecnica: "Apresamento", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 3 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Forças Especiais": 1 }, { "Jiu Jitsu": 1 }, { "Wrestling": 1 }, { "Vale-Tudo": 1 }, { "Karatê Rindoukan": 1 }, { "Bojutsu": 1 }, { "Sojutsu": 1 }, { "Sanbo": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Lucha Libre": 2 }, { "Outros": 3 }], Sistema: "Sustentado" },
	"Pile Driver": { Tecnica: "Apresamento", ModVel: -2, ModDano: 4, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 1 }], PP: [{ "Sanbo": 2 }, { "Jiu Jitsu": 2 }, { "Forças Especiais": 3 }, { "Wrestling": 3 }, { "Yagli Gures": 3 }, { "Lucha Libre": 3 }, { "Outros": 4 }], Sistema: "KD" },
	"Pin": { Tecnica: "Apresamento", ModVel: -1, ModDano: 2, ModMov: 1, FdV: 1, Vantagens: ["Knockdown", "Sustentado"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 2 }], PP: [{ "Aikidô": 2 }, { "Jiu Jitsu": 2 }, { "Lua": 2 }, { "Wrestling": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Lucha Libre": 2 }, { "Krav Maga": 2 }, { "Yagli Gures": 2 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Kung Fu": 3, Exceto: ["Garça Azul"] }, { "Karatê Shotokan": 3 }, { "Silat": 3 }, { "Wu Shu": 3 }, { "Kalaripayt": 3 }, { "Karatê Rindoukan": 3 }, { "Forças Especiais": 4 }, { "Wudang": 2 }, { "Outros": 5 }], Sistema: "Sustentado; o alvo precisa estar KD ou Dizzy; turnos subsequentes DAN +0 e MOV Zero; o atacante ganha +3 FOR para sustentar mas precisa causar 2 dano ao invés de 1" },
	"Push Body": { Tecnica: "Apresamento", ModVel: 1, ModMov: "Um", Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 2 }], PP: [{ "Aikidô": 1 }, { "Kabaddi": 1 }, { "Sumô": 1 }, { "Outros": 2 }], Sistema: "arremessa FOR + APR hexes e causa KD" },
	"Ripping Bite": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 1, ModMov: "Um", FdV: 1, Vantagens: ["Enfraquece Perm"], PR: [{ "Apresamento": 3 }, { Manobra: "Bite", Obs: "Manobra Básica de Híbrido Animal" }], PP: [{ "Híbrido Animal": 2 }], Sistema: "Alvo tem -1 FOR e DES pelo resto do combate; pode ser usado várias vezes no mesmo alvo" },
	"Sean Tackle": { Tecnica: "Apresamento", ModVel: 1, ModDano: 3, ModMov: 2, FdV: 2, Vantagens: ["Knockdown", "Knockback"], Sistema: "KD e empurra um hex para trás" },
	"Siberian Bear Crusher": { Tecnica: "Apresamento", ModVel: 0, ModDano: 3, ModMov: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Back Breaker"], PP: [{ "Sanbo": 5 }], Sistema: "KD; Aérea enquanto estiver sendo executado (após o movimento)" },
	"Siberian Suplex": { Tecnica: "Apresamento", ModVel: 0, ModDano: "2/2", ModMov: "Dois", FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Apresamento": 4 }, { "Esportes": 2 }, "Suplex"], PP: [{ "Sanbo": 3 }, { "Glimae": 4 }], Sistema: "KD; considere um Suplex feito imediatamente após outro num mesmo alvo numa mesma direção (Dois hits, mas move 1 hex depois)" },
	"Sleeper": { Tecnica: "Apresamento", ModVel: -1, ModDano: 2, ModMov: "Um", FdV: 1, Vantagens: ["Sustentado", "Atordoa"], Desvantagens: ["Condição Rara"], PR: [{ "Apresamento": 3 }], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Krav Maga": 3 }, { "Karatê Rindoukan": 3 }, { "Aikidô": 4 }, { "Jiu Jitsu": 4 }, { "Ninjitsu": 4 }, { "Sumô": 4 }, { "Forças Especiais": 4 }, { "Chin Na": 3 }, { "Outros": 5 }], Sistema: "Sustentado; se o apresamento for mantido por 3 turnos o alvo é Dizzy" },
	"Soul Throw": { Tecnica: "Foco", ModVel: 0, ModDano: 4, ModMov: "Dois", Chi: 1, FdV: 1, Vantagens: ["Knockdown", "Knockback", "Move Depois"], PR: ["Throw", "Psychic Vise"], PP: [{ "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Tai Chi Chuan": 2 }, { "Soul Power": 2 }, { "Baraqah": 3 }, { "Silat": 3 }, { "Outros": 4 }], Sistema: "Como Hair Throw: atravessa o hex do oponente e o arremessa; dano contra a Inteligência do alvo, em Força de Vontade em vez de Saúde; KD se houver ao menos 1 sucesso; Dizzy se o alvo perder mais FdV que sua Inteligência" },
	"Spinning Pile Driver": { Tecnica: "Apresamento", ModVel: -2, ModDano: 7, ModMov: "Dois", FdV: 2, Vantagens: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Apresamento": 4 }, { "Esportes": 3 }, "Jump", "Pile Driver"], PP: [{ "Lucha Libre": 3 }, { "Wrestling": 3 }, { "Yagli Gures": 3 }, { "Jiu Jitsu": 3 }, { "Sanbo": 4 }, { "Luta-Livre Nativo Americana": 5 }], Sistema: "KD; o alvo cai a 3 hex após o impacto; Aérea enquanto estiver sendo executado (após o movimento); esquiva de projétil enquanto estiver sendo executado" },
	"Stomach Pump": { Tecnica: "Apresamento", ModVel: 0, ModDano: 4, ModMov: "Um", Vantagens: ["Sustentado"], PR: [{ "Apresamento": 4 }, { "Soco": 2 }], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Jiu Jitsu": 3 }, { "Pankration": 3 }, { "Wrestling": 3 }, { "Vale-Tudo": 3 }, { "Maculelê": 3 }, { "Glimae": 3 }, { "Lucha Libre": 3 }], Sistema: "Sustentado" },
	"Storm Hammer": { Tecnica: "Apresamento", ModVel: -2, ModDano: 7, ModMov: "Um", Vantagens: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Apresamento": 5 }, { "Esportes": 3 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 5 }, { "Wrestling": 5 }], Sistema: "KD; atacante e alvo terminam a 3 hex do hex do ataque; Aérea enquanto estiver sendo executado (após o movimento inicial); esquiva de projétil enquanto estiver sendo executado" },
	"Suplex": { Tecnica: "Apresamento", ModVel: 0, ModDano: 2, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 1 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Forças Especiais": 1 }, { "Ninjitsu Espanhol": 1 }, { "Jiu Jitsu": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Vale-Tudo": 1 }, { "Kalaripayt": 1 }, { "Glimae": 1 }, { "Lucha Libre": 1 }, { "Yagli Gures": 1 }, { "Outros": 2 }], Sistema: "KD; o alvo cai no hex adjacente" },
	"Tearing Bite": { Tecnica: "Híbrido Animal", ModVel: 1, ModDano: 4, ModMov: "Um", Chi: 1, Vantagens: ["Knockback"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }, { Manobra: "Bite", Obs: "Manobra Básica de Híbrido Animal" }], PP: [{ "Híbrido Animal": 2 }], Sistema: "O dano é causado quando o alvo é arremessado a (FOR -1) hex na direção em que veio o ataque" },
	"Thigh Press": { Tecnica: "Apresamento", ModVel: -1, ModDano: 4, ModMov: "Um", Vantagens: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Lucha Libre": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Wrestling": 2 }, { "Vale-Tudo": 2 }, { "Outros": 3 }], Sistema: "KD; o alvo termina no hex inicial da atacante; se ambos começaram no mesmo hex o atacante escolhe o hex adjacente em que o alvo cai" },
	"Throw": { Tecnica: "Apresamento", ModVel: -2, ModDano: 2, ModMov: "Um", Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 1 }], PP: [{ "Jiu Jitsu": 0 }, { "Vale-Tudo": 0 }, { "Outros": 1 }], Sistema: "O alvo é arremessado a (FOR) hex; KD" },
	"Tornado Throw": { Tecnica: "Apresamento", ModVel: 0, ModDano: 6, ModMov: "Um", FdV: 1, Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 5 }, { "Esportes": 3 }, "Throw"], PP: [{ "Aikidô": 4 }, { "Jiu Jitsu": 4 }, { "Vale-Tudo": 4 }, { "Forças Especiais": 5 }], Sistema: "KD, arremessa em qualquer hex adjacente" },
	"Rising Storm Crow": { Tecnica: "Apresamento", ModVel: -3, ModDano: "Especial", ModMov: 2, FdV: 1, Vantagens: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 3 }, { "Esportes": 3 }, "Throw"], PP: [{ "Majestic Crow Kung Fu": 4 }, { "Kung Fu": 5 }], Sistema: "Precisa se mover por pelo menos 2 hex para entrar no hex do alvo; 2 hits, o 1º de FOR -3 e o 2º de 2x FOR; o dano combina para atordoar; o alvo sofre KD e é arremessado na direção do movimento a (FOR do atacante) hex, mesmo se não sofrer dano" },

	//Esportes
	"Air Smash": { Tecnica: "Esportes", ModVel: -1, ModDano: 4, ModMov: -1, Alcance: 0, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 1 }, "Jump"], PP: [{ "Sumô": 1 }, { "Lucha Libre": 1 }, { "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Krav Maga": 1 }, { "Yagli Gures": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Outros": 2 }], Sistema: "Aérea; esquiva de projétil; Linha Reta; o atacante termina o movimento no hex do alvo" },
	"Beast Roll": { Tecnica: "Esportes", ModVel: 0, ModDano: 3, ModMov: -2, FdV: 1, Alcance: 0, Vantagens: ["Aérea", "Esquiva de Projétil", "Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ "Esportes": 5 }, "Rolling Attack", "Vertical Rolling Attack"], PP: [{ "Capoeira": 2 }], Sistema: "Aérea; esquiva de projétil;Linha Reta; 1º ataque move-se para trás, então reverte a direção para o 2º ataque; o atacante termina 2 hex na frente do 2º alvo; precisa entrar no hex de ambos os alvos; mov +2 para segundo ataque" },
	"Cannon Drill": { Tecnica: "Esportes", ModVel: 2, ModDano: 2, ModMov: 2, FdV: 1, PR: [{ "Esportes": 5 }], PP: [{ "Forças Especiais": 4 }, { "Kabaddi": 5 }, { "Wu Shu": 5 }, { "Kalaripayt": 5 }, { "Majestic Crow Kung Fu": 5 }], Sistema: "linha reta" },
	"Charge": { Tecnica: "Esportes", ModVel: -2, ModDano: 3, ModMov: 1, Sistema: "Linha reta; o touro corre de cabeça baixa e termina o movimento no hex do alvo. Exclusiva do touro Diablo." },
	"Diving Hawk": { Tecnica: "Esportes", ModVel: 0, ModDano: 5, ModMov: 2, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, { "Foco": 1 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 4 }, { "Ninjitsu Espanhol": 4 }], Sistema: "Aérea; esquiva de projétil" },
	"Drunken Monkey Roll": { Tecnica: "Esportes", ModVel: 3, ModMov: 2, Vantagens: ["Esquiva de Projétil", "Agachamento"], PR: [{ "Esportes": 2 }], PP: [{ "Kung Fu": 1 }, { "Jeet Kune Dô": 1 }, { "Yagli Gures": 1 }, { "Capoeira": 2 }, { "Wu Shu": 2 }, { "Aikidô": 2 }, { "Silat": 2 }, { "Baraqah": 2 }, { "Vale-Tudo": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Híbrido Animal": 2 }, { "Outros": 3 }], Sistema: "Agachamento; esquiva de projétil" },
	"Flying Body Spear": { Tecnica: "Esportes", ModVel: 0, ModDano: 3, ModMov: 1, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Kabaddi": 2 }, { "Kalaripayt": 2 }, { "Lucha Libre": 2 }, { "Ler Drit": 3 }, { "Thai Kickboxe": 3 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de projétil; Linha Reta" },
	"Flying Head Butt": { Tecnica: "Esportes", ModVel: 0, ModDano: 4, ModMov: 3, FdV: 1, Vantagens: ["Aérea"], PR: [{ "Esportes": 3 }, "Head Butt", "Jump"], PP: [{ "Sumô": 2 }, { "Wrestling": 2 }, { "Lucha Libre": 2 }, { "Outros": 3 }], Sistema: "Aérea; Linha Reta" },
	"Flying Heel Stomp": { Tecnica: "Esportes", ModVel: 0, ModDano: 1, ModMov: 2, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil", "Move Depois"], PR: [{ "Esportes": 3 }, { "Chute": 2 }, "Jump"], PP: [{ "Ninjitsu Espanhol": 3 }, { "Ler Drit": 3 }, { "Wu Shu": 3 }, { "Pankration": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de projétil; Linha Reta; o atacante pode fazer o ataque a qualquer momento e continuar o movimento" },
	"Multiple Stomp": { Tecnica: "Esportes", ModVel: -1, ModDano: "0/0/0", ModMov: -1, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil", "Acerta Agachamento"], PR: [{ "Esportes": 4 }, "Flying Heel Stomp"], PP: [{ "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 3 }, { "Outros": 4 }], Sistema: "Três hits; Aérea; Linha Reta; dano rolado três vezes; esquiva de projétil como Jump; oponente em manobra de agachamento ainda é atingido pelo último chute" },
	"Jump": { Tecnica: "Esportes", ModVel: 3, ModMov: 0, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 1 }], PP: [{ "Outros": 1 }], Sistema: "Aérea; Esquiva de projétil (Des + Esp vs. Foco); combina com chutes e socos básicos (use a VEL, DAN e MOV da manobra)" },
	"Double Jump": { Tecnica: "Esportes", ModVel: 3, ModMov: "+Foco", Chi: 1, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, { "Foco": 3 }, "Jump"], PP: [{ "Wu Shu": 1 }, { "Kung Fu": 1 }, { "Ninjitsu": 1 }, { "Baraqah": 1 }, { "Sojutsu": 1 }, { "Outros": 2 }], Sistema: "Similar ao Jump: aérea, combina com básicas e esquiva de projétil (dificuldade 7 para o projétil acertar no teste de Foco); nunca é interrupção (abort); esquiva de Flying Fireball com dificuldade normal (6); Movimento = Esportes + Foco; salta 1 metro por ponto de Esportes + Foco" },
	"Ducking Blow": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: -1, Vantagens: ["Esquiva de Projétil"], PR: [{ "Esportes": 3 }], PP: [{ "Boxe": 1 }, { "Outros": 2 }], Sistema: "Jogada com soco básico ou Power Uppercut, mantendo os modificadores dela, com -1 MOV e movimento em linha reta; esquiva de projétil como Jump, mas não é Aérea nem Agachamento" },
	"Jumping Shoulder Butt": { Tecnica: "Esportes", ModVel: 0, ModDano: 3, ModMov: -1, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 2 }, "Jump"], PP: [{ "Boxe": 1 }, { "Sumô": 1 }, { "Thai Kickboxe": 1 }, { "Garça Branca": 1 }, { "Outros": 2 }], Sistema: "Aérea; esquiva de projétil" },
	"Kippup": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, Vantagens: ["Knockdown"], PR: [{ "Esportes": 2 }], PP: [{ "Outros": 1 }], Sistema: "Passiva; o lutador sofre apenas -1 VEL após sofrer KD" },
	"Rolling Attack": { Tecnica: "Esportes", ModVel: 0, ModDano: 3, ModMov: 4, FdV: 1, Alcance: 0, Vantagens: ["Aérea", "Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ "Esportes": 3 }], PP: [{ "Capoeira": 3 }, { "Wu Shu": 3 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sistema: "Aérea; Linha Reta; o atacante termina o movimento 2 hex na frente do alvo; precisa entrar no hex do alvo" },
	"Thunderstrike": { Tecnica: "Esportes", ModVel: 0, ModDano: 5, ModMov: -1, Alcance: 0, Vantagens: ["Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ "Esportes": 2 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Pankration": 1 }, { "Garça Branca": 1 }], Sistema: "Precisa entrar no hex do alvo; Complete o movimento após o dano" },
	"Vertical Rolling Attack": { Tecnica: "Esportes", ModVel: 0, ModDano: 3, ModMov: 0, FdV: 1, Alcance: 0, Vantagens: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Capoeira": 2 }, { "Wu Shu": 2 }, { "Outros": 4 }], Sistema: "Aérea; esquiva de projétil; KD vs. Aérea" },
	"Wall Spring": { Tecnica: "Esportes", ModVel: 2, ModMov: 0, Vantagens: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 1 }, { "Ninjitsu Espanhol": 1 }, { "Jeet Kune Dô": 1 }, { "Tae Kwon Dô": 1 }, { "Lucha Libre": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Bojutsu": 1 }, { "Serpente": 1 }, { "Outros": 2 }], Sistema: "Aérea; esquiva de projétil; o lutador pode pular em um obstáculo com +0 MOV, quando quica na direção oposta com +2; pode ser combinado com chutes e socos básicos (use o modificador de MOV do Wall Spring)" },
	"Backflip": { Tecnica: "Esportes", ModVel: 3, ModMov: 2, FdV: 1, PR: [{ "Esportes": 3 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu Espanhol": 2 }, { "Wu Shu": 2 }, { "Jeet Kune Dô": 2 }, { "Soul Power": 3 }, { "Macaco": 2 }, { "Outros": 4 }], Sistema: "Linha Reta; o lutador não pode ser atingido enquanto usa esta manobra, somente antes ou depois" },
	"Flying Punch": { Tecnica: "Esportes", ModVel: -2, ModDano: 2, ModMov: 5, FdV: 1, Vantagens: ["Aérea", "Ignora Vigor"], Desvantagens: ["Perde Honra", "Mesmo Hex"], PR: [{ "Esportes": 4 }, { "Soco": 2 }, { "Foco": 3 }, "Jump"], PP: [{ "Ler Drit": 3 }], Sistema: "Aérea; o atacante precisa mover 2 hex para trás do alvo e voltar para atingi-lo, reduz a metade (arredondado para baixo) o Vigor efetivo do alvo; -1 Honra por uso; não há perda de Honra ou Vigor se o ataque for frontal" },
	"Light Feet": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Esportes": 4 }, "Jump"], PP: [{ "Lucha Libre": 3 }, { "Ninjitsu Espanhol": 3 }, { "Jeet Kune Dô": 3 }, { "Lua": 3 }, { "Glimae": 3 }, { "Tae Kwon Dô": 4 }, { "Kenjutsu": 4 }, { "Jiu Jitsu": 4 }, { "Vale-Tudo": 4 }, { "Outros": 5 }], Sistema: "+1 MOV passivo para todas manobras; pode gastar 1 FdV opcional para virar +3 MOV neste turno" },
	"Tumbling Attack": { Tecnica: "Esportes", ModVel: -1, ModDano: -1, ModMov: 0, FdV: 1, Alcance: 0, Vantagens: ["Agachamento", "Impacto Dinâmico", "Knockback", "Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ "Esportes": 3 }, "Backflip"], PP: [{ "Capoeira": 3 }, { "Ninjitsu Espanhol": 3 }, { "Escorpião": 3 }, { "Outros": 5 }], Sistema: "Agachamento; Linha Reta; precisa entrar no hex do alvo; após o dano o alvo recua 1 hex; role o dano para cada hex que entrar e continue se movendo" },
	"Dragons Tail": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 5, ModMov: -2, Vantagens: ["Anti-Aérea", "Knockback"], PR: [{ "Esportes": 4 }, "Upper Tail Strike"], PP: [{ "Híbrido Animal": 3 }], Sistema: "KD vs. Aérea; oponentes em pé recuam 1 hex" },
	"Esquives": { Tecnica: "Esportes", ModVel: 2, ModMov: "Dois", PR: [{ "Esportes": 2 }, { "Bloqueio": 1 }], PP: [{ "Savate": 2 }, { "Kenjutsu": 2 }, { "Boxe": 2 }, { "Aikidô": 2 }, { "Lucha Libre": 2 }, { "Sojutsu": 2 }, { "Macaco": 2 }, { "Punho Bêbado": 2 }, { "Outros": 3 }], Sistema: "Manobra de Interrupção, evita o ataque se for mais rápido" },
	"Pounce": { Tecnica: "Híbrido Animal", ModVel: -1, ModDano: 2, ModMov: 4, FdV: 1, Vantagens: ["Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Híbrido Animal": 2 }], Sistema: "Aérea; esquiva de projétil; KD; ambos os lutadores terminam no mesmo hex" },
	"Tail Sweep": { Tecnica: "Esportes", ModVel: -1, ModDano: 1, Vantagens: ["Knockdown", "Agachamento", "Área"], PR: [{ "Esportes": 1 }, "Upper Tail Strike"], PP: [{ "Híbrido Animal": 2 }], Sistema: "KD; Agachamento; atinge todos os hex adjacentes" },
	"Typhoon Tail": { Tecnica: "Esportes", ModVel: -2, ModDano: 5, ModMov: 1, Chi: 1, FdV: 1, Vantagens: ["Aérea", "Esquiva de Projétil", "Área", "Knockback"], PR: [{ "Esportes": 3 }, "Tail Sweep", "Jump"], PP: [{ "Híbrido Animal": 3 }], Sistema: "Aérea; não pode ser atingido por projétil enquanto executa esta manobra; o oponente no hex alvo sofre +5 DAN e é jogado 1 hex para trás; todos os lutadores nos hex adjacentes sofrem +2 DAN e são jogados 1 hex para trás" },
	"Upper Tail Strike": { Tecnica: "Esportes", ModVel: 1, ModDano: 2, ModMov: 1, Vantagens: ["Anti-Aérea"], PR: [{ "Esportes": 3 }], PP: [{ "Híbrido Animal": 3 }], Sistema: "KD vs. Aérea" },
	"Breakfall": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Esportes": 1 }], PP: [{ "Jiu Jitsu": 0 }, { "Aikidô": 1 }, { "Capoeira": 1 }, { "Wrestling": 1 }, { "Pankration": 1 }, { "Tai Chi Chuan": 1 }, { "Glimae": 1 }, { "Krav Maga": 1 }, { "Lucha Libre": 1 }, { "Outros": 2 }], Sistema: "Rola DES + ESP quando sofrer Throw e outras projeções para reduzir dano" },
	"Ground Fighting": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Esportes": 4 }], PP: [{ "Pankration": 2 }, { "Jiu Jitsu": 2 }, { "Sanbo": 3 }, { "Wrestling": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Lucha Libre": 3 }, { "Yagli Gures": 3 }, { "Forças Especiais": 4 }, { "Wudang": 2 }], Sistema: "Após sofrer KD o lutador continua a lutar no chão; não pode usar Manobras Aéreas ou manobras que precisem estar de pé (Narrador decide); sem esta manobra os ataques feitos no chão terão -3 na VEL e DAN; ataques contra quem estiver usando esta manobra terão -2 na VEL e DAN, exceto Manobras de Agachamento e ataques rasteiros" },
	"Web Spin": { Tecnica: "Esportes", ModVel: 1, ModDano: 0, ModMov: 3, Chi: 1, FdV: 1, PR: [{ "Esportes": 5 }, { "Foco": 2 }], PP: [{ "Wu Shu": 4 }, { "Outros": 5 }], Sistema: "Absorve com Raciocínio. Causa Dizzy, sem dano real." },
	"Hyper Tackle": { Tecnica: "Esportes", ModVel: -1, ModDano: 4, ModMov: 1, FdV: 1, Alcance: 0, Vantagens: ["Knockdown"], Desvantagens: ["Mesmo Hex"], PR: [{ "Esportes": 3 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Lucha Libre": 2 }, { "Wrestling": 3 }, { "Sanbo": 3 }, { "Sumô": 3 }, { "Krav Maga": 3 }, { "Pankration": 3 }, { "Kalaripayt": 3 }, { "Outros": 4 }], Sistema: "Linha reta. Tem de entrar no hex. Acerta todos até o fim do movimento. -1 Mov por cada impacto. KD. Crítico cancela." },
	"Spin": { Tecnica: "Esportes", ModVel: 1, ModDano: "-1/-1/-1", ModMov: "Nenhum", Chi: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Esportes": 3 }, { "Foco": 3 }, { "Elemental (Ar)": 3 }], PP: [{ "Elemental (Ar)": 4 }], Sistema: "Causa KD; até Três hits;" },
	"Elemental Explosion": { Tecnica: "Esportes", ModVel: 0, ModDano: "-1/-1", ModMov: -2, Chi: 1, Vantagens: ["Knockdown"], PR: [{ "Esportes": 2 }, { Ou: [{ "Foco": 2 }, { "Paranormal": 2 }] }], PP: [{ "Ninjitsu": 2 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sistema: "Dois hits; Acerta duas vezes: o 1º com o corpo (Força + Esportes - 1) e o 2º com a energia (Inteligência + Foco - 1); KD se o 2º acerto causar dano; pode ser usada sem gastar Chi, mas causa apenas o 1º acerto" },
	"Shishiruirui": { Tecnica: "Esportes", ModVel: -1, ModDano: -1, ModMov: -1, FdV: 1, Vantagens: ["Knockdown", "Aérea", "Knockback"], Desvantagens: ["Condição Rara"], PR: [{ "Esportes": 5 }, "Air Smash"], PP: [{ "Kung Fu": 5 }], Sistema: "Aérea e tem de interromper aérea; Bate e empurra em linha reta; Causa KD no final" },
	"Empty Step": { Tecnica: "Esportes", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Esportes": 4 }], PP: [{ "Ninjitsu": 1 }, { "Tai Chi Chuan": 2 }, { "Outros": 3 }], Sistema: "Passiva. Lutador pode atravessar hexes ocupados ou parcialmente bloqueados durante seu movimento." },

	//Foco
	"Acid Breath": { Tecnica: "Foco", ModVel: -2, ModDano: 3, DanoPC: "3/0/-3", ModMov: -1, Chi: 1, Alcance: "Vigor", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Planta)": 3 }] }], PP: [{ "Elemental (Planta)": 3 }, { "Outros": 4 }], Sistema: "linha de visão; causa +3 DAN imediatamente; no fim do próximo, caso o ácido não seja removido, role agora com +0, e no fim de 2 turnos de espera com -3" },
	"Acid Puke": { Tecnica: "Foco", ModVel: -2, ModDano: 4, DanoPC: "4/2/0", ModMov: "Nenhum", Chi: 2, Alcance: "Um", PR: ["Acid Breath", { Ou: [{ "Foco": 4 }, { "Elemental (Planta)": 4 }] }], PP: [{ "Elemental (Planta)": 3 }, { "Outros": 4 }], Sistema: "causa +4 DAN imediatamente; no fim do próximo, caso o ácido não seja removido, role agora com +2, e no fim de 2 turnos de espera com +0" },
	"Chi Kun Healing": { Tecnica: "Foco", ModVel: -1, ModMov: -1, Chi: 1, Vantagens: ["Cura"], PR: [{ "Foco": 4 }], PP: [{ "Tai Chi Chuan": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Palma de Ferro", "Shan Tsung", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Aikidô": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Kalaripayt": 3 }, { "Kenjutsu": 3 }, { "Soul Power": 3 }, { "Luta-Livre Nativo Americana": 4 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }, { "Thai Kickboxe": 4 }, { "Jeet Kune Dô": 4 }, { "Jiu Jitsu": 4 }, { "Tae Kwon Dô": 4 }, { "Glimae": 4 }, { "Karatê Rindoukan": 4 }, { "Majestic Crow Kung Fu": 4 }], Sistema: "Restaura 1 Saúde/ponto de Chi, até um máximo de (Foco do lutador) por turno; pode ser usado em outros no mesmo hex" },
	"Cobra Charm": { Tecnica: "Foco", ModVel: -1, ModMov: -1, Chi: 1, Alcance: "Três", Desvantagens: ["Ataque Condicional"], PR: [{ "Foco": 2 }], PP: [{ "Kabaddi": 2 }, { "Glimae": 2 }, { "Paranormal": 2 }, { "Ler Drit": 3 }, { "Soul Power": 3 }, { "Híbrido Animal": 3 }, { "Outros": 4 }], Sistema: "precisa olhar nos olhos do alvo; atacante precisa vencer uma disputa de Raciocínio + Mistérios para encantar o alvo; o alvo pode quebrar o controle vencendo um teste de Inteligência como em um Sustentado; o encantador só pode usar manobras de movimento sem se afastar mais de 3 hex e pode dar comandos simples para o alvo" },
	"Dream Cancel": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 2, FdV: 1, PR: [{ "Foco": 2 }], PP: [{ "Outros": 1 }], Sistema: "Pode ser comprada várias vezes; cada compra encadeia dois combos (C1 para C2) e todas usam uma única carta; após executar o C1 inteiro, baixa a carta junto da primeira do C2 e paga 1 FdV: a primeira manobra do C2 ganha +2 Vel como parte do combo; se ambos forem Dizzy, o dano dos dois combos soma para atordoar; no máximo dois combos; se o C2 for executado até o fim, o usuário fica Dizzy no turno seguinte e ganha 1 Glória temporária" },
	"Extendible Limbs": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Foco": 4 }], PP: [{ "Kabaddi": 4 }, { "Kalaripayt": 4 }, { "Silat": 5 }, { "Serpente": 4 }], Sistema: "Combinado com socos e chutes básicos para adicionar 1 hex de Alcance/Foco; Oponentes podem atingir qualquer parte do membro estendido" },
	"Final Wave": { Tecnica: "Foco", ModVel: -2, ModDano: 5, ModMov: "Nenhum", Chi: 2, Alcance: "Três", Vantagens: ["Knockdown", "Área"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Magma ou Fogo)": 5 }, { "Paranormal": 5 }] }, { Ou: ["Fireball", "Sonic Boom"] }], PP: [{ "Elemental": 4 }, { "Paranormal": 4 }, { "Soul Power": 4 }, { "Outros": 5 }], Sistema: "Área circular de 3 hex de raio, centrada no próprio lutador ou num hex à frente a até 3 hex; atinge aliados e inimigos, menos o próprio lutador; KD se causar dano; -1 de dano por hex de distância do centro (+5 a +3)" },
	"Fireball": { Tecnica: "Foco", ModVel: -2, ModDano: 2, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 3 }], PP: [{ "Aikidô": 3 }, { "Karatê Shotokan": 3 }, { "Soul Power": 3 }, { "Kabaddi": 3 }, { "Paranormal": 3 }, { "Elemental (Magma)": 3 }, { "Thai Kickboxe": 4 }, { "Kung Fu": 4, Exceto: ["Chin Na", "Kenpo", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Wu Shu": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Ler Drit": 4 }, { "Elemental (Trevas)": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sistema: "Linha de visão. Projétil." },
	"Flying Fireball": { Tecnica: "Foco", ModVel: -2, ModDano: 2, ModMov: 0, Chi: 1, FdV: 1, Alcance: "Raciocinio+Foco", Vantagens: ["Anti-Esquiva", "Aérea", "Esquiva de Projétil"], PR: [{ "Foco": 4 }, "Fireball", "Jump"], PP: [{ "Karatê Shotokan": 2 }, { "Wu Shu": 2 }, { "Tae Kwon Dô": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Palma de Ferro", "Kenpo", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Soul Power": 3 }], Sistema: "linha de visão; Não pode ser esquivada com Jump; Aérea (houserule), esquiva de projétil como Jump" },
	"Ghost Form": { Tecnica: "Foco", ModVel: 1, ModMov: 0, Chi: 2, PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Vapor)": 5 }] }], PP: [{ "Elemental (Vapor)": 4 }, { "Kabaddi": 5 }, { "Luta-Livre Nativo Americana": 5 }, { "Aikidô": 5 }, { "Baraqah": 5 }, { "Lua": 5 }, { "Tai Chi Chuan": 5 }, { "Soul Power": 5 }], Sistema: "2 Chi 1º turno e 1 Chi nos turnos subsequentes; o lutador fica insubstancial" },
	"Ice Blast": { Tecnica: "Foco", ModVel: -2, ModDano: 3, Chi: 2, Alcance: "Raciocinio+Foco", Vantagens: ["Atordoa"], PR: [{ Ou: [{ "Foco": 3 }, [{ "Foco": 2 }, { "Elemental (Gelo)": 2 }]] }], PP: [{ "Elemental (Gelo)": 3 }, { "Glimae": 3 }, { "Outros": 4 }], Sistema: "linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR (teste no final de cada turno)" },
	"Improved Ice Blast": { Tecnica: "Foco", ModVel: -1, ModDano: 5, Chi: 2, Alcance: "Raciocinio+Foco", PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Gelo)": 5 }] }, "Ice Blast"], PP: [{ "Glimae": 4 }, { "Kabaddi": 4 }, { "Kung Fu": 4, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Elemental (Gelo)": 4 }, { "Outros": 5 }], Sistema: "linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 6 sucessos em um teste prolongado de FOR (teste no final de cada turno)" },
	"Aurora Thunder": { Tecnica: "Foco", ModVel: -2, ModDano: "2/2", ModMov: "Nenhum", Chi: 2, Alcance: "Raciocinio+Foco", PR: ["Ice Blast"], PP: [{ "Elemental (Gelo)": 4 }], Sistema: "Dois hits; funciona como o Ice Blast (linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR), mas o dano é rolado duas vezes" },
	"Aurora Execution": { Tecnica: "Foco", ModVel: -2, ModDano: 3, ModMov: "Nenhum", Chi: 2, Alcance: "Foco", Vantagens: ["Área", "Atordoa"], PR: [{ "Foco": 4 }, "Aurora Thunder"], PP: [{ "Elemental (Gelo)": 4 }], Sistema: "Raio em linha reta de Foco hexágonos que, como o Yoga Flame, ocupa os hexes durante o turno; atinge todos na linha; quem sofrer dano sofre os efeitos do Ice Blast" },
	"Improved Fireball": { Tecnica: "Foco", ModVel: -1, ModDano: 4, Chi: 1, Alcance: "Raciocinio+Foco", Vantagens: ["Knockdown"], PR: [{ "Foco": 5 }, "Fireball"], PP: [{ "Karatê Shotokan": 3 }, { "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Kenpo", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Wu Shu": 5 }, { "Silat": 5 }, { "Soul Power": 5 }, { "Majestic Crow Kung Fu": 5 }], Sistema: "Linha de visão, KD, projétil" },
	"Shinkuu Hadouken": { Tecnica: "Foco", ModVel: -2, ModDano: 5, ModMov: "Nenhum", Chi: 2, Alcance: "Raciocinio+Foco", Vantagens: ["Knockdown", "Área"], PR: [{ "Foco": 6 }, "Improved Fireball"], PP: [{ "Karatê Shotokan": 2 }], Sistema: "Projétil; linha de visão; atinge todos numa linha reta de Raciocínio + Foco hex; KD em quem sofrer dano sem estar bloqueando; para no primeiro alvo que bloquear ou obstáculo; não pode ser refletida com Energy Reflection, só desviada" },
	"Inferno Strike": { Tecnica: "Foco", ModVel: -2, ModDano: 4, Chi: 2, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 5 }, { Ou: ["Improved Fireball", { "Elemental (Magma)": 5 }] }], PP: [{ "Karatê Shotokan": 5 }, { "Kabaddi": 5 }, { "Elemental (Magma)": 5 }, { "Dragão": 5 }], Sistema: "hex linha de visão; afeta o hex alvo e todos os adjacentes" },
	"Mind Reading": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 4 }, "Telepathy"], PP: [{ "Ler Drit": 3 }, { "Kabaddi": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Glimae": 3 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sistema: "usuário declara o alvo de Mind Reading e precisa vencer uma disputa de FV Permanente; se conseguir, o usuário pode ver 2 cartas de combate do alvo, uma deve ser jogada no próximo turno; as cartas devem ser mostradas entre os turnos" },
	"Musical Accompaniment": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Foco": 2 }], PP: [{ "Capoeira": 1 }, { "Lua": 1 }, { "Kalaripayt": 1 }, { "Maculelê": 1 }, { "Lucha Libre": 1 }, { "Outros": 2 }], Sistema: "Se sua música estiver tocando, ganha +1VEL, DAN ou MOV em cada turno" },
	"Regeneration": { Tecnica: "Foco", ModVel: 0, Chi: 1, Vantagens: ["Cura"], PR: [{ "Foco": 3 }], PP: [{ "Kabaddi": 1 }, { "Baraqah": 1 }, { "Kalaripayt": 1 }, { "Soul Power": 1 }, { "Kung Fu": 2, Exceto: ["Shan Tsung", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Luta-Livre Nativo Americana": 2 }, { "Ler Drit": 2 }, { "Aikidô": 2 }, { "Lua": 2 }, { "Silat": 2 }, { "Glimae": 2 }, { "Híbrido Animal": 2 }, { "Outros": 3 }], Sistema: "Recupera 1 Saúde por Chi, até o máximo de Foco por turno" },
	"Repeating Fireball": { Tecnica: "Foco", ModVel: -2, ModDano: 0, Chi: 2, Alcance: "Raciocinio+Foco", Vantagens: ["Impacto Técnico"], PR: [{ "Foco": 5 }, "Fireball"], PP: [{ "Sub-Elemental (Magma)": 3 }, { "Outros": 4 }], Sistema: "linha de visão; produz uma Fireball por ponto de Foco; pode atingir diferentes inimigos; alvos que tentam esquivar de vários ataques devem testar para cada ataque separado" },
	"Shock Treatment": { Tecnica: "Foco", ModVel: 0, ModDano: 7, Chi: 2, Vantagens: ["Knockdown", "Área"], PR: [{ Ou: [{ "Foco": 3 }, [{ "Foco": 2 }, { "Elemental (Eletricidade)": 4 }]] }], PP: [{ "Elemental (Eletricidade)": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sistema: "Afeta todos adjacentes; KD a menos que bloqueiem;" },
	"Lightning Bolt": { Tecnica: "Foco", ModVel: -2, ModDano: 3, ModMov: "Nenhum", Chi: 1, Alcance: "Percepcao+Foco", Vantagens: ["Ignora Bloqueio"], PR: [{ Ou: [{ "Foco": 4 }, { "Elemental (Eletricidade)": 4 }] }, "Shock Treatment"], PP: [{ "Outros": 2 }], Sistema: "Raio que cai do céu no hex do oponente: precisa enxergá-lo, mas não precisa de Linha de Visão; alcance Foco + Percepção; não pode ser bloqueado, só esquivado; se o oponente for mais rápido e interromper, o raio cai no local anunciado sem causar dano" },
	"Sonic Boom": { Tecnica: "Foco", ModVel: -3, ModDano: 4, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Ar ou Eletricidade)": 3 }] }], PP: [{ "Silat": 3 }, { "Elemental (Ar ou Eletricidade)": 3 }, { "Outros": 4 }], Sistema: "linha de visão" },
	"Sonic Barrage": { Tecnica: "Foco", ModVel: -3, ModDano: 2, ModMov: "Nenhum", Chi: 2, Alcance: "Raciocinio+Foco", Vantagens: ["Impacto Técnico"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Ar)": 5 }] }, "Sonic Boom", "Power Up"], PP: [{ "Outros": 4 }], Sistema: "Projétil; linha de visão; dispara (Foco - 1) Sonic Booms, que podem mirar oponentes diferentes; quem esquivar testa para cada um" },
	"Stunning Shout": { Tecnica: "Foco", ModVel: 2, ModMov: -2, Chi: 1, Vantagens: ["Anula Ataque"], PR: [{ "Foco": 2 }], PP: [{ "Karatê Shotokan": 2 }, { "Sumô": 2 }, { "Silat": 2 }, { "Tae Kwon Dô": 2 }, { "Soul Power": 2 }, { "Kenjutsu": 2 }, { "Ler Drit": 3 }, { "Aikidô": 3 }, { "Tai Chi Chuan": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Outros": 4 }], Sistema: "Afeta um alvo ou, a critério do Narrador, um grupo de pequeno; o atacante deve vencer uma disputa de FV Permanente; se o alvo não agiu neste turno, perderá sua ação; se já agiu, terá um redutor na VEL igual a diferença de que perdeu a disputa" },
	"Telepathy": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 0, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Luz, Planta ou Trevas)": 3 }] }], PP: [{ "Paranormal": 1 }, { "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Aikidô": 2 }, { "Baraqah": 2 }, { "Tai Chi Chuan": 2 }, { "Glimae": 2 }, { "Soul Power": 2 }, { "Elemental (Luz, Planta ou Trevas)": 2 }, { "Outros": 3 }], Sistema: "personagem pode ligar (Foco) pessoas em comunicação telepática, para poderem conversar mentalmente" },
	"Thunderclap": { Tecnica: "Foco", ModVel: 0, ModDano: -3, ModMov: "Nenhum", Chi: 1, Alcance: "Três", PR: [{ "Foco": 3 }, { "Soco": 1 }], PP: [{ "Luta-Livre Nativo Americana": 4 }, { "Palma de Ferro": 4 }], Sistema: "Área: atinge todos a até 3 hex do lutador" },
	"Toughskin": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 2, PR: [{ Ou: [{ "Foco": 2 }, { "Elemental (Terra, Gelo ou Planta)": 2 }] }], PP: [{ "Sumô": 2 }, { "Pankration": 2 }, { "Elemental (Terra, Gelo ou Planta)": 2 }, { "Glimae": 2 }, { "Híbrido Animal": 2 }, { "Thai Kickboxe": 3 }, { "Jiu Jitsu": 3 }, { "Lua": 3 }, { "Vale-Tudo": 3 }, { "Krav Maga": 3 }, { "Outros": 4 }], Sistema: "Passiva; +2 ABS neste turno" },
	"Yoga Flame": { Tecnica: "Foco", ModVel: -2, ModDano: 7, ModMov: "Um", Chi: 2, Alcance: "Dois", Vantagens: ["Área"], PR: [{ "Foco": 4 }, "Fireball"], PP: [{ "Kabaddi": 3 }, { "Silat": 3 }, { "Punho Bêbado": 3 }], Sistema: "Afeta todos no hex adjacente e nos 3 posteriores a este; a chama dura até o fim do turno" },
	"Yoga Teleport": { Tecnica: "Foco", ModVel: 3, ModMov: "Especial", Chi: 2, PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Luz)": 5 }] }], PP: [{ "Kabaddi": 5 }, { "Soul Power": 5 }, { "Elemental (Luz)": 5 }, { "Ler Drit": 5 }, { "Paranormal": 5 }], Sistema: "O personagem desaparece, reaparecendo a qualquer momento do turno em qualquer lugar que esteja a (Inteligência + Foco) hex da posição original" },
	"Zen No Mind": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, FdV: 1, PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Luz)": 3 }] }], PP: [{ "Tai Chi Chuan": 2 }, { "Kung Fu": 3, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Thai Kickboxe": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Soul Power": 3 }, { "Elemental (Luz)": 3 }, { "Outros": 4 }], Sistema: "Personagem seleciona 3 cartas, no final do turno escolhe uma delas para jogar" },
	"Blind": { Tecnica: "Foco", ModVel: 0, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Elemental (Luz, Eletricidade ou Trevas)": 3 }, { "Kabaddi": 5 }], Sistema: "atacante rola Inteligência+Foco VS. Vigor+Mistérios do alvo; Se ganhat, alvo é cegado; todo turno alvo rola Inteligência VS. Inteligência do atacante; Se vencer, escapa" },
	"Mind Control": { Tecnica: "Foco", ModVel: -3, Chi: 2, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 5 }, "Mind Reading", "Psychic Vise"], PP: [{ "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }, { "Paranormal": 5 }], Sistema: "alvo não pode ter mais FV; atacante precisa vencer uma disputa de Inteligência contra o alvo; a duração depende do nº de sucessos: 1 = 10 turnos, 2 = 1 hora, 3 = 1 dia, 4 = 1 semana, 5 = 1 mês; alvos controlados ordenados a agir contra seu código moral ou seu instinto de sobrevivência podem resistir ao comando se passarem num teste de Honra Permanente vs. FV do controlador; não afeta alvo com Honra Permanente em 10" },
	"Psycho Crusher": { Tecnica: "Foco", ModVel: -1, ModDano: 5, ModMov: 6, Chi: 2, Vantagens: ["Knockdown", "Knockback", "Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ "Foco": 5 }, { "Esportes": 3 }, "Psychokinetic Channeling"], PP: [{ "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }], Sistema: "O atacante pode mudar a direção, mantendo o mesmo plano, no meio do movimento, para atingir vários alvos; precisa entrar no hex do alvo; alvos que não estejam bloqueando sofrem +5 DAN, KD e caem em um hex adjacente (alvo escolhe), só podem ser atingidos uma vez; quem estiver bloqueando recua 1 hex (na direção do movimento) e sofre 1 dado de dano (Manobra termina se resultar em falha crítica), alvo pode ser atacado 5 vezes antes do atacante passar para trás dele e continuar seu movimento" },
	"Psychic Rage": { Tecnica: "Foco", ModVel: -2, Chi: 1, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Elemental (Trevas)": 3 }, { "Paranormal": 3 }], Sistema: "atacante precisa vencer uma disputa de FV; se bem sucedido, o alvo só poderá usar Fierce, Roundhouse e suas Manobras Especiais que causem maior dano enquanto estiver em fúria; pode atacar amigos e aliados; entre os turnos o alvo pode tentar vencer uma disputa de FV vs. Manipulação do controlador para libertar-se; o alvo perde Honra pelas ações feitas sobre efeito do Psychic Rage" },
	"Awakening Blood": { Tecnica: "Foco", ModVel: 1, ModDano: "Nenhum", ModMov: "Nenhum", Chi: 1, Alcance: "Raciocinio+Foco", Desvantagens: ["Ataque Condicional"], Sistema: "Só pode ser usada em um portador do Sangue de Orochi; usa as regras do Psychic Rage, mas o alvo sofre os efeitos do sangue despertado em vez dos efeitos do Psychic Rage; em pessoas normais, causa os mesmos efeitos do Psychic Rage" },
	"Psychic Vise": { Tecnica: "Foco", ModVel: 0, ModDano: 0, Chi: 1, FdV: 1, Alcance: "Raciocinio+Foco", Vantagens: ["Ignora Bloqueio", "Enfraquece Temp"], PR: [{ "Foco": 4 }], PP: [{ "Ler Drit": 4 }, { "Soul Power": 4 }, { "Elemental (Trevas)": 4 }, { "Paranormal": 4 }, { "Kabaddi": 5 }], Sistema: "O alvo absorve com Inteligência ao invés de Vigor, ignorando Bloqueios; o dano é retirado da FV do alvo e este terá um redutor na VEL no próximo turno igual ao dano; se o dano exceder a Inteligência do alvo, ele estará Dizzy;" },
	"Brain Mulch": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", ModMov: "Nenhum", Chi: 1, Sistema: "Canto em área: atinge todos que puderem ouvir. Cada alvo testa Força de Vontade para resistir; quem falhar sofre 3 dados de dano. Custa 1 Chi por turno de canto." },
	"Psycho Shield": { Tecnica: "Foco", ModVel: 2, ModDano: "Nenhum", ModMov: "Nenhum", Chi: 1, PR: ["Telekinesis"], PP: [{ "Ler Drit": 1 }, { "Baraqah": 1 }, { "Soul Power": 1 }, { "Elemental (Luz ou Trevas)": 1 }, { "Paranormal": 1 }, { "Outros": 2 }], Sistema: "Como Bloqueio, mas ABS = VIG + Foco/Paranormal + 2; vale contra Apresamentos; não é Interrupção; +2 Vel na próxima manobra; dois turnos seguidos: maior velocidade automática, pagando o Chi; proteger outra pessoa adjacente: 1 FdV" },
	"Psychokinetic Channeling": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 2, PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Soul Power": 3 }, { "Elemental (Luz, Trevas ou Eletricidade)": 3 }, { "Paranormal": 3 }, { "Aikidô": 4 }, { "Baraqah": 4 }, { "Silat": 4 }, { "Vale-Tudo": 4 }, { "Palma de Ferro": 3 }, { "Mão de Veneno": 3 }, { "Outros": 5 }], Sistema: "Passiva com socos e chutes básicos; +2 DANO no turno" },
	"Air Blast": { Tecnica: "Foco", ModVel: -1, ModDano: 3, Chi: 1, Alcance: "Inteligencia+Elemental", PR: [{ "Foco": 2 }, { "Elemental (Ar ou Vapor)": 2 }, { Ou: [{ "Soco": 1 }, { "Espada": 2, Obs: "ver descrição" }] }], PP: [{ "Elemental (Ar ou Vapor)": 3 }, { "Kenjutsu": 3 }], Sistema: "linha de visão; alvo precisa passar em um teste de Percepção + Luta às Cegas para perceber e interromper este ataque" },
	"Balance": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Foco": 4 }], PP: [{ "Ninjitsu": 2 }, { "Wu Shu": 2 }, { "Tai Chi Chuan": 2 }, { "Sojutsu": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Baraqah": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Karatê Shotokan": 4 }, { "Capoeira": 4 }, { "Karatê Rindoukan": 4 }], Sistema: "O lutador ganha +1 MOV para Manobra Aérea; automático" },
	"Deaths Visage": { Tecnica: "Foco", ModVel: 1, Chi: 1, PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Trevas)": 3 }] }], PP: [{ "Ninjitsu": 3 }, { "Elemental (Trevas)": 3 }], Sistema: "Todos no alcance de visão precisam vencer uma disputa de FdV vs. Manipulação + Foco do atacante ou irão para o mais longe possível do atacante; vítimas podem tentar novamente no final de cada turno; dura 3 turnos a menos que seja quebrado" },
	"Drain": { Tecnica: "Foco", ModVel: -1, ModDano: "Especial", ModMov: -1, Chi: 1, PR: [{ "Foco": 2 }, { "Elemental": 2 }], PP: [{ "Elemental (Água)": 3 }], Sistema: "Testemunhas precisam passar num teste de Percepção + Mistérios para perceber (e tentar esquivar) do projétil; a vítima perde 1 de Saúde e terá -1 VEL e MOV no próximo turno" },
	"Drench": { Tecnica: "Soco", ModVel: -1, ModDano: 2, ModMov: -2, Chi: 1, Alcance: "Inteligencia+Foco", PR: [{ "Foco": 2 }, { "Elemental": 2 }, { "Soco": 1 }], PP: [{ "Elemental (Água)": 2 }], Sistema: "" },
	"Elemental Skin": { Tecnica: "Foco", ModVel: -2, ModDano: "Especial", ModMov: "Especial", Chi: 1, FdV: 1, Vantagens: ["Knockdown"], PR: [{ "Foco": 2 }, { "Elemental (Qualquer)": 4 }], PP: [{ "Elemental (Qualquer)": 5 }], Sistema: "Funciona por (Foco) turnos; efeito varia de acordo com o tipo; Fogo = atacantes sofrem dano (Foco), como em Maka Wara, técnicas de Soco, Chute e Apresamento do elemental ganham +1 DAN; Água = qualquer dano sofrido é reduzido de 1; Ar = Aérea causam -2 DAN, dano de projétil é reduzido de 1; Terra = Socos e Chutes contra o elemental causam -2 DAN, não pode ser arremessado e nem afetado por KD" },
	"Elemental Stride": { Tecnica: "Foco", ModVel: 1, ModMov: "Especial", Chi: 1, PR: [{ "Foco": 2 }, { "Elemental (Qualquer)": 5 }], PP: [{ "Elemental (Qualquer)": 4 }], Sistema: "O lutador pode desaparecer dentro do seu elemento e então reaparecer em outro hex com seu elemento a qualquer momento como Yoga Teleport; fora de combate, custa 1 Chi por hora, o elemental pode mover-se invisível no seu elemento à (Vigor + Foco) em milhas p/ hora" },
	"Entrancing Cobra": { Tecnica: "Foco", ModVel: 2, ModMov: -1, Chi: 1, PR: [{ "Foco": 2 }], PP: [{ "Ninjitsu": 4 }, { "Serpente": 4 }], Sistema: "O atacante precisa vencer uma disputa de Destreza + Foco vs. Raciocínio + Mistérios do alvo; se bem sucedido o alvo será Dizzy no próximo turno" },
	"Envelop": { Tecnica: "Foco", ModVel: -2, ModDano: 1, ModMov: -2, Chi: 1, Alcance: "Foco", Vantagens: ["Sustentado"], PR: [{ "Foco": 2 }, { "Apresamento": 2 }, { "Elemental": 3 }, "Drench"], PP: [{ "Elemental (Água)": 3 }], Sistema: "linha de visão; Sustentado, usa Foco ao invés de Apresamento para duração máxima; a vítima precisa passar num teste de Vigor todo turno para não ser Dizzy; a vítima pode agir normalmente mas terá -2 MOV enquanto estiver presa; se a linha de visão for obstruída, o apresamento acaba; se 2 lutadores estiverem no mesmo hex, o ataque afetará ambos; +1 DAN no 1º turno e -1 nos demais" },
	"Fire Strike": { Tecnica: "Foco", ModVel: -1, ModDano: 3, Chi: 1, Alcance: "Foco", Vantagens: ["Área"], PR: [{ "Foco": 2 }, { "Elemental (Fogo ou Magma)": 3 }, "Flaming Fist"], PP: [{ "Elemental (Fogo ou Magma)": 3 }], Sistema: "linha de visão; afeta todos (Foco) hex ao longo da linha; dura até o fim do turno" },
	"Flaming Fist": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 3, PR: [{ "Foco": 1 }, { "Soco": 1 }, { "Elemental (Fogo ou Magma)": 2 }], PP: [{ "Elemental (Fogo ou Magma)": 2 }], Sistema: "Jogado com qualquer Soco Básico; adiciona +3 DAN" },
	"Freeze Strike": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 2, PC: 2, PR: ["Ice Blast"], PP: [{ "Elemental (Gelo)": 4 }, { "Glimae": 4 }, { "Outros": 5 }], Sistema: "Jogado com qualquer Soco, Chute ou Apresamento Básico; adiciona +2 DAN; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR (teste no final de cada turno)" },
	"Flight": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Buff: false, Chi: 1, PC: 1, Desvantagens: ["Concentração"], PR: [{ "Foco": 2 }, { "Esportes": 1 }, { "Elemental (Ar)": 3 }], PP: [{ "Elemental (Ar)": 2 }, { "Outros": 3 }], Sistema: "Requer 1 turno de concentração, no qual o lutador só poderá bloquear; nos turnos seguintes o lutador estará flutuando, todas as manobras terão +1 VEL and MOV = Vigor, só pode ser atingido por Manobras Aérea e ataques de projétil; fora de combate, custa 1 chi/hora de vôo de (Foco + Destreza) x 10 milhas p/ hora" },
	"Heal": { Tecnica: "Foco", ModVel: -1, ModMov: -1, Chi: 1, Vantagens: ["Cura"], PR: [{ "Foco": 3 }, { "Elemental": 3 }], PP: [{ "Elemental (Qualquer)": 4 }], Sistema: "O usuário pode curar-se ou a alguém no mesmo hex a 1 Chi por Saúde; também pode purificar um elemento por 1 Chi/5 cm³" },
	"Heat Wave": { Tecnica: "Foco", ModVel: 0, ModDano: 2, ModMov: 0, Chi: 1, Alcance: "Raciocínio+Foco", Vantagens: ["Ignora Bloqueio"], Desvantagens: ["Dano Dizzy"], PR: [{ "Foco": 2 }, { "Elemental (Fogo ou Vapor)": 3 }], PP: [{ "Elemental (Fogo ou Vapor)": 3 }], Sistema: "Ignora bloqueio; pode ser esquivado como um projétil; dano conta somente para atordoar" },
	"Leech": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", Chi: 1, Vantagens: ["Cura"], Desvantagens: ["Condição Rara"], PR: [{ "Foco": 3 }, { "Apresamento": 2 }], PP: [{ "Kabaddi": 3 }, { "Ninjitsu": 3 }, { "Lua": 3 }, { "Soul Power": 3 }, { "Kung Fu": 4, Exceto: ["Dragão", "Kenjutsu", "Sojutsu", "Bojutsu"] }], Sistema: "Atacante deve prender o alvo em um Sustentado antes; atacante pode passar 1 Saúde do alvo para si por ponto de Chi gasto, máximo de (Foco) pontos por turno; atacante não pode ter mais Saúde que o máximo" },
	"Lightness": { Tecnica: "Foco", ModVel: 1, ModDano: "Nenhum", ModMov: 1, Alcance: "Raciocínio+Foco", Chi: 1, PR: [{ "Foco": 3 }, { "Esportes": 2 }, { "Elemental": 3 }, "Flight"], PP: [{ "Elemental (Ar)": 3 }], Sistema: "Pode ser usado no elemental ou outro alvo; o alvo ganha +2 VEL e +3 MOV para todas as manobras acrescidas por Jump; dura (Foco) turnos" },
	"Pit": { Tecnica: "Foco", ModVel: -1, ModDano: 1, ModMov: -1, Chi: 1, Alcance: "Raciocínio+Foco", Desvantagens: ["Ataque Condicional"], PR: [{ "Foco": 3 }, { "Elemental": 3 }, "Wall"], PP: [{ "Elemental (Terra)": 3 }], Sistema: "Cria no hex alvo um buraco com (5 + Foco) pés de profundidade; lutadores no buraco sofrem o dano pela queda no fim do turno e devem gastar o próximo turno subindo (Movimento com -4 VEL); o atacante precisa estar em contato com a terra; buracos são permanentes após criados; -1 Glória se usado em arena" },
	"Pool": { Tecnica: "Foco", ModVel: 1, ModMov: -2, PR: [{ "Foco": 2 }, { "Elemental": 4 }], PP: [{ "Elemental (Água)": 2 }], Sistema: "Adquire imunidade a ataques físicos e a habilidade de escoar por frestas, etc.; alguns ataques de Foco podem afetar o lutador (Narrador decide)" },
	"Tiger Attack": { Tecnica: "Foco", ModVel: 0, ModDano: 3, ModMov: 2, Chi: 1, Vantagens: ["Agachamento", "Esquiva de Projétil"], Sistema: "O lutador se converte em um projétil de chi e se lança contra o oponente; Agachamento; esquiva de projétil como o Jump" },
	"Push": { Tecnica: "Foco", ModVel: -2, ModDano: 1, Chi: 1, Alcance: "Três", Vantagens: ["Anti-Aérea", "Área", "Knockback"], PR: [{ "Foco": 3 }, { "Elemental": 3 }, "Air Blast"], PP: [{ "Elemental (Ar)": 4 }], Sistema: "Afeta 3 hex a frente e (Foco) hex de lado; todos os lutadores na área são atingidos; todos recuam 1 hex por ponto de dano sofrido; KD vs. Aérea" },
	"Sakki": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Foco": 5 }], PP: [{ "Ninjitsu": 3 }], Sistema: "Personagem está a par do ataque surpresa e pode agir de acordo com esta informação; pode mover Foco + Esportes para evitar o ataque surpresa" },
	"Shrouded Moon": { Tecnica: "Foco", ModVel: 0, ModMov: -1, Chi: 1, PR: [{ Ou: [{ "Foco": 2 }, { "Elemental (Trevas)": 2 }] }, { "Esportes": 1 }], PP: [{ "Ninjitsu": 2 }, { "Elemental (Trevas)": 2 }], Sistema: "Ninja fica invisível; atacante precisa vencer uma disputa de Percepção + Prontidão vs. Foco + Furtividade do ninja para percebê-lo; se não percebê-lo o ninja terá +1 VEL no próximo turno" },
	"Speed Of The Mongoose": { Tecnica: "Foco", ModVel: 2, ModMov: -2, Chi: 1, PR: [{ "Foco": 3 }], PP: [{ "Ninjitsu": 3 }], Sistema: "Adiciona +4 VEL ou +6 MOV para a Manobra escolhida no próximo turno" },
	"Spontaneous Combustion": { Tecnica: "Foco", ModVel: 0, ModDano: 5, DanoPC: "5/2", ModMov: -2, Chi: 2, Desvantagens: ["Ataque Condicional"], PR: [{ "Foco": 3 }, { "Elemental": 4 }, "Heat Wave"], PP: [{ "Elemental (Fogo)": 4 }], Sistema: "Atacante precisa vencer uma disputa de Foco com o alvo; se vencer o alvo começa a pegar fogo; continua enquanto o elemental manter o efeito ou o alvo gastar um turno rolando no chão para apagar as chamas, neste turno terá -2 VEL; 1 Chi por turno para manter as chamas e dano +2 nos turnos seguintes" },
	"Stone": { Tecnica: "Foco", ModVel: -2, ModDano: "Especial", Chi: 1, Alcance: "Raciocínio+Foco", PR: [{ "Foco": 2 }, { "Soco": 2 }, { "Elemental (Terra ou Gelo)": 2 }, "Wall"], PP: [{ "Elemental (Terra e Gelo)": 2 }], Sistema: "Ataque de projétil; dano é FOR + Foco" },
	"Vacuum": { Tecnica: "Foco", ModVel: -2, ModDano: 2, ModMov: -2, Chi: 1, Alcance: "Raciocínio+Foco", Vantagens: ["Área"], PR: [{ "Foco": 3 }, { "Elemental (Ar ou Vapor)": 4 }, "Air Blast"], PP: [{ "Elemental (Ar ou Vapor)": 3 }], Sistema: "Afeta todos no hex alvo; vítimas precisam passar em um teste de Vigor ou estarão automaticamente atordoadas no próximo turno; as vítimas podem interromper com uma Manobra mais rápida e saírem do hex; não afeta elementalistas do ar" },
	"Venom": { Tecnica: "Foco/Garra", ModVel: 1, ModDano: 2, DanoPC: "2/-2/-2", ModMov: -2, Chi: 1, Vantagens: ["Enfraquece Temp"], PR: [{ "Foco": 2 }, { "Esportes": 2 }, { "Apresamento": 2 }, { Ou: [{ Manobra: "Bite", Obs: "somente Híbrido Animal" }, { "Elemental (Planta)": 2 }] }], PP: [{ "Híbrido Animal": 2 }, { "Elemental (Planta)": 2 }], Sistema: "Efeitos retardados: pelos próximos 2 turnos o alvo perde 1 Saúde automático e tem -1 VEL" },
	"Wall": { Tecnica: "Foco", ModVel: -2, ModDano: 2, Alcance: "Percepcao+Foco", PR: [{ "Foco": 1 }, { "Elemental": 2 }], PP: [{ "Elemental (Terra, Planta, Magma ou Gelo)": 2 }], Sistema: "O personagem cria uma barreira em um hex; qualquer um que esteja no hex sofre o dano; a barreira pode ser contornada ou destruída, ela tem Vigor igual ao Antecedente Elemental e Saúde igual Foco do personagem" },
	"Weight": { Tecnica: "Foco", ModVel: -2, ModMov: -1, Chi: 1, Alcance: "Raciocínio+Foco", PR: [{ "Foco": 3 }, { "Elemental": 4 }, "Wall", "Stone", "Pit"], PP: [{ "Elemental (Terra)": 3 }], Sistema: "Ataque de projétil; vítima atingida tem -2 VEL, -2 MOV e não usar Aérea no próximo turno" },
	"Chi Push": { Tecnica: "Foco", ModVel: -3, ModDano: "Especial", Chi: 2, Vantagens: ["Knockback"], PR: [{ "Foco": 4 }, { Ou: ["Chi Kun Healing", "Telekinesis"] }], PP: [{ "Soul Power": 4 }, { "Ler Drit": 4 }, { "Elemental (Luz ou Trevas)": 4 }, { "Paranormal": 4 }, { "Baraqah": 5 }, { "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Lua": 5 }, { "Luta-Livre Nativo Americana": 5 }, { "Silat": 5 }, { "Tai Chi Chuan": 5 }], Sistema: "+1 DAN por Chi extra, máximo de 2; opcionalmente pontos de dano podem forçar o alvo recuar 1 hex(1 dano/1 hex recuado); pode aumentar o alcance por -2 dano por hex; alvo pode adicionar +1 na ABS por 2 Chi gasto; não afeta quem estiver usando San He" },
	"Levitation": { Tecnica: "Foco", ModVel: 0, ModMov: "Especial", Chi: 1, PR: [{ "Foco": 5 }], PP: [{ "Baraqah": 3 }, { "Kabaddi": 3 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Elemental (Vapor, Luz ou Trevas)": 3 }, { "Karatê Shotokan": 4 }, { "Kung Fu": 4, Exceto: ["Palma de Ferro", "Punho do Leopardo", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Lua": 4 }, { "Silat": 4 }, { "Tai Chi Chuan": 4 }, { "Wu Shu": 4 }], Sistema: "Lutador pode se mover por Foco hex por turno em qualquer direção" },
	"Power Up": { Tecnica: "Foco", ModVel: 0, ModDano: "", ModMov: "", Chi: 1, PR: [{ "Foco": 1 }], PP: [{ "Outros": 1 }], Sistema: "+1Vel/Dano ou +1Vel/Abs ou +1Vel/Mov ou +1Dano/Alc ou +1Atri ou +1Habil próx turno" },
	"Accuracy": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, PR: [{ "Foco": 3 }], PP: [{ "Sub-Elemental (Magma)": 3 }, { "Outros": 4 }], Sistema: "dificuldade para esquivar de seus projéteis +1" },
	"Mu No Hadou": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 2, PR: [{ "Foco": 5 }], PP: [{ "Kabaddi": 4 }, { "Karatê Shotokan": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Paranormal": 4 }, { "Outros": 5, Obs: "custo cai em 1 se o lutador possuir Honra 10 ou Zen no Mind" }], Sistema: "+1Vel/Dano com Foco ou +1Abs/imune dizzy/imune telepatia neste turno" },
	"Banishing Flat": { Tecnica: "Soco", ModVel: -2, ModDano: 4, ModMov: -2, Chi: 1, Vantagens: ["Esquiva de Projétil"], PR: [{ "Soco": 4 }, { "Foco": 1 }, "Spinning Back Fist"], PP: [{ "Vale-Tudo": 1 }, { "Sanbo": 1 }, { "Wrestling": 3 }, { "Sumô": 3 }, { "Outros": 4 }], Sistema: "Raciocínio, 2 sucessos, dissipa projétil" },
	"Ansatsuken": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", FdV: 1, PC: 3, Vantagens: ["Dano Agravado"], Desvantagens: ["Perde Honra"], PR: [{ "Foco": 5 }, { "Herança de Clã": 5, Obs: "somente Ninjitsu" }], PP: [{ "Kung Fu": 4, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Tai Chi Chuan": 4 }, { "Karatê Shotokan": 5 }, { "Lua": 5 }, { "Ninjitsu": 5 }, { "Krav Maga": 5 }, { "Kenjutsu": 5 }, { "Sojutsu": 5 }, { "Chin Na": 3 }], Sistema: "+3 Dano Agravado na Manobra Assassina, -1 Honra" },
	"Ashura Senku": { Tecnica: "Foco", ModVel: 3, ModMov: "Foco+2", Chi: 1, PR: [{ "Foco": 4 }, { "Fúria Assassina": 4, Obs: "somente se o lutador quiser aprender sem um sensei" }], PP: [{ "Kabaddi": 3 }, { "Karatê Shotokan": 3 }, { "Kenjutsu": 3 }, { "Tai Chi Chuan": 3 }, { "Aikidô": 4 }, { "Kung Fu": 4, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Silat": 4 }, { "Soul Power": 4 }], Sistema: "Lutador não pode ser atingido enquanto a executa" },
	"Chill Touch": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 2, PC: 2, PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Gelo)": 5 }] }, "Ice Blast"], PP: [{ "Outros": 5 }], Sistema: "Usado com qualquer Soco, Chute ou Apresamento básicos; adiciona os efeitos do Ice Blast e +2 de dano" },
	"Criminal Upper": { Tecnica: "Foco", ModVel: -1, ModDano: 4, ModMov: "Um", Chi: 1, Vantagens: ["Knockdown", "Ignora Bloqueio"], PR: [{ "Foco": 3 }], PP: [{ "Karatê Shotokan": 3 }, { "Elemental (Ar)": 3 }, { "Aikidô": 4 }, { "Silat": 4 }, { "Baraqah": 4 }, { "Outros": 5 }], Sistema: "KD; o oponente não pode Bloquear (só com San He)" },
	"Flaming Heel": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 3, PR: [{ "Foco": 1 }, { "Chute": 1 }, { "Elemental (Fogo ou Magma)": 2 }], PP: [{ "Elemental (Fogo ou Magma)": 2 }], Sistema: "Adiciona +3 dano a Chutes básicos" },
	"Instant Hell Murder": { Tecnica: "Foco", ModVel: -3, ModDano: 5, ModMov: 2, Chi: 2, Vantagens: ["Sustentado", "Ignora Bloqueio", "Ignora Vigor", "Dano Agravado"], Desvantagens: ["Perde Honra", "Mesmo Hex"], PR: [{ "Foco": 5 }, { "Apresamento": 4 }, { "Fúria Assassina": 5 }, "Ansatsuken", "Ashura Senku"], PP: [{ "Karatê Shotokan": 5 }], Sistema: "Apresamento Sustentado: tem de entrar no hex da vítima; durante o movimento está sob os efeitos do Ashura Senku e não pode ser atingido; velocidade com Raciocínio e dano com Inteligência + Foco, absorvido com a Honra da vítima; dano agravado; após cada rolagem de dano, teste resistido de Raciocínio + Mistérios: se vencer, mantém o apresamento e rola o dano de novo; se perder, a vítima se solta e o lutador sofre 1 de dano agravado por diferença; falha crítica de qualquer um dos dois em algum teste é morte instantânea; pode ser mantido por um número de turnos igual ao Foco; usar consome 1 ponto permanente de Honra, e matar alguém com ela, outro" },
	"Kubiori": { Tecnica: "Foco", ModVel: -1, ModDano: 4, ModMov: -1, Chi: 1, Vantagens: ["Knockdown", "Knockback"], Desvantagens: ["Mesmo Hex"], Sistema: "KD e empurra 1 hex; atacante deve entrar no hex da vítima" },
	"Raida": { Tecnica: "Foco", ModVel: 0, ModDano: 5, ModMov: -1, Chi: 1, Vantagens: ["Knockdown", "Knockback"], Desvantagens: ["Mesmo Hex"], Sistema: "KD e empurra 1 hex; atacante deve entrar no hex da vítima" },
	"Energy Ball": { Tecnica: "Foco", ModVel: 0, ModDano: "2/2", Chi: 1, Alcance: "Um", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Ar)": 4 }] }], PP: [{ "Karatê Shotokan": 2 }, { "Kabaddi": 2 }, { "Kung Fu": 2, Exceto: ["Chin Na", "Kenpo", "Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Silat": 2 }, { "Jiu Jitsu": 2 }, { "Elemental (Ar)": 2 }, { "Outros": 3 }], Sistema: "Dois hits; projétil (pode ser esquivada com Jump)" },
	"Sonic Hurricane": { Tecnica: "Foco", ModVel: -2, ModDano: "2/2/2", Chi: 2, Alcance: "Um", PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Ar)": 5 }] }, "Energy Ball"], PP: [{ "Elemental (Ar)": 3 }, { "Silat": 3 }, { "Outros": 4 }], Sistema: "Três hits; projétil (pode ser esquivada com Jump, mas não refletida com Energy Reflection)" },
	"Soul Spiral": { Tecnica: "Foco", ModVel: 0, ModDano: "0/0/0", ModMov: -1, Chi: 1, Vantagens: ["Knockdown"], PR: [{ "Foco": 4 }, "Psychokinetic Channeling"], PP: [{ "Soul Power": 2 }, { "Ler Drit": 4 }, { "Silat": 4 }], Sistema: "Três hits; KD" },
	"Dragon Attack": { Tecnica: "Foco", ModVel: -3, Chi: 2, Sistema: "Ver Manobra" },
	"Wolf Animality": { Tecnica: "Foco", ModVel: -3, Chi: 2, Sistema: "Ver Manobra" },
	"Lightning": { Tecnica: "Foco", ModVel: -2, ModDano: 3, Chi: 1, Alcance: "Inteligencia+Foco", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Eletricidade)": 3 }] }], PP: [{ "Elemental (Eletricidade)": 3 }, { "Outros": 4 }], Sistema: "Projétil" },
	"Absorb Soul": { Tecnica: "Foco", ModVel: "Especial", Chi: 2, Vantagens: ["Cura"], Desvantagens: ["Condição Rara"], PR: [{ "Foco": 5 }, "Leech"], PP: [{ "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Soul Power": 5 }], Sistema: "Depois de matar o alvo com Leech, rola Inteligência + Foco (sucessos iguais ou superiores ao Foco da vítima) para absorver a alma; ganha XP igual ao Chi do alvo (custa 1 Honra permanente) ou, opcionalmente, recupera FdV ou Chi temporários igual à Saúde permanente do alvo" },
	"Metamorphose": { Tecnica: "Foco", ModVel: 1, ModMov: -2, Chi: 2, PR: [{ "Foco": 5 }, "Absorb Soul"], PP: [{ "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Kenjutsu", "Sojutsu", "Bojutsu"] }, { "Soul Power": 5 }], Sistema: "Ver Manobra" },
	"Determination": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, FdV: 1, PR: [{ "Foco": 2 }], PP: [{ "Boxe": 2 }, { "Thai Kickboxe": 2 }, { "Outros": 3 }], Sistema: "Permite usar sua manobra no mesmo turno em que ficou Dizzy, mas não no turno seguinte." },
	"Improved Yoga Teleport": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", ModMov: "Especial", Chi: 1, PR: ["Yoga Teleport"], PP: [{ "Kabaddi": 1 }, { "Soul Power": 1 }, { "Elemental (Luz ou Trevas)": 1 }, { "Ler Drit": 1 }], Sistema: "Permite teleportar outras pessoas e a distâncias maiores." },
	"Sense Element": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 0, PR: [{ "Foco": 1 }, { "Elemental (Qualquer)": 1 }], PP: [{ "Elemental (Qualquer)": 1 }], Sistema: "Percepção + Elemental para perceber seu elemento" },
	"Sense Orochi": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Nenhum", ModMov: "Nenhum", PC: 0, Sistema: "Percepção + Orochi quando um portador do Sangue de Orochi estiver no campo de visão (o Narrador pede o teste sem dizer para quê); 0 sucessos: percebe um Orochi, mas não sabe quem é; 1: identifica o Orochi; 2: identifica Orochi não despertados; 3: identifica Orochi, seus servos e pessoas de má índole; só não percebe nada em falha crítica" },
	"Ice Ground": { Tecnica: "Foco", ModVel: 2, ModDano: "Nenhum", ModMov: "Nenhum", Chi: 1, Alcance: 3, Vantagens: ["Knockdown"], PR: [{ Ou: [[{ "Foco": 4 }, "Ice Blast"], [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }]] }], PP: [{ "Glimae": 2 }, { "Elemental (Gelo)": 2 }, { "Outros": 3 }], Sistema: "Congela 3 hexes à frente, se pisar leva KD e -3 Vel na próxima manobra. Gelo dura 2 turnos." },
	"Ice Strike": { Tecnica: "Foco", ModVel: 0, ModDano: 5, ModMov: 0, Chi: 1, PR: [{ Ou: [[{ "Foco": 4 }, "Ice Blast"], [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }]] }], PP: [{ "Glimae": 3 }, { "Ninjitsu": 3 }, { "Elemental (Gelo)": 3 }, { "Outros": 4 }], Sistema: "" },
	"Ice Clone": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", ModMov: "Dois", Chi: 1, PR: ["Ice Blast", "Jump", { Ou: [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }] }], PP: [{ "Elemental (Gelo)": 2 }, { "Outros": 3 }], Sistema: "Move para trás. Alvo testa Des + Esp contra Foco para não tocar no gelo. Mesmo efeito do Ice Blast mas sem dano. Dura 2 rodadas." },
	"The Hand From Hell": { Tecnica: "Foco", ModVel: -2, ModDano: 10, ModMov: "Nenhum", Chi: 2, Vantagens: ["Sustentado"], Sistema: "rola Carisma + Mistérios e compara com tabela para saber efeito (dano único ou apresamento sustentado). Não pode ser bloqueada. Exclusiva de Shinnok (poder do Amuleto)." },
	"Telekinesis": { Tecnica: "Foco", ModVel: -2, ModDano: "Nenhum", ModMov: "Nenhum", Alcance: "Raciocinio+Foco", Chi: 1, PR: [{ "Foco": 3 }, { "Paranormal": 3, Obs: "somente Ler Drit" }], PP: [{ "Paranormal": 1 }, { "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Baraqah": 2 }, { "Soul Power": 2 }, { "Elemental (Luz, Trevas ou Eletricidade)": 2 }, { "Outros": 3 }], Sistema: "Ver Descrição" },
	"Cryokinesis": { Tecnica: "Foco", ModVel: -2, ModDano: "2/0", ModMov: "Nenhum", Alcance: "Raciocinio+Foco", Chi: 2, PR: [{ "Foco": 3 }, { Ou: ["Telekinesis", { "Elemental (Gelo)": 3 }] }], PP: [{ "Elemental (Gelo)": 3 }, { "Glimae": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sistema: "Dois hits; Linha de Visão. Similar a Ice Blast, veja descrição." },
	"Portal Attack": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 1, Alcance: "Raciocinio+Foco", Chi: 1, PR: [{ Ou: [{ "Foco": 5 }, [{ "Foco": 4 }, { "Elemental (Trevas)": 4 }]] }], PP: [{ "Kabaddi": 5 }, { "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }], Sistema: "Manobras Básicas ou de projeção à distância (alcance)" },
	"Soul Illusion": { Tecnica: "Foco", ModVel: 2, ModDano: "Nenhum", ModMov: "Nenhum", Chi: 1, PR: [{ "Foco": 5 }, { Ou: [{ Manobra: "Ashura Senku", Obs: "somente Soul Power e Kabaddi" }, { "Paranormal": 5, Obs: "somente Ler Drit" }, { "Herança de Clã": 5, Obs: "somente Ninjitsu" }] }], PP: [{ "Soul Power": 3 }, { "Paranormal": 3 }, { "Ler Drit": 4 }, { "Kabaddi": 4 }, { "Ninjitsu": 4 }], Sistema: "1 Chi por turno. Cria 4 ilusões que somem com um hit cada. Diferenciar o verdadeiro exige Percepção + Mistérios dif 2 + cópias existentes. Se o real sofrer hit, todas somem." },
	"Condensed Energy": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Nenhum", Chi: 1, PR: [{ Ou: [{ "Foco": 4 }, { "Sub-Elemental (Eletricidade)": 4 }] }], PP: [{ "Outros": 4 }], Sistema: "Jogue em conjunto com projétil. -1 ou -2 Vel e Alcance para diminuir igualmente a dificuldade do teste de dano" },
	"Denjin Hadouken": { Tecnica: "Foco", ModVel: -2, ModDano: 5, Chi: 2, Alcance: "Raciocinio+Foco", PR: [{ "Foco": 5 }, "Improved Fireball", "Condensed Energy"], PP: [{ "Karatê Shotokan": 3 }], Sistema: "Linha de visão, projétil, dificuldade pro dano é 5 (normal) ou 4, se diminuir 1 VEL" },
	"Metsu Hadouken": { Tecnica: "Foco", ModVel: 0, ModDano: 5, FdV: 1, Chi: 1, Alcance: "Raciocinio+Foco", Vantagens: ["Knockdown", "Dano Agravado"], Desvantagens: ["Perde Honra", "Ataque Condicional"], PR: [{ "Foco": 5 }, { "Fúria Assassina": 4 }, "Improved Fireball"], PP: [{ "Karatê Shotokan": 3 }], Sistema: "Projétil, KD, linha de visão, Dano Agravado, tem de estar com a Fúria Assassina ativada e não acumula com os efeitos dela, -1 Honra" },
	"Tanden Vortex": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", Chi: 1, Alcance: "Raciocinio", Sistema: "Linha de visão, Rola INT + CIBER absorvendo com INT, Dano em FdV do alvo e se passar INT do alvo, Dizzy e suga para hex adjacente." },
	"Tanden Copy": { Tecnica: "Foco", ModVel: 0, ModDano: "Especial", Chi: 1, Alcance: "Percepção", Sistema: "Linha de visão, Rola PER + CIBER dificuldade 5 + 1 por ponto de poder para copiar a manobra assistida" },
	"Wolfshift": { Tecnica: "Foco", ModVel: 1, ModDano: "Nenhum", ModMov: "Nenhum", PC: 0, Sistema: "Exclusiva de Jon Talbain. Alterna entre a forma humana e a de lobisomem com um teste de Raciocínio + Foco (dif. 7): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura Foco + sucessos em horas e falha crítica impede a mudança. Na forma humana perde o Híbrido Animal: -2 em Atributos Físicos, +1 em Sociais e +1 em Mentais, -1 em Esportes e sem as manobras de Híbrido" },
	"Catshift": { Tecnica: "Foco", ModVel: 1, ModDano: "Nenhum", ModMov: "Nenhum", PC: 0, Sistema: "Exclusiva de Felicia. Alterna entre a forma de mulher-gato e a de uma gatinha branca com um teste de Raciocínio + Foco (dif. 5): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura no máximo 5 minutos e falha crítica impede a mudança. Na forma de gata mantém as manobras de Híbrido, mas tem -2 em Atributos Físicos, +1 em Sociais e +1 em Mentais e -1 em Esportes" },
	"Humanshift": { Tecnica: "Foco", ModVel: 1, ModDano: "Nenhum", ModMov: "Nenhum", PC: 0, Sistema: "Exclusiva de Lord Raptor. Alterna entre a forma de zumbi e a humana (o Zabel Zarock dos tempos de vida) com um teste de Raciocínio + Foco (dif. 7): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura Foco + sucessos em horas e falha crítica impede a mudança. Com menos de 3 sucessos, os traços de morto-vivo ficam mais fáceis de notar (+2 em Percepção com 1 sucesso, +1 com 2)" },

	//Outros
	"Spinning Weapon": { Tecnica: "Bastão/Lança/Espada/Machado/Chicote/Faca/Mangual/Garra", ModVel: 0, ModDano: "-1/-1/-1", ModMov: "Um", FdV: 1, PR: [{ Ou: [{ "Bastão": 4 }, { "Lança": 4 }, { "Mangual": 4 }, { "Machado": 4 }, { "Chicote": 4 }, { "Garra": 4 }, { "Espada": 4 }, { "Faca": 4 }] }], PP: [{ "Forças Especiais": 4 }, { "Kung Fu": 4 }, { "Kenjutsu": 4 }, { "Bojutsu": 4 }, { "Sojutsu": 4 }, { "Maculelê": 4 }, { "Outros": 5 }], Sistema: "Três hits. Armado." },
	"Weapon Sweep": { Tecnica: "Bastão/Lança/Chicote/Mangual/Espada", ModVel: -2, ModDano: 2, ModMov: -3, Vantagens: ["Knockdown", "Agachamento"], PR: [{ Ou: [{ "Bastão": 3 }, { "Mangual": 3 }, { "Chicote": 3 }, { "Lança": 3 }, { "Espada": 3 }] }], PP: [{ "Bojutsu": 2 }, { "Sojutsu": 2 }, { "Maculelê": 2 }], Sistema: "KD. Agachamento. Armado." },
	"Weapon Choke": { Tecnica: "Chicote/Bastão/Lança", ModVel: -1, ModDano: -1, ModMov: "Um", FdV: 1, Vantagens: ["Sustentado", "Ignora Bloqueio", "Atordoa"], Desvantagens: ["Condição Rara"], PR: [{ Ou: [{ "Chicote": 3 }, { "Bastão": 3 }, { "Lança": 3 }] }, { "Apresamento": 1 }], PP: [{ "Bojutsu": 2 }, { "Sojutsu": 2 }, { "Outros": 3 }], Sistema: "Apresamento Sustentado com o chicote, bastão ou lança no pescoço; dano com a técnica da arma e limite de turnos com Apresamento; mantido por três turnos, o oponente fica Atordoado; com chicote, o alcance da arma precisa chegar ao hex do oponente; com bastão ou lança, o lutador entra no hex do oponente; FdV só no primeiro turno" },
	"Strangle Throw": { Tecnica: "Chicote", ModVel: -1, ModDano: 1, ModMov: 0, Vantagens: ["Knockdown", "Knockback"], PR: [{ "Chicote": 2 }, { "Apresamento": 2 }, { "Esportes": 2 }, "Jump"], PP: [{ "Outros": 3 }], Sistema: "Pega o oponente pela garganta com o chicote; acerta oponente aéreo ou no chão (agachado ou em pé); qualquer dano causa KD; o alvo termina o turno em hex adjacente ao atacante, à escolha dele; alcance da arma usada" },
	"Weapon Channeling": { Tecnica: "Foco", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", Chi: 1, PC: 2, PR: [{ "Foco": 3 }], PP: [{ "Estilos Armados": 3 }], Sistema: "Jogado com manobras básicas de armas; adiciona +2 no dano." },
	"Weapon Uppercut": { Tecnica: "Bastão/Espada/Faca/Garra/Mangual/Lança", ModVel: -1, ModDano: 3, ModMov: "Um", Vantagens: ["Anti-Aérea"], PR: [{ Ou: [{ "Bastão": 1 }, { "Mangual": 1 }, { "Espada": 1 }, { "Garra": 1 }, { "Lança": 1 }, { "Faca": 1 }] }], PP: [{ "Outros": 1 }], Sistema: "KD vs. Aérea" },
	"Battojutsu": { Tecnica: "Espada", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 3, FdV: 1, PR: [{ "Espada": 3 }], PP: [{ "Kenjutsu": 3 }], Sistema: "Revele a carta antes das velocidades; soma +2 Vel e +1 Dano a uma manobra básica ou especial de Espada; só com a espada embainhada (1º turno) ou após um turno apenas de movimento" },
	"Hirazuki": { Tecnica: "Espada", ModVel: "Especial", ModDano: "Especial", ModMov: "Especial", PC: 3, FdV: 1, PR: [{ "Espada": 3 }], PP: [{ "Kenjutsu": 3 }], Sistema: "Revele a carta antes das velocidades, indicando o alvo; soma +1 Vel, +1 Dano e +1 Mov a uma manobra especial de Espada que não gaste FdV" },
	"Gatotsu": { Tecnica: "Espada", ModVel: 2, ModDano: 3, ModMov: 2, FdV: 1, Vantagens: [], PR: [{ "Espada": 5 }, { "Esportes": 3 }, "Hirazuki", "Jump", "Zen No Mind"], PP: [{ "Kenjutsu": 5 }], Sistema: "Revele a carta do Hirazuki antes das velocidades, indicando o alvo; anuncie a forma ao atacar. Ishiki (padrão, valores da tabela): investida em linha reta, pode atravessar o hex do alvo. Nishiki: +2/+3/+0, Aérea, esquiva de projétil como Jump, não afeta alvo no ar. Sanshiki: +1/+3/-2, Aérea, esquiva de projétil, interrompe e só acerta Aérea, KD. Zeroshiki: +3/+5/Dois" },
	"Dashing Blade": { Tecnica: "Espada/Lança", ModVel: 0, ModDano: 3, ModMov: 2, FdV: 1, Vantagens: ["Move Depois"], PR: [{ Ou: [{ "Espada": 4 }, { "Lança": 4 }] }, { "Esportes": 1 }], PP: [{ "Kenjutsu": 4 }, { "Sojutsu": 4 }, { "Outros": 5 }], Sistema: "Deve entrar no hex do alvo ou atravessá-lo para causar dano; pode completar o movimento após o dano" },
	"Killing Blade": { Tecnica: "Espada/Machado/Faca/Garra", ModVel: -1, ModDano: 4, ModMov: -2, FdV: 1, Vantagens: ["Anti-Aérea", "Esquiva de Projétil", "Knockback"], Desvantagens: ["Esquiva Condicional"], PR: [{ Ou: [{ "Faca": 4 }, { "Espada": 4 }, { "Machado": 4 }, { "Garra": 4 }] }, "Weapon Uppercut"], PP: [{ "Kenjutsu": 3 }, { "Outros": 4 }], Sistema: "Como Dragon Punch, com arma: KD vs. Aérea; empurra 1 hex; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Tumbling Claw": { Tecnica: "Garra/Faca/Espada/Machado", ModVel: -1, ModDano: -1, ModMov: 0, FdV: 1, Vantagens: ["Agachamento", "Impacto Dinâmico", "Knockback", "Move Depois"], Desvantagens: ["Mesmo Hex"], PR: [{ Ou: [{ "Garra": 3 }, { "Faca": 3 }, { "Espada": 3 }, { "Machado": 3 }] }, { "Esportes": 3 }, "Backflip"], PP: [{ "Ninjitsu Espanhol": 3 }, { "Kenjutsu": 3 }, { "Maculelê": 3 }], Sistema: "Como Tumbling Attack, com arma: Agachamento; Linha Reta; precisa entrar no hex do alvo; após o dano o alvo recua 1 hex; role o dano para cada hex que entrar e continue se movendo" },
	"Buffalo Strike": { Tecnica: "Bastão/Lança/Espada/Machado/Mangual", ModVel: -2, ModDano: 5, ModMov: "Um", PR: [{ Ou: [{ "Bastão": 2 }, { "Lança": 2 }, { "Mangual": 2 }, { "Machado": 2 }, { "Espada": 2 }] }], PP: [{ "Bojutsu": 1 }, { "Kenjutsu": 1 }, { "Sojutsu": 1 }, { "Maculelê": 1 }, { "Outros": 2 }], Sistema: "" },
	"Weapon Defense": { Tecnica: "Bloqueio", ModVel: 4, PR: [{ "Bloqueio": 2 }, { "Arma Branca": 2 }], PP: [{ "Estilos Armados": 1 }], Sistema: "ABS+4 vs. Arma escolhida; -2 vs. outros" },
	"Deflecting Weapon": { Tecnica: "Bastão/Lança/Espada/Machado/Faca/Mangual", ModVel: 2, ModDano: 0, Vantagens: ["Contra Ataque"], PR: [{ "Bloqueio": 3 }, { "Arma Branca": 3 }, { Manobra: "Weapon Defense", Obs: "com a mesma arma" }], PP: [{ "Estilos Armados": 1 }, { "Outros": 2 }], Sistema: "Bônus de BLOCK apenas para arma escolhida; Após a ABS faça um contra-ataque (vs. qualquer ataque)" },
	"Triple Blow": { Tecnica: "Bastão/Lança/Espada/Machado/Faca/Garra/Mangual", ModVel: -2, ModDano: "Especial", PR: [{ "Arma Branca": 2 }, { "Chute": 1 }], PP: [{ "Estilos Armados": 1 }, { "Outros": 2 }], Sistema: "Role 3 hits, use somente os dois maiores." },
	"Double Hit Blow": { Tecnica: "Bastão/Lança/Espada/Machado/Faca/Garra/Mangual", ModVel: -2, ModDano: "1/1", ModMov: -1, Desvantagens: ["Ataque Condicional"], PR: [{ "Arma Branca": 2 }], PP: [{ "Bojutsu": 1 }, { "Kenjutsu": 1 }, { "Maculelê": 1 }, { "Sojutsu": 1 }, { "Outros": 2 }], Sistema: "Dois hits a menos que o alvo esteja em Aérea ou Agachamento" },
	"Scuba Slash": { Tecnica: "Faca", ModVel: 2, ModDano: 1, ModMov: 0, Vantagens: ["Knockdown"], Desvantagens: ["Condição Rara"], Sistema: "Corte de faca; exige equipamento de mergulho. Dano contra Destreza do alvo em vez do Vigor. Se acertar, teste resistido de DES contra DES: se vencer, KD e o cilindro de propulsão ou outro equipamento de mergulho do alvo fica arruinado." },
	"Blood Bite": { Tecnica: "Apresamento", ModVel: -2, ModDano: -1, ModMov: "Um", Vantagens: ["Ignora Bloqueio", "Cura"], Sistema: "Mordida; ignora Bloqueio; recupera 1 de Saúde por ponto de dano causado. Exclusiva de Rijndael." },
	"Constriction Snake": { Tecnica: "Foco", ModVel: -2, ModDano: 1, ModMov: -2, Chi: 1, Alcance: "Foco", Vantagens: ["Sustentado"], PR: [{ "Foco": 2 }, { "Apresamento": 2 }, "Telekinesis"], PP: [{ "Paranormal": 3 }, { "Kabaddi": 3 }, { "Ler Drit": 3 }, { "Baraqah": 3 }, { "Soul Power": 3 }, { "Outros": 4 }], Sistema: "linha de visão; Apresamento Sustentado à distância (energia Chi aperta o alvo como uma cobra constritora), mantido por um número de turnos igual ao Foco; a vítima precisa passar num teste de Vigor todo turno para não ficar Dizzy por asfixia; se a linha de visão for obstruída, a energia se dissipa; +1 DAN no 1º turno e -1 nos demais; Chi só no primeiro turno." },
};

const armas = {
	"Arco Curto": { Tecnica: "Arco", ModVel: 2, ModDano: 1, ModMov: 0, Alcance: "Força+Arco", Sistema: "Alc Máx 9" },
	"Arco Longo": { Tecnica: "Arco", ModVel: 1, ModDano: 2, ModMov: 0, Alcance: "Força+Arco", Sistema: "Alc Máx 12" },
	"Yumi": { Tecnica: "Arco", ModVel: 0, ModDano: 4, ModMov: "Nenhum", Alcance: "Força+Arco", Sistema: "Alc Máx 15" },
	"Besta Leve": { Tecnica: "Besta", ModVel: 2, ModDano: 1, ModMov: "Nenhum", Alcance: 9, Sistema: "" },
	"Besta Pesada": { Tecnica: "Besta", ModVel: 0, ModDano: 2, ModMov: "Nenhum", Alcance: 12, Sistema: "" },
	"Arpão": { Tecnica: "Arremesso", ModVel: -1, ModDano: 2, ModMov: "Nenhum", Alcance: 5, Sistema: "Se causar 3 de dano, atordoa e puxa o oponente." },
	"Arpão de Mergulho": { Tecnica: "Arremesso", ModVel: -1, ModDano: 3, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Funciona como uma lança, mas só pode ser disparado pela arma dos Homens-Rã." },
	"Adaga Psíquica": { Tecnica: "Faca", ModVel: 1, ModDano: 1, ModMov: 0, Sistema: "Exclusiva de Decapre." },
	"Bagh Nakh": { Tecnica: "Faca", ModVel: 1, ModDano: 1, ModMov: 0, Sistema: "" },
	"Balisong": { Tecnica: "Faca", ModVel: 2, ModDano: 1, ModMov: 0, Sistema: "Empunhadura: Uma Mão." },
	"Bastão Longo": { Tecnica: "Bastão", ModVel: 0, ModDano: 2, ModMov: 1, Sistema: "Duas Mãos" },
	"Bastão Improvisado": { Tecnica: "Bastão", ModVel: -1, ModDano: 1, ModMov: -1, Sistema: "" },
	"Clava": { Tecnica: "Bastão", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Pedaço de madeira resistente. Perto do fogo, vira uma Tocha." },
	"Clava Grande": { Tecnica: "Bastão", ModVel: -1, ModDano: 3, ModMov: 0, Sistema: "Clava enorme e pesada, às vezes cravejada de espinhos. Empunhadura: Duas Mãos." },
	"Bastão": { Tecnica: "Bastão", ModVel: 1, ModDano: 1, ModMov: 1, Sistema: "" },
	"Bastão Curto": { Tecnica: "Bastão", ModVel: 1, ModDano: 0, ModMov: 1, Sistema: "" },
	"Bastão Curto Reforçado": { Tecnica: "Bastão", ModVel: 1, ModDano: 1, ModMov: 1, Sistema: "" },
	"Bazuca": { Tecnica: "Armas de Fogo", ModVel: -4, ModDano: 12, ModMov: "-", Sistema: "A explosão do míssil atinge todos dentro de uma área de 5 hex de raio. Recarregar uma bazuca requer um turno inteiro." },
	"Bo": { Tecnica: "Bastão", ModVel: 0, ModDano: 2, ModMov: 1, Sistema: "Duas Mãos" },
	"Bokken": { Tecnica: "Espada", ModVel: 1, ModDano: 3, ModMov: 0, Sistema: "" },
	"Bumerangue": { Tecnica: "Soco", ModVel: 2, ModDano: 1, ModMov: "Nenhum", Sistema: "Bumerangue de lâmina afiada usado de perto, na mão. Empunhadura: Uma Mão." },
	"Bumerangue Arremessado": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: 0, Alcance: "Força+Arremesso", Sistema: "Volta ao dono, exceto em falha crítica" },
	"Iô-Iô": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: 0, Alcance: "Força", Sistema: "Volta ao dono" },
	"Cassetete": { Tecnica: "Bastão", ModVel: 1, ModDano: 0, ModMov: 1, Sistema: "" },
	"Canivete": { Tecnica: "Faca", ModVel: 2, ModDano: 2, ModMov: 0, Sistema: "Empunhadura: Uma Mão." },
	"Chakram": { Tecnica: "Arremesso", ModVel: 1, ModDano: 1, ModMov: -3, Alcance: "Força+Arremesso" },
	"Chapéu-Lâmina": { Tecnica: "Chapéu", ModVel: 0, ModDano: 2, ModMov: 1 },
	"Chapéu Arremessado": { Tecnica: "Arremesso", ModVel: 0, ModDano: 2, ModMov: "Nenhum", Alcance: "Força+Arremesso" },
	"Carta de Baralho": { Tecnica: "Garra", ModVel: 1, ModDano: 1, ModMov: 0, Sistema: "Cartas de baralho afiadas. Empunhadura: Uma Mão." },
	"Carta Arremessada": { Tecnica: "Arremesso", ModVel: 1, ModDano: -2, ModMov: 0, Alcance: "Força+Arremesso", Sistema: "1 hit por ponto em Arremesso" },
	"Cestus": { Tecnica: "Soco", ModVel: 0, ModDano: 2, ModMov: 0, Sistema: "Deve ser usado com manobras de Soco. +1 ABS em Bloqueios." },
	"Chicote": { Tecnica: "Chicote", ModVel: -1, ModDano: 2, ModMov: "Nenhum", Alcance: 6 },
	"Escudo": { Tecnica: "Soco", ModVel: -1, ModDano: 1, ModMov: 0, Sistema: "+3 ABS em Aparar" },
	"Pingalim": { Tecnica: "Chicote", ModVel: 0, ModDano: 2, ModMov: 0 },
	"Chicote de Aço": { Tecnica: "Chicote", ModVel: -1, ModDano: 3, ModMov: "Nenhum", Alcance: 3 },
	"Cimitarra": { Tecnica: "Espada", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "Empunhadura: Variável" },
	"Corrente": { Tecnica: "Chicote", ModVel: 0, ModDano: 2, ModMov: -2, Alcance: 2 },
	"Bola de Ferro": { Tecnica: "Chicote", ModVel: -2, ModDano: 5, ModMov: -1, Sistema: "Bola de ferro de prisioneiro presa a uma corrente, como a de Chang Koehan. Empunhadura: Duas Mãos." },
	"Bola de Basquete": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: 0, Alcance: "Força+Arremesso", Sistema: "Projétil; volta à mão do dono, exceto em falha crítica ou se o oponente esquivar. Usada por Lucky Glauber." },
	"Escopeta": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: 2, ModMov: "-", Sistema: "2 Hits" },
	"Espada": { Tecnica: "Espada", ModVel: -1, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Variável" },
	"Espada Gancho": { Tecnica: "Espada", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "ver descrição" },
	"Espada Improvisada": { Tecnica: "Espada", ModVel: -2, ModDano: 3, ModMov: -1, Sistema: "" },
	"Espada Larga": { Tecnica: "Espada", ModVel: -2, ModDano: 5, ModMov: -1, Sistema: "Empunhadura: Duas Mãos." },
	"Faca": { Tecnica: "Faca", ModVel: 2, ModDano: 1, ModMov: 0, Sistema: "" },
	"Faca Arremessada": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: 0, Alcance: "Força+Arremesso" },
	"Faca de Combate": { Tecnica: "Faca", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "" },
	"Faca Improvisada": { Tecnica: "Faca", ModVel: 2, ModDano: 2, ModMov: 0, Sistema: "" },
	"Faca Borboleta": { Tecnica: "Espada", ModVel: 0, ModDano: 2, ModMov: 0, Sistema: "Empunhadura: Uma Mão." },
	"Ferramenta Grande": { Tecnica: "Bastão", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "" },
	"Foice": { Tecnica: "Faca", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "" },
	"Funda": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: "Nenhum", Alcance: 5, Sistema: "Lança pedras." },
	"Kama": { Tecnica: "Faca", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "" },
	"Fuzil": { Tecnica: "Armas de Fogo", ModVel: 0, ModDano: 5, ModMov: "-", Sistema: "" },
	"Fuzil de Assalto": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: 6, ModMov: "-", Sistema: "" },
	"Garra": { Tecnica: "Garra", ModVel: 1, ModDano: 1, ModMov: 0, Sistema: "" },
	"Katana": { Tecnica: "Espada", ModVel: 1, ModDano: 3, ModMov: 0, Sistema: "Empunhadura: Variável" },
	"Katar": { Tecnica: "Faca", ModVel: 2, ModDano: 3, ModMov: 0, Sistema: "+1 ABS contra armas com lâmina ao bloquear." },
	"Kris": { Tecnica: "Faca", ModVel: 2, ModDano: 2, ModMov: 0, Sistema: "" },
	"Kunai Arremessada": { Tecnica: "Arremesso", ModVel: 1, ModDano: -1, ModMov: -1, Alcance: "Força+Arremesso", Sistema: "1 Hit para cada 2 pontos em Arremesso." },
	"Kunai": { Tecnica: "Faca", ModVel: 1, ModDano: -1, ModMov: -1 },
	"Kusari": { Tecnica: "Chicote", ModVel: 0, ModDano: 2, ModMov: -1, Alcance: 2, Sistema: "Alcance: 2 hex" },
	"Kusarigama": { Tecnica: "Chicote", ModVel: 0, ModDano: 3, ModMov: -2, Alcance: 2, Sistema: "Alcance: 2 hex" },
	"Lança": { Tecnica: "Lança", ModVel: 0, ModDano: 3, ModMov: 1, Sistema: "Empunhadura: Variável" },
	"Lança Arremessada": { Tecnica: "Arremesso", ModVel: -1, ModDano: 3, ModMov: "Nenhum", Alcance: "Força+Arremesso" },
	"Laser": { Tecnica: "Armas de Fogo", ModVel: 2, ModDano: 5, ModMov: "-", Sistema: "Dano fixo agravado Agravado. Apresamento Sustentado (se causar dano), max 6 turnos" },
	"Leque": { Tecnica: "Leque", ModVel: 0, ModDano: 2, ModMov: 1 },
	"Leque Arremessado": { Tecnica: "Arremesso", ModVel: 0, ModDano: 2, ModMov: "Nenhum", Alcance: "Força+Arremesso" },
	"Machadinha": { Tecnica: "Faca", ModVel: 1, ModDano: 2, ModMov: 0, Sistema: "" },
	"Machadinha Arremessada": { Tecnica: "Arremesso", ModVel: 1, ModDano: 2, ModMov: 0, Alcance: "Força+Arremesso" },
	"Machado Curto": { Tecnica: "Machado", ModVel: 1, ModDano: 2, ModMov: 0, Sistema: "" },
	"Machado Grande": { Tecnica: "Machado", ModVel: -1, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Duas Mãos" },
	"Maça-Estrela": { Tecnica: "Chicote", ModVel: -1, ModDano: 2, ModMov: "Nenhum", Alcance: 2, Sistema: "Alcance: 2 hex. A corrente estrangula como um Garrote no mesmo hex, usando também a outra mão." },
	"Martelo de Guerra": { Tecnica: "Martelo", ModVel: -1, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Duas Mãos" },
	"Martelo Arremessado": { Tecnica: "Arremesso", ModVel: -1, ModDano: 4, ModMov: "Nenhum", Alcance: "Força" },
	"Naginata": { Tecnica: "Lança", ModVel: 0, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Duas Mãos" },
	"Naginata Arremessada": { Tecnica: "Arremesso", ModVel: 0, ModDano: 4, ModMov: "Nenhum", Alcance: "Força+Arremesso" },
	"Glaive": { Tecnica: "Lança", ModVel: 0, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Duas Mãos" },
	"Navalha": { Tecnica: "Faca", ModVel: 2, ModDano: 2, ModMov: 0, Sistema: "" },
	"Ninjato": { Tecnica: "Espada", ModVel: 1, ModDano: 2, ModMov: 1, Sistema: "Empunhadura: Uma Mão." },
	"Nunchaku": { Tecnica: "Mangual", ModVel: 1, ModDano: 2, ModMov: 0, Sistema: "Empunhadura: Uma Mão" },
	"Garrafa": { Tecnica: "Mangual", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "Empunhadura: Uma Mão. Cabaça presa a um cordão curto, como a de Chin Gentsai." },
	"Pata": { Tecnica: "Espada", ModVel: -2, ModDano: 3, ModMov: 0, Sistema: "ver descrição" },
	"Molotov": { Tecnica: "Arremesso", ModVel: 0, ModDano: 6, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Raio de 3 hexes." },
	"Granada": { Tecnica: "Arremesso", ModVel: 0, ModDano: 6, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Raio de 3 hexes." },
	"Granada de Gelo": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Raio de 3 hexes. Igual Ice Blast." },
	"Pistola": { Tecnica: "Armas de Fogo", ModVel: 2, ModDano: 3, ModMov: "-", Sistema: "" },
	"Pistola de Choque": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: "Especial", ModMov: "-", Alcance: 5, Sistema: "5 cargas. Dano 10 fixo. Sustentado Força 5. Ignora Bloqueio." },
	"Diapasão de Choque": { Tecnica: "Bastão", ModVel: 1, ModDano: "Especial", ModMov: 0, Sistema: "Exclusiva de Elick: diapasões ligados a um gerador caseiro. Corpo a corpo. 5 cargas. Dano 10 fixo. Sustentado Força 5. Ignora Bloqueio." },
	"Lança-Chamas": { Tecnica: "Armas de Fogo", ModVel: -1, ModDano: 3, ModMov: "-", Alcance: 3, Sistema: "Jato de fogo em linha reta, como o Fire Strike: ocupa os 3 hexágonos durante o turno e o dano atinge qualquer um que esteja neles. Munição: 10. Recarregar o reservatório leva 1 minuto por munição." },
	"Pistola Pesada": { Tecnica: "Armas de Fogo", ModVel: 2, ModDano: 4, ModMov: "-", Sistema: "" },
	"Rapier": { Tecnica: "Espada", ModVel: 2, ModDano: 1, ModMov: 1, Sistema: "Empunhadura: Uma Mão." },
	"Sabre": { Tecnica: "Espada", ModVel: 1, ModDano: 3, ModMov: 0, Sistema: "" },
	"Sabre de Esgrima": { Tecnica: "Espada", ModVel: 1, ModDano: 1, ModMov: 1, Sistema: "+1 ABS em Bloqueios." },
	"Sai": { Tecnica: "Faca", ModVel: 1, ModDano: 0, ModMov: 0, Sistema: "+1 ABS para Aparar e +2 para desarmar" },
	"Sai Arremessada": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: 0, Alcance: "Força+Arremesso" },
	"Shinai": { Tecnica: "Espada", ModVel: 1, ModDano: 3, ModMov: 0, Sistema: "" },
	"Shikomi-Zue": { Tecnica: "Bastão", ModVel: 0, ModDano: 1, ModMov: 2, Sistema: "Bengala com lâmina escondida; esta é a arma usada como bastão." },
	"Shikomi-Zue (Lâmina)": { Tecnica: "Lança", ModVel: 1, ModDano: 2, ModMov: 1, Sistema: "Bengala com a lâmina exposta." },
	"Shuriken": { Tecnica: "Arremesso", ModVel: 2, ModDano: -2, ModMov: 0, Alcance: "Força+Arremesso", Sistema: "1 hit por ponto em Arremesso" },
	"Shuko": { Tecnica: "Soco", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "Deve ser usado com manobras de Soco." },
	"Soco Inglês": { Tecnica: "Soco", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "Deve ser usado com manobras de Soco." },
	"Submetralhadora": { Tecnica: "Armas de Fogo", ModVel: 2, ModDano: "1/1", ModMov: "-", Sistema: "2 Hits" },
	"Tonfa": { Tecnica: "Bastão", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "+1 ABS ao bloquear." },
	"Bengala": { Tecnica: "Bastão", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "Empunhadura: Uma Mão." },
	"Tonfa de Ferro": { Tecnica: "Bastão", ModVel: 0, ModDano: 3, ModMov: 0, Sistema: "" },
	"Wakizashi": { Tecnica: "Faca", ModVel: 1, ModDano: 2, ModMov: 0, Sistema: "Empunhadura: Uma Mão." },
	"Garrote": { Tecnica: "Apresamento", ModVel: -3, ModDano: 4, ModMov: "Nenhum", Sistema: "Se o alvo do ataque é tomado de surpresa ou tomar mais de 5 dano no ataque inicial, ele é considerado em choque e não ABS nos ataques subsequentes ao Apresamento Sustentado!" },
	"Rede": { Tecnica: "Arremesso", ModVel: 0, ModDano: 0, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Projétil, ignora Bloqueio, requer linha de visão. Não causa dano real, mas se tirar ao menos um sucesso no teste de dano, o oponente está Dizzy até que consiga um número de sucessos em teste de FOR igual ao dano causado, testando ao final de cada turno." },
	"Wind Blade": { Tecnica: "Faca", ModVel: 0, ModDano: 2, ModMov: 0 },
	//armas de Darkstalkers
	"Espingarda de Caça": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: 6, ModMov: "-", Sistema: "Rifle de caça de grosso calibre." },
	"Metralhadora Pequena": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: "4/4", ModMov: "-", Sistema: "Metralhadora de mão. 2 Hits (faz o teste de dano 2 vezes)." },
	"Metralhadora Grande": { Tecnica: "Armas de Fogo", ModVel: -2, ModDano: "4/4/4/4", ModMov: "-", Sistema: "4 Hits (faz o teste de dano 4 vezes). Empunhadura: Duas Mãos." },
	"Metralhadora Acoplada": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: "2/2/2/2", ModMov: "-", Sistema: "Metralhadora embutida no corpo (Fulgore). Precisa de um turno para armá-la. 4 Hits (faz o teste de dano 4 vezes)." },
	"Serra Elétrica": { Tecnica: "Serra Elétrica", ModVel: -2, ModDano: 5, ModMov: -1, Sistema: "Empunhadura: Duas Mãos." },
	"Tridente": { Tecnica: "Lança", ModVel: 0, ModDano: 3, ModMov: 1, Sistema: "Empunhadura: Variável" },
	//armas de Cadillacs & Dinossauros
	"Espingarda": { Tecnica: "Armas de Fogo", ModVel: 0, ModDano: "4/4", ModMov: "-", Sistema: "Espingarda de dois canos. 2 Hits (faz o teste de dano 2 vezes). Distância: 18 hex + Destreza. Munição: 6." },
	"Uzi": { Tecnica: "Armas de Fogo", ModVel: 2, ModDano: 3, ModMov: "-", Sistema: "Metralhadora de mão automática, de disparo rápido. Distância: 48 hex + Destreza. Munição: 33." },
	"M-16": { Tecnica: "Armas de Fogo", ModVel: 1, ModDano: 4, ModMov: "-", Sistema: "Rifle de combate automático. Distância: 48 hex + Destreza. Munição: 43. Sem balas, pode ser usado como arma branca." },
	"TNT": { Tecnica: "Arremesso", ModVel: 0, ModDano: 6, ModMov: "Nenhum", Alcance: "Força+Arremesso", Sistema: "Banana de dinamite acesa: explode 1 turno depois de lançada. Raio de 3 hexes." },
	"Barril": { Tecnica: "Arremesso", ModVel: 0, ModDano: 2, ModMov: "Nenhum", Sistema: "Exige Força + Esportes 8 para levantar. Alcance: Força - 2 hexes." },
	"Pedra": { Tecnica: "Arremesso", ModVel: -2, ModDano: 0, ModMov: "Nenhum", Alcance: "Força", Sistema: "Projétil. Alcance e dano iguais à Força; só pode ser usada uma vez." },
	"Tocha": { Tecnica: "Bastão", ModVel: 0, ModDano: 1, ModMov: 0, Sistema: "Dano por fogo." },
	"Falcione": { Tecnica: "Espada", ModVel: -1, ModDano: 5, ModMov: 0, Sistema: "Espada de lâmina curva, extensa e afiada. Empunhadura: Uma Mão." },
	//armas de Guilty Gear
	"Furaiken": { Tecnica: "Espada", ModVel: 2, ModDano: 5, ModMov: 0, Sistema: "Espada mágica, o selo da eletricidade (Ky Kiske). Katana com +1 Velocidade e +2 Dano. Indestrutível. Empunhadura: Variável." },
	"Fuenken": { Tecnica: "Espada", ModVel: 2, ModDano: 5, ModMov: 0, Sistema: "Espada mágica, o selo do fogo (Sol Badguy). Katana com +1 Velocidade e +2 Dano. Virtualmente indestrutível. Empunhadura: Variável." },
	"Zanryutou": { Tecnica: "Espada", ModVel: -1, ModDano: 6, ModMov: 0, Sistema: "Espada gigantesca, maior que uma zanbatou (Kliff Undersn). Exige Força 5 e Espada 5. Empunhadura: Duas Mãos." },
	"Foice de Guerra": { Tecnica: "Lança", ModVel: 0, ModDano: 4, ModMov: 0, Sistema: "Empunhadura: Duas Mãos." },
};

const ARMAS_ARRAY = Object.keys(armas).map((arma) => {
	return {
		Nome: arma,
		...armas[arma]
	}
});

const valorFixoRegex = new RegExp("^(Um|Dois|Três|Quatro)$");

//"", "-" e "Nenhum" significam que não há modificador (a tabela mostra "-"); 0 é um modificador válido (+0)
function semModificador(valor) {
	return typeof valor === "string" && ["", "-", "nenhum"].includes(valor.trim().toLowerCase());
}

function estilizaSistema(sistema) {
	if (!sistema) return "";
	if (sistema.indexOf("Força") !== -1 || sistema.indexOf(" FOR ") !== -1) sistema = sistema.replace(/Força| FOR /, " <a href='/post/forca' target='_blank'>FOR</a> ");
	if (sistema.indexOf("Destreza") !== -1 || sistema.indexOf(" DES ") !== -1) sistema = sistema.replace(/Destreza| DES /, " <a href='/post/destreza' target='_blank'>DES</a> ");
	if (sistema.indexOf("Vigor") !== -1 || sistema.indexOf(" VIG ") !== -1) sistema = sistema.replace(/Vigor| VIG /, " <a href='/post/vigor' target='_blank'>VIG</a> ");
	if (sistema.indexOf("Carisma") !== -1 || sistema.indexOf(" CAR ") !== -1) sistema = sistema.replace(/Carisma| CAR /, " <a href='/post/carisma' target='_blank'>CAR</a> ");
	if (sistema.indexOf("Manipulação") !== -1 || sistema.indexOf(" MAN ") !== -1) sistema = sistema.replace(/Manipulação| MAN /, " <a href='/post/manipulacao' target='_blank'>MAN</a> ");
	if (sistema.indexOf("Percepção") !== -1 || sistema.indexOf(" PER ") !== -1) sistema = sistema.replace(/Percepção| PER /, " <a href='/post/percepcao' target='_blank'>PER</a> ");
	if (sistema.indexOf("Inteligência") !== -1 || sistema.indexOf(" INT ") !== -1) sistema = sistema.replace(/Inteligência| INT /, " <a href='/post/inteligencia' target='_blank'>INT</a> ");
	if (sistema.indexOf("Raciocínio") !== -1 || sistema.indexOf(" RAC ") !== -1) sistema = sistema.replace(/Raciocínio| RAC /, " <a href='/post/raciocinio' target='_blank'>RAC</a> ");
	if (sistema.indexOf("Soco") !== -1 || sistema.indexOf(" SOCO ") !== -1) sistema = sistema.replace(/Soco| SOCO /, " <a href='/post/soco' target='_blank'>SOCO</a> ");
	if (sistema.indexOf("Chute") !== -1 || sistema.indexOf(" CHUTE ") !== -1) sistema = sistema.replace(/Chute| CHUTE /, " <a href='/post/chute' target='_blank'>CHUTE</a> ");
	if (sistema.indexOf("Bloqueio") !== -1 || sistema.indexOf(" BLOCK ") !== -1) sistema = sistema.replace(/Bloqueio| BLOCK /, " <a href='/post/bloqueio' target='_blank'>BLOCK</a> ");
	if (sistema.indexOf("Apresamento") !== -1 || sistema.indexOf(" APRE ") !== -1) sistema = sistema.replace(/Apresamento| APRE /, " <a href='/post/apresamento' target='_blank'>APRE</a> ");
	if (sistema.indexOf("Esportes") !== -1 || sistema.indexOf(" ESP ") !== -1) sistema = sistema.replace(/Esportes| ESP /, " <a href='/post/esportes' target='_blank'>ESP</a> ");
	if (sistema.indexOf("Foco") !== -1 || sistema.indexOf(" FOCO ") !== -1) sistema = sistema.replace(/Foco| FOCO /, " <a href='/post/foco' target='_blank'>FOCO</a> ");

	if (sistema.indexOf("KD") !== -1) sistema = sistema.replace("KD", "<a href='/post/knockdown' target='_blank'>KD</a>");
	if (/aérea/i.test(sistema)) sistema = sistema.replace(/aérea/i, "<a href='/post/manobra-aerea' target='_blank'>Aérea</a>");
	if (/agachamento/i.test(sistema)) sistema = sistema.replace(/agachamento/i, "<a href='/post/manobra-de-agachamento' target='_blank'>Agachamento</a>");
	if (sistema.indexOf("Sustentado") !== -1) sistema = sistema.replace("Sustentado", "<a href='/post/apresamento-sustentado' target='_blank'>Sustentado</a>");
	if (sistema.indexOf("Básica de Híbrido Animal") !== -1) sistema = sistema.replace("Básica de Híbrido Animal", "<a href='/post/hibrido-animal#manobras-basicas' target='_blank'>Básica de Híbrido Animal</a>");
	else if (sistema.indexOf("Básica") !== -1) sistema = sistema.replace("Básica", "<a href='/post/manobras-basicas' target='_blank'>Básica</a>");
	if (sistema.indexOf("ABS") !== -1) sistema = sistema.replace("ABS", "<a href='/post/absorcao' target='_blank'>ABS</a>");
	if (sistema.indexOf("Dizzy") !== -1) sistema = sistema.replace("Dizzy", "<a href='/post/dizzy' target='_blank'>Dizzy</a>");
	if (/projétil/i.test(sistema)) sistema = sistema.replace(/projétil/i, "<a href='/post/manobra-de-projetil' target='_blank'>Projétil</a>");
	if (/dano agravado/i.test(sistema)) sistema = sistema.replace(/dano agravado/i, "<a href='/post/dano-agravado' target='_blank'>Dano Agravado</a>");
	if (/jump/i.test(sistema)) sistema = sistema.replace(/jump/i, "<a href='/post/jump' target='_blank'>Jump</a>");
	if (/chi/i.test(sistema)) sistema = sistema.replace(/chi/i, "<a href='/post/chi' target='_blank'>Chi</a>");
	if (/linha de visão/i.test(sistema)) sistema = sistema.replace(/linha de visão/i, "<a href='/post/linha-de-visao' target='_blank'>Linha de Visão</a>");
	return sistema;
}

//Foco usado nos cálculos: os antecedentes Cibernético e Criatura Sobrenatural substituem o Foco quando são maiores (dispensam Foco)
function focoEfetivo(npc) {
	return Math.max(parseInt(npc.Foco) || 0, npc["Cibernético"] || 0, npc["Criatura Sobrenatural"] || 0);
}

//Itens de Poder (post item-de-poder): cada item é um antecedente "Item de Poder (<nome do item>)" e as manobras que ele dá
//ficam no campo ItensDePoder da ficha, { "<nome do item>": "Manobra, Manobra" }. Manobra só do item (fora de ManobrasEspeciais)
//usa no lugar do Foco (ou da técnica da manobra, nos ataques de Chi de outra técnica) o maior entre o custo pago por ela no item
//e a técnica do lutador (npcComItem), e não conta no PC nem no XP;
//manobra que o lutador também aprendeu (está em ManobrasEspeciais) usa os valores dele, com +1 de dano enquanto porta o item.
function itensDePoder(npc) {
	const itens = [];
	(npc.Antecedentes || []).forEach(an => {
		const m = /^Item de Poder(?:\s*\((.*)\))?$/.exec((an.Nome || "").trim());
		if (!m) return;
		const nome = (m[1] || "").trim();
		const lista = (npc.ItensDePoder && npc.ItensDePoder[nome]) || "";
		itens.push({ Nome: nome, Nivel: Number(an.Valor) || 0, Manobras: (lista + "").split(/[,;]/).map(normalizarNomeManobra).filter(Boolean) });
	});
	return itens;
}

//item de poder que dá a manobra (ou undefined)
function itemDaManobra(npc, nome) {
	nome = normalizarNomeManobra(nome);
	return itensDePoder(npc).find(i => i.Manobras.includes(nome));
}

//manobras aprendidas (ManobrasEspeciais)
function manobrasAprendidas(npc) {
	return (npc.ManobrasEspeciais || "").split(/[,;]/).map(m => m.trim()).filter(Boolean);
}

//manobras que só o Item de Poder dá (não estão em ManobrasEspeciais)
function manobrasSoDoItem(npc) {
	const aprendidas = manobrasAprendidas(npc).map(normalizarNomeManobra);
	const lista = [];
	itensDePoder(npc).forEach(i => i.Manobras.forEach(m => { if (!aprendidas.includes(m) && !lista.includes(m)) lista.push(m); }));
	return lista;
}

//soma dos níveis de Item de Poder (cada ponto vale 1 PC, independente do efeito)
function nivelTotalItensDePoder(npc) {
	return itensDePoder(npc).reduce((total, i) => total + i.Nivel, 0);
}

//menor custo em Pontos de Poder de uma manobra (campo PP), o que o Item Mágico paga por ela; undefined se não tiver PP
function menorCustoPP(nome) {
	const m = manobras[nome];
	const custos = ((m && m.PP) || []).flatMap(pp => Object.values(pp)).filter(c => typeof c === "number");
	return custos.length ? Math.min(...custos) : undefined;
}

//Pontos de Poder que o item pagou pela manobra: o menor custo dela; sem PP (ex.: Dark Spark), o que sobra do nível do item
//depois das outras manobras dele
function custoManobraNoItem(item, nome) {
	const custo = menorCustoPP(nome);
	if (custo !== undefined) return custo;
	const outras = item.Manobras.filter(m => m !== nome).reduce((t, m) => t + (menorCustoPP(m) || 0), 0);
	return Math.max(0, item.Nivel - outras);
}

//cópia do lutador para calcular uma manobra só do item (post item-de-poder): no lugar do Foco (ou da técnica da manobra, se
//não for de Foco nem de arma) entra o MAIOR entre o custo pago pela manobra no item (custoManobraNoItem) e a técnica do próprio
//lutador (no Foco, o focoEfetivo, com Cibernético e Criatura Sobrenatural). Não é o nível total do item: item com várias
//manobras teria cada uma calculada com a soma dos custos de todas.
function npcComItem(npc, manobra, item) {
	const custo = custoManobraNoItem(item, normalizarNomeManobra(manobra.Nome || ""));
	const foco = Math.max(custo, focoEfetivo(npc));
	const copia = Object.assign({}, npc, { Foco: foco, "Cibernético": 0, "Criatura Sobrenatural": 0, Elemental: 0 });
	const tecnica = manobra.Tecnica;
	//Dark Spark tem fórmula própria: o 2º dano usa o custo no item (ou o Cibernético do lutador, se maior) e mantém Força + Apresamento no 1º
	if (manobra.Nome === "Dark Spark") copia.NivelItemDePoder = Math.max(custo, npc["Cibernético"] || 0);
	else if (tecnica && tecnica !== "Foco" && tecnica.indexOf("/") === -1 && typeof npc[tecnica] === "number") copia[tecnica] = Math.max(custo, npc[tecnica]);
	return copia;
}

//Arma Mágica com modificadores reforçados (entrada própria em armas, com o nome do item, como Fuenken e Furaiken) não pode ter
//manobras, e Item Mágico com manobras não reforça a arma (post item-de-poder). Devolve a mensagem de erro ou "".
function erroItemArmaComManobras(npc) {
	const ruins = itensDePoder(npc).filter(i => i.Manobras.length && armas[i.Nome] && (npc.Armas || []).includes(i.Nome));
	return ruins.map(i => `Item de Poder ${i.Nome}: arma reforçada não pode ter manobras`).join("; ");
}

//soma +1 a cada valor numérico do dano (ex.: "8/9" vira "9/10"); "-" e "Esp." ficam como estão
function somaDano(dano, bonus) {
	if (typeof dano === "number") return dano + bonus;
	return (dano + "").replace(/^(ABS)?(\d+)/, (m, abs, n) => (abs || "") + (parseInt(n) + bonus)).replace(/\/(\d+)/g, (m, n) => "/" + (parseInt(n) + bonus));
}

//manobra básica de Híbrido Animal (Claw, Bite, Horn, Tail Slash, Wing Slash, Tongue Slap/Hold/Disarm...)? Identificada pelo Sistema.
//Criaturas Sobrenaturais de nível 3 ou mais têm acesso a elas (post criatura-sobrenatural), com o dano pelo antecedente Criatura Sobrenatural (ver prepareNpc)
function isBasicaHibrido(nomeManobra) {
	const m = manobras[nomeManobra];
	return !!m && String(m.Sistema || "").startsWith("Básica de Híbrido Animal");
}

//valor de uma característica usada no alcance; Foco é substituído pelo Cibernético ou pela Criatura Sobrenatural, quando são maiores (focoEfetivo)
function valorAlcance(npc, nome) {
	nome = nome.trim();
	if (nome === "Foco") return focoEfetivo(npc);
	return parseInt(npc[nome]) || 0;
}

function calculaAlcance(npc, manobra) {
	if (manobra.Alcance === null || manobra.Alcance === undefined) return "";
	if (valorFixoRegex.test(manobra.Alcance)) return manobra.Alcance;
	if (typeof manobra.Alcance === "number") return manobra.Alcance;
	if (manobra.Alcance.indexOf("+") !== -1) {
		const split = manobra.Alcance.split("+");
		return valorAlcance(npc, split[0]) + valorAlcance(npc, split[1]);
	}
	return valorAlcance(npc, manobra.Alcance);
}

function calculaAlcanceArremesso(npc, arma) {
	if (arma.Alcance === null || arma.Alcance === undefined) return "";
	if (valorFixoRegex.test(arma.Alcance)) return arma.Alcance;
	if (typeof arma.Alcance === "number") return arma.Alcance;
	if (arma.Alcance.indexOf("+") !== -1) {
		const split = arma.Alcance.split("+");
		return parseInt(npc[split[0].trim()]) + parseInt(npc[split[1].trim()]);
	}
	return parseInt(npc[arma.Alcance]);
}

//valor da técnica usada por uma arma: técnica própria da ficha ou técnica básica (ex.: Soco); sem a técnica, vale 0
function tecnicaDaArma(npc, arma) {
	const nome = arma.Tecnica || arma.Nome;
	return getCaracteristica(npc.NovasTecnicas || [], nome) || npc[nome] || 0;
}

//Dark Spark aplica os modificadores do Garrote, se o lutador o portar
function modGarrote(npc, campo) {
	return npc.Armas && npc.Armas.indexOf("Garrote") !== -1 ? parseInt(armas["Garrote"][campo]) : 0;
}

function calculaVelocidade(npc, manobra) {
	if (semModificador(manobra.ModVel)) return "-";
	if (manobra.Nome === "Dark Spark") return npc.Destreza + parseInt(manobra.ModVel) + modGarrote(npc, "ModVel");
	if (manobra.ModVel === null || manobra.ModVel === undefined || manobra.ModVel === "Especial" || manobra.ModVel === "Esp.") return "Esp.";

	let modAtributo = 0;
	if (manobra.Tecnica === "Foco") {
		if (npc["Cibernético"] > 0)
			modAtributo = npc.Destreza > npc.Raciocinio ? npc.Destreza : npc.Raciocinio;
		else
			modAtributo = npc.Raciocinio;
	}
	else modAtributo = npc.Destreza;

	const modVel = parseInt(manobra.ModVel);
	return modAtributo + modVel;
}

function calculaVelocidadeArmaFogo(npc, arma) {
	return npc.Raciocinio + parseInt(arma.ModVel);
}

function calculaDanoArmaFogo(npc, arma) {
	if (arma.ModDano === "Especial") return "Esp.";
	const modTecnica = tecnicaDaArma(npc, arma);

	//metralhadoras e outras armas de vários hits
	if (typeof arma.ModDano === "string" && arma.ModDano.indexOf("/") !== -1) {
		const modDanos = arma.ModDano.split("/");
		return modDanos.map(d => modTecnica + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	return modTecnica + parseInt(arma.ModDano);
}

function calculaVelocidadeArma(npc, arma, manobra) {
	return npc.Destreza + parseInt(manobra.ModVel) + parseInt(arma.ModVel);
}

function calculaVelocidadeArmaDistancia(npc, arma) {
	return npc.Destreza + parseInt(arma.ModVel);
}

function calculaAlcanceArma(arma) {
	return parseInt(arma.Alcance || 1);
}

function calculaDanoArma(npc, arma, manobra) {
	if (!arma || !manobra) return "-";
	const modTecnica = tecnicaDaArma(npc, arma);

	if (manobra.Nome === "Aparar") {
		return "ABS" + (npc["Vigor"] + npc["Bloqueio"] + tecnicaDaArma(npc, arma));
	}

	if (manobra.ModDano === undefined || arma.ModDano === undefined || semModificador(manobra.ModDano) || semModificador(arma.ModDano)) return "-";

	//dano de manobras que dão vários hits
	if (typeof manobra.ModDano === "string" && manobra.ModDano.indexOf("/") !== -1) {
		const modDanos = manobra.ModDano.split("/");
		return modDanos.map(d => npc.Forca + modTecnica + arma.ModDano + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	return npc.Forca + modTecnica + arma.ModDano + parseInt(manobra.ModDano);
}

function calculaDanoArmaDistancia(npc, arma) {
	const modTecnica = tecnicaDaArma(npc, arma);
	return npc.Forca + modTecnica + arma.ModDano;
}

function calculaDanoTripleBlow(npc, manobra) {
	const arma = buscarArma(manobra.Tecnica, npc);
	if (!arma) return "-";
	const danoArma = npc["Força"] + tecnicaDaArma(npc, arma) + arma.ModDano;
	return danoArma + "/" + danoArma + "/" + (npc["Força"] + npc["Chute"] + 1);
}

function buscarArma(str, npc) {
	if (npc.Armas === undefined || npc.Armas === null || npc.Armas.length === 0) return undefined;

	const tecnicas = str.split("/");
	let maiorTecnica = 0;
	let nomeTecnica = "";
	tecnicas.forEach(t => {
		if (t && npc[t] > maiorTecnica) {
			maiorTecnica = npc[t];
			nomeTecnica = t;
		}
	});

	const armasPossiveis = ARMAS_ARRAY.filter(a => a.Tecnica === nomeTecnica || a.Nome === nomeTecnica);
	for (let i = 0; i < armasPossiveis.length; i++) {
		if (npc.Armas.find(a => a === armasPossiveis[i].Nome)) {
			return armasPossiveis[i];
		}
	}
}

function calculaDano(npc, manobra) {

	if (manobra.Nome === "Bushin Musou Renge") {
		let maiorTecnica = npc["Soco"];
		if (npc["Chute"] > maiorTecnica) maiorTecnica = npc["Chute"];
		if (npc["Apresamento"] > maiorTecnica) maiorTecnica = npc["Apresamento"];
		const total = npc["Força"] + maiorTecnica + 4;
		return `${total}/${total}/${total}`;
	}

	if (manobra.Nome === "Baton Throw") {
		const arma = armas[npc.Armas[0]];
		return (npc["Força"] + npc["Apresamento"]) + 2 + arma.ModDano;
	}

	if (manobra.Nome === "Air Baton Throw") {
		const arma = armas[npc.Armas[0]];
		return (npc["Força"] + npc["Apresamento"]) + 4 + arma.ModDano;
	}

	if (manobra.Nome === "Triple Strike")
		return (npc["Força"] + npc["Soco"]) + "/" + (npc["Força"] + npc["Soco"]) + "/" + (npc["Força"] + npc["Chute"] + 1);

	if (manobra.Nome === "Elemental Explosion")
		return (npc.Forca + npc.Esportes - 1) + "/" + (npc.Inteligencia + npc.Foco - 1);

	if (manobra.Nome === "Dark Spark")
		return (npc.Forca + npc.Apresamento + modGarrote(npc, "ModDano")) + "/" + (npc.Inteligencia + (npc.NivelItemDePoder || npc["Cibernético"] || 0) + 3);

	if (manobra.Nome === "Elemental Rage")
		return npc.Inteligencia + npc.Apresamento + 3;

	if (manobra.Nome === "Tameshiwari")
		return (npc["Força"] + npc["Soco"]) * 2;

	if (manobra.Nome === "Triple Blow") return calculaDanoTripleBlow(npc, manobra);

	//Cross Counter é Manobra de Bloqueio (ABS com Bloqueio -2) e depois contra-ataca com um soco
	if (manobra.Nome === "Cross Counter")
		return "ABS" + (npc["Vigor"] + npc["Bloqueio"] - 2) + " e " + (npc["Força"] + npc["Soco"] + parseInt(manobra.ModDano));

	if (manobra.Nome === "Maka Wara")
		return npc["Vigor"] + npc["Bloqueio"] - 3;

	if (manobra.Nome === "Bloqueio")
		return "ABS" + (npc["Vigor"] + npc["Bloqueio"]);

	if (manobra.Nome === "Grappling Defense")
		return "ABS" + (npc["Vigor"] + npc["Apresamento"]);

	if (manobra.Nome === "San He")
		return "ABS" + (npc["Vigor"] + (npc["Bloqueio"] * 2));

	if (manobra.Nome === "Kick Defense" || manobra.Nome === "Punch Defense")
		return "ABS" + (npc["Vigor"] + npc["Bloqueio"] + 4) + " ou " + (npc["Vigor"] + npc["Bloqueio"] - 2);

	if (manobra.Nome === "Weapon Defense")
		return "ABS arma + " + (npc["Vigor"] + npc["Bloqueio"] + 4) + " ou arma + " + (npc["Vigor"] + npc["Bloqueio"] - 2);

	if (manobra.Nome === "Stone")
		return npc["Força"] + npc["Foco"];

	if (manobra.Nome === "Chi Push")
		return npc["Raciocínio"] + npc["Foco"] + 3;

	if (manobra.ModDano === null || manobra.ModDano === undefined || semModificador(manobra.ModDano)) return "-";
	if (manobra.ModDano === "Especial") return "Esp.";

	let modAtributo = 0;
	let modTecnica = undefined;
	if (manobra.Tecnica === "Foco" || manobra.Tecnica === "Cibernético" || manobra.Tecnica === "Cibernetico") {
		modAtributo = npc.Inteligencia;
		modTecnica = focoEfetivo(npc);
	}
	else modAtributo = npc.Forca;

	if (modTecnica === undefined)
		modTecnica = npc[manobra.Tecnica];

	//calculando dano de manobras com armas
	if (modTecnica === undefined) {
		if (manobra.Tecnica.indexOf("/") !== -1) {
			const arma = buscarArma(manobra.Tecnica, npc);
			if (arma) return calculaDanoArma(npc, arma, manobra);

			//técnicas alternativas sem arma (ex.: Bite com "Híbrido Animal/Mordida"): vale a maior que o personagem tiver
			const valores = manobra.Tecnica.split("/").map(t => npc[t.trim()]).filter(v => typeof v === "number");
			if (!valores.length) return "-";
			return modAtributo + Math.max(...valores) + parseInt(manobra.ModDano);
		}

		const arma = ARMAS_ARRAY.find(a => a.Tecnica === manobra.Tecnica || a.Nome === manobra.Tecnica);
		if (!arma) return "-";

		if (manobra.Nome === "Aparar") {
			let abs = npc["Vigor"] + npc["Bloqueio"] + tecnicaDaArma(npc, arma);
			if (arma.Nome === "Escudo") abs += 3;
			return "ABS" + abs;
		}

		return calculaDanoArma(npc, arma, manobra);
	}

	//calculando dano de manobras de múltiplo impacto
	if (typeof manobra.ModDano === "string" && manobra.ModDano.indexOf("/") !== -1) {
		const modDanos = manobra.ModDano.split("/");
		return modDanos.map(d => modAtributo + modTecnica + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	const modDano = parseInt(manobra.ModDano);
	return modAtributo + modTecnica + modDano;
}

function calculaMovimentoArma(npc, arma, manobra) {
	if (manobra.ModMov === null || manobra.ModMov === undefined || semModificador(manobra.ModMov) || arma.ModMov === null || arma.ModMov === undefined || semModificador(arma.ModMov)) return "-";
	if (valorFixoRegex.test(manobra.ModMov) || valorFixoRegex.test(arma.ModMov)) return manobra.ModMov;

	const modMov = parseInt(manobra.ModMov);
	const movFinal = npc.Esportes + modMov + parseInt(arma.ModMov);
	return movFinal > 0 ? movFinal : 0;
}

function calculaMovimentoArmaDistancia(npc, arma) {
	if (arma.ModMov === null || arma.ModMov === undefined || semModificador(arma.ModMov)) return "-";
	const movFinal = npc.Esportes + parseInt(arma.ModMov);
	return movFinal > 0 ? movFinal : 0;
}

//ModMov "<Técnica>+N" ou "<Técnica>-N" (ex.: "Foco+2"): o movimento parte da técnica no lugar de Esportes
const baseMovRegex = /^(\p{L}+)\s*([+-]\s*\d+)$/u;

//valor de uma técnica usada no movimento; Cibernético, Elemental e Criatura Sobrenatural substituem o Foco quando são maiores
function valorMovimento(npc, nome) {
	const valor = valorAlcance(npc, nome);
	if (nome.trim() === "Foco") return Math.max(valor, npc["Elemental"] || 0);
	return valor;
}

function calculaMovimento(npc, manobra) {
	if (manobra.ModMov === null || manobra.ModMov === undefined || semModificador(manobra.ModMov)) return "-";
	if (manobra.ModMov === "Especial") return "Esp.";
	if (valorFixoRegex.test(manobra.ModMov)) return manobra.ModMov;
	if (typeof manobra.ModMov === "string" && manobra.ModMov.indexOf("/") !== -1)//ex.: "Um/-2"
		return manobra.ModMov.split("/").map(mod => calculaMovimento(npc, { ModMov: valorFixoRegex.test(mod) ? mod : parseInt(mod) })).join("/");

	const tecnica = /^\+(\p{L}+)$/u.exec(manobra.ModMov);//ex.: "+Foco" (Esportes + Foco)
	if (tecnica && typeof npc[tecnica[1]] === "number")
		return npc.Esportes + valorMovimento(npc, tecnica[1]);

	const base = baseMovRegex.exec(manobra.ModMov);//ex.: "Foco+2" (Foco no lugar de Esportes, + 2)
	if (base && typeof npc[base[1]] === "number") {
		const movBase = valorMovimento(npc, base[1]) + (parseInt(base[2].replace(/\s/g, "")) || 0);
		return movBase > 0 ? movBase : 0;
	}

	const modMov = parseInt(manobra.ModMov);
	const movFinal = npc.Esportes + modMov;
	return movFinal > 0 ? movFinal : 0;
}

function normalizarNomeManobra(nome) {
	return nome
		.trim()
		.replace(/-/g, " ")
		.toLowerCase()
		.replace(/(^|\s)(\S)/g, (match, espaco, letra) => espaco + letra.toUpperCase());
}

//Parâmetro buff da ficha (?buff=1, ?buff=-2): versão temporária do lutador com o modificador em todos os atributos, técnicas
//(inclusive as Novas Técnicas), Chi e Força de Vontade, e o dobro dele na Saúde. Mínimos: atributos 1, técnicas 0, Chi e FdV os
//iniciais do estilo (chiFdVEstilos, em scripts.js), Saúde 10; máximos: 8 nos atributos e técnicas, 10 no Chi e na FdV, 20 na Saúde.
//Valor original já fora desses limites fica como limite (o buff nunca o leva na direção contrária). Totais mínimos: técnicas 8
//(inclusive Novas Técnicas); Atributos Físicos 10, ou 8 nos estilos mentais (Kabaddi, Soul Power), que têm Mentais no mínimo 10.
//Manobra que tinha os pré-requisitos (campo PR) e deixou de ter sai da ficha e da tabela, assim como as que dependem dela
//e os combos que usam qualquer uma delas. Manobras do Item de Poder não saem (o item as dá).
//Posto, Glória e Honra também recebem o modificador: Posto, Glória e Honra entre 1 e 10, com Glória + Honra no mínimo 3.
//Buff positivo ganha combos "Bloqueio para <manobra que causa dano>", um por ponto (adicionaCombosBuff).
const BUFF_ATRIBUTOS = ["Forca", "Destreza", "Vigor", "Carisma", "Manipulacao", "Aparencia", "Percepcao", "Inteligencia", "Raciocinio"];
const BUFF_TECNICAS = ["Soco", "Chute", "Apresamento", "Bloqueio", "Esportes", "Foco"];

function semAcentoBuff(texto) {
	return (texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
}

//chave de manobras.js com a grafia exata (as fichas às vezes diferem só em maiúsculas)
function chaveManobra(nome) {
	const alvo = (nome || "").trim().toLowerCase();
	return Object.keys(manobras).find(k => k.toLowerCase() === alvo);
}

//valor de um pré-requisito com nível ("Soco", "Força", "Espada", "Paranormal"...) no lutador; 0 se ele não tiver
function valorPreRequisito(npc, chave) {
	if (chave === "Soco e/ou Chute") return Math.max(npc.Soco || 0, npc.Chute || 0);
	const campo = semAcentoBuff(chave).replace(/\s+/g, "");
	if (BUFF_TECNICAS.includes(campo) || BUFF_ATRIBUTOS.includes(campo) || typeof npc[campo] === "number") return Number(npc[campo]) || 0;
	const nova = (npc.NovasTecnicas || []).find(nt => nt.Nome === chave);
	if (nova) return Number(nova.Valor) || 0;
	if (chave === "Arma Branca") return Math.max(0, ...(npc.NovasTecnicas || []).map(nt => Number(nt.Valor) || 0));
	//antecedente: "Elemental" vale qualquer Elemental; "Elemental (Ar ou Eletricidade)", "Elemental (Terra, Gelo ou Planta)" valem
	//para qualquer um dos citados e "Elemental (Qualquer)", para todos
	const m = /^(.+?)\s*\((.+)\)$/.exec(chave);
	const opcoes = m ? m[2].split(/\s*,\s*|\s+ou\s+/).map(o => o.trim().toLowerCase()) : [];
	const an = (npc.Antecedentes || []).find(a => {
		const nome = (a.Nome || "").trim();
		if (nome === chave || (!m && nome.startsWith(chave + " ("))) return true;
		if (!m) return false;
		const n = /^(.+?)\s*\((.+)\)$/.exec(nome);
		const base = n ? n[1] : nome;
		return base === m[1] && (opcoes.includes("qualquer") || (n && opcoes.includes(n[2].trim().toLowerCase())));
	});
	if (an) return Number(an.Valor) || 0;
	return 0;//o lutador não tem (técnica de arma, antecedente, habilidade omitida na ficha...)
}

//o lutador cumpre o pré-requisito? (manobras = nomes, em minúsculas, das manobras que ele tem); manobra que não está em
//manobras.js (ex.: "Ansatsuken") conta como cumprida. Só sai a manobra cujo PR a ficha original cumpria (aplicarBuff), então
//pré-requisito que o lutador não tem nem sem o buff não derruba nada
function cumprePreRequisito(npc, manobrasNpc, pr) {
	if (Array.isArray(pr)) return pr.every(item => cumprePreRequisito(npc, manobrasNpc, item));
	if (typeof pr === "string" || pr.Manobra) {
		const nome = typeof pr === "string" ? pr : pr.Manobra;
		return !chaveManobra(nome) || manobrasNpc.includes(nome.toLowerCase());
	}
	if (pr.Ou) return pr.Ou.some(item => cumprePreRequisito(npc, manobrasNpc, item));
	return Object.keys(pr).filter(k => k !== "Obs").every(k => {
		const valor = valorPreRequisito(npc, k);
		return valor >= pr[k];
	});
}

//buff negativo que deixou o total do grupo abaixo do mínimo: devolve pontos, um por vez, a quem perdeu mais (empate: maior valor
//original), sem passar do valor original; se o total original já era menor que o mínimo, o mínimo é o total original
function restauraTotalBuff(itens, originais, minimo) {
	const soma = () => itens.reduce((t, it) => t + (Number(it.obj[it.k]) || 0), 0);
	const alvo = Math.min(minimo, originais.reduce((t, v) => t + v, 0));
	while (soma() < alvo) {
		let melhor = -1;
		itens.forEach((it, i) => {
			const perda = originais[i] - (Number(it.obj[it.k]) || 0);
			if (perda <= 0) return;
			const perdaMelhor = melhor < 0 ? -1 : originais[melhor] - (Number(itens[melhor].obj[itens[melhor].k]) || 0);
			if (perda > perdaMelhor || (perda === perdaMelhor && originais[i] > originais[melhor])) melhor = i;
		});
		if (melhor < 0) break;
		itens[melhor].obj[itens[melhor].k] = (Number(itens[melhor].obj[itens[melhor].k]) || 0) + 1;
	}
}

//buff positivo: um combo "Bloqueio para <manobra>" por ponto de buff, com as primeiras manobras especiais da ficha (na ordem de
//ManobrasEspeciais) que causam dano (ModDano numérico ou multi-hit, como "1/1") e podem entrar em combo; pula combos que a ficha
//já tem e para quando acabam as manobras
function adicionaCombosBuff(npc, buff) {
	const existentes = (npc.Combos || "").split(/[,;]/).map(c => c.trim().toLowerCase()).filter(Boolean);
	const novos = [];
	for (const nome of manobrasAprendidas(npc)) {
		if (novos.length >= buff) break;
		const chave = chaveManobra(nome);
		const manobra = chave && manobras[chave];
		if (!manobra || manobra.Sistema === "Básica") continue;
		const dano = manobra.ModDano;
		if (!(typeof dano === "number" || /^-?\d+(\/-?\d+)+$/.test(String(dano)))) continue;
		if ((manobra.Desvantagens || []).includes("Não entra em combo")) continue;
		const combo = `Bloqueio para ${chave}`;
		if (!existentes.includes(combo.toLowerCase())) novos.push(combo);
	}
	if (!novos.length) return;
	const separador = (npc.Combos || "").includes(";") ? "; " : ", ";
	npc.Combos = [npc.Combos || ""].concat(novos).map(c => c.trim()).filter(Boolean).join(separador);
}

function aplicarBuff(npc, parametro) {
	const buff = parseInt(parametro, 10);
	if (!buff) return npc;
	const original = JSON.parse(JSON.stringify(npc));
	//limites: o valor original vale como limite se já estiver fora deles (o buff nunca o leva na direção contrária)
	const ajusta = (valor, minimo, maximo, passo = buff) => {
		const v = Number(valor) || 0;
		return Math.min(Math.max(v + passo, Math.min(minimo, v)), Math.max(maximo, v));
	};
	const iniciais = (typeof chiFdVEstilos !== "undefined" && chiFdVEstilos[String(npc.Estilo || "").split("(")[0].trim()]) || { Chi: 0, FdV: 0 };
	BUFF_ATRIBUTOS.forEach(k => npc[k] = ajusta(npc[k], 1, 8));
	BUFF_TECNICAS.forEach(k => npc[k] = ajusta(npc[k], 0, 8));
	(npc.NovasTecnicas || []).forEach(nt => nt.Valor = ajusta(nt.Valor, 0, 8));
	npc.Chi = ajusta(npc.Chi, iniciais.Chi, 10);
	npc.ForcaVontade = ajusta(npc.ForcaVontade, iniciais.FdV, 10);
	npc.Saude = ajusta(npc.Saude, 10, 20, buff * 2);
	if (typeof npc.Posto === "number") npc.Posto = ajusta(npc.Posto, 1, 10);
	npc.Gloria = ajusta(npc.Gloria, 1, 10);
	npc.Honra = ajusta(npc.Honra, 1, 10);
	//totais mínimos por grupo (técnicas 8; físicos 10, ou 8 nos estilos mentais, que têm mentais 10; Glória + Honra 3)
	const campos = (obj, chaves) => chaves.map(k => ({ obj, k }));
	restauraTotalBuff(campos(npc, ["Gloria", "Honra"]), [Number(original.Gloria) || 0, Number(original.Honra) || 0], 3);
	const tecnicas = campos(npc, BUFF_TECNICAS).concat((npc.NovasTecnicas || []).map(nt => ({ obj: nt, k: "Valor" })));
	const tecnicasOriginais = BUFF_TECNICAS.map(k => Number(original[k]) || 0).concat((original.NovasTecnicas || []).map(nt => Number(nt.Valor) || 0));
	restauraTotalBuff(tecnicas, tecnicasOriginais, 8);
	const fisicos = ["Forca", "Destreza", "Vigor"], mentais = ["Percepcao", "Inteligencia", "Raciocinio"];
	const mental = typeof estiloMental === "function" && estiloMental(npc);
	restauraTotalBuff(campos(npc, fisicos), fisicos.map(k => Number(original[k]) || 0), mental ? 8 : 10);
	if (mental) restauraTotalBuff(campos(npc, mentais), mentais.map(k => Number(original[k]) || 0), 10);

	//manobras perdidas: tinha o pré-requisito na ficha original e não tem mais (repete até estabilizar, pelas dependências)
	const doItem = manobrasSoDoItem(npc).map(m => m.toLowerCase());
	const antes = manobrasAprendidas(original).map(m => m.toLowerCase()).concat(doItem);
	let atuais = antes.slice();
	const perdidas = [];
	let mudou = true;
	while (mudou) {
		mudou = false;
		manobrasAprendidas(npc).forEach(m => {
			const chave = chaveManobra(m);
			const pr = chave && manobras[chave].PR;
			if (!pr || perdidas.includes(m.toLowerCase())) return;
			if (cumprePreRequisito(original, antes, pr) && !cumprePreRequisito(npc, atuais, pr)) {
				perdidas.push(m.toLowerCase());
				atuais = atuais.filter(a => a !== m.toLowerCase() || doItem.includes(a));
				mudou = true;
			}
		});
	}
	if (perdidas.length) {
		npc.ManobrasEspeciais = manobrasAprendidas(npc).filter(m => !perdidas.includes(m.toLowerCase())).join(", ");
		const usaPerdida = combo => combo.split(/\s+para\s+/i).some(trecho =>
			perdidas.includes(trecho.replace(/\(dizzy\)/ig, "").replace(/\b\d+x\b/ig, "").trim().toLowerCase()));
		npc.Combos = (npc.Combos || "").split(/[,;]/).map(c => c.trim()).filter(c => c && !usaPerdida(c)).join(", ");
	}
	npc.ManobrasPerdidasBuff = perdidas;
	if (buff > 0) adicionaCombosBuff(npc, buff);
	npc.Nome = `${npc.Nome} (buff ${buff > 0 ? "+" : ""}${buff})`;
	return calcPC(npc);
}

//antecedentes únicos: afetam manobras (prepareNpc) e as regras de criação do XP (calcXP, em scripts.js; só o primeiro da ficha)
const antecedentesUnicos = ["Híbrido Animal", "Elemental", "Irmão das Sombras", "Espectro", "Herança de Clã", "Cibernético", "Tarkatan", "Shokan", "Centaurian", "Paranormal", "Fúria Assassina", "Despertar", "Sub-Elemental", "Criatura Sobrenatural"];

function prepareNpc(npc) {
	//injetando atributos novos no objeto principal
	if (npc.NovasTecnicas) npc.NovasTecnicas.forEach((v, i, a) => npc[v.Nome] = v.Valor);
	if (npc.NovosTalentos) npc.NovosTalentos.forEach((v, i, a) => npc[v.Nome] = v.Valor);
	if (npc.NovasPericias) npc.NovasPericias.forEach((v, i, a) => npc[v.Nome] = v.Valor);
	if (npc.NovosConhecimentos) npc.NovosConhecimentos.forEach((v, i, a) => npc[v.Nome] = v.Valor);

	//adicionando duplicatas para campos com acentos
	npc["Força"] = npc.Forca;
	npc["Manipulação"] = npc.Manipulacao;
	npc["Aparência"] = npc.Aparecia;
	npc["Percepção"] = npc.Percepcao;
	npc["Raciocínio"] = npc.Raciocinio;

	//técnicas básicas omitidas na ficha valem 0
	["Soco", "Chute", "Bloqueio", "Apresamento", "Esportes", "Foco"].forEach(t => { if (npc[t] === undefined) npc[t] = 0; });

	//injetando antecedentes únicos (antecedentesUnicos, acima de prepareNpc)
	antecedentesUnicos.forEach((v, i, a) => {
		//aceita detalhe entre parênteses, ex.: "Elemental (Fogo)"
		const antecedente = npc.Antecedentes.find(a => a.Nome === v || a.Nome.startsWith(v + " ("));
		if (antecedente) npc[v] = antecedente.Valor
	});

	//corrigindo nomes
	if (npc["Irmãos das Sombras"] > npc["Irmão das Sombras"]) npc["Irmão das Sombras"] = npc["Irmãos das Sombras"];
	if (npc["Herança do Clã"] > npc["Herança de Clã"]) npc["Herança de Clã"] = npc["Herança do Clã"];
	if (npc["Centaurean"] > npc["Centaurian"]) npc["Centaurian"] = npc["Centaurean"];
	if (npc["Sub-Elemental"] > npc["Elemental"]) npc["Elemental"] = npc["Sub-Elemental"];

	//compensando antecedentes equivalentes
	if (npc["Tarkatan"]) npc["Híbrido Animal"] = npc["Tarkatan"];
	if (npc["Irmão das Sombras"]) npc["Herança de Clã"] = npc["Irmão das Sombras"];
	if (npc["Centaurian"]) npc["Híbrido Animal"] = npc["Centaurian"];
	if (npc["Shokan"]) npc["Híbrido Animal"] = npc["Shokan"];
	//Criatura Sobrenatural 3+ usa o antecedente no dano das manobras de Híbrido Animal, como os Híbridos (post criatura-sobrenatural)
	if ((npc["Criatura Sobrenatural"] || 0) >= 3 && !npc["Híbrido Animal"]) npc["Híbrido Animal"] = npc["Criatura Sobrenatural"];

	if (npc["Sub-Elemental"]) npc["Elemental"] = npc["Sub-Elemental"];
	return npc;
}

// Mensagem de erro exibida na coluna Especial da tabela, sem interromper a montagem.
function erroTabela(msg) {
	return `<span style="color:red;font-weight:bold;">${msg}</span>`;
}

//Manobras básicas sem arma que o lutador pode usar: as de soco (Jab, Strong, Fierce) só com Soco 1 ou mais,
//as de chute (Short, Forward, Roundhouse) só com Chute 1 ou mais e Apresamento só com Apresamento 1 ou mais (ex.: mascotes canídeos não socam, chutam nem apresam).
function getManobrasBasicas(npc) {
	const basicas = [];
	if (npc.Soco > 0) basicas.push("Jab", "Strong", "Fierce");
	//Boxing Punches: os 3 socos básicos novos logo depois dos básicos de soco
	if (/\bBoxing Punches\b/.test(npc.ManobrasEspeciais || "")) basicas.push("Cross/hook", "Straight", "Uppercut");
	if (npc.Chute > 0) basicas.push("Short", "Forward", "Roundhouse");
	if (npc.Apresamento > 0) basicas.push("Apresamento");
	return basicas.concat(["Bloqueio", "Movimento"]);
}

//Telekinesis com arma branca (post telekinesis): Velocidade, Movimento e Custo de Telekinesis, Alcance igual a Foco,
//Dano da arma com modificador +0, com Inteligência no lugar de Força e Raciocínio no lugar de Destreza
//Coluna Especial da tabela de manobras (só a geral): texto com mais de 32 caracteres aparece resumido, com uma seta;
//clicar em qualquer ponto da célula mostra o texto completo (com os links) e recolhe a que estava aberta
const LIMITE_ESPECIAL = 32;
const SETA_ESPECIAL = `<svg class="seta-especial" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 7v9M8 12.5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function celulaEspecial(sistemaHtml, limite = LIMITE_ESPECIAL) {
	const texto = (sistemaHtml || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
	if (texto.length <= limite) return `<td class="especial">${sistemaHtml || ""}</td>`;
	const resumo = texto.substring(0, limite).trim() + "…";
	return `<td class="especial-longa" title="Clique para ver o texto completo"><span class="especial-resumo">${resumo}</span><span class="especial-completo">${sistemaHtml}</span>${SETA_ESPECIAL}</td>`;
}

if (typeof document !== "undefined" && document.addEventListener) {
	document.addEventListener("click", (e) => {
		const celula = e.target.closest ? e.target.closest("#tbCalculada td.especial-longa") : null;
		if (!celula) return;
		const aberta = celula.classList.contains("expandida");
		if (aberta && e.target.closest("a")) return; //link do texto completo: só segue o link
		document.querySelectorAll("#tbCalculada td.especial-longa.expandida").forEach(td => td.classList.remove("expandida"));
		if (!aberta) celula.classList.add("expandida");
	});
}

function linhasTelekinesisArmas(npc) {
	const telekinesis = manobras["Telekinesis"];
	if (!telekinesis || !npc.ManobrasEspeciais || !npc.Armas) return "";
	const temTelekinesis = npc.ManobrasEspeciais.split(/[,;]/).concat(manobrasSoDoItem(npc)).some(m => normalizarNomeManobra(m) === "Telekinesis");
	if (!temTelekinesis) return "";

	telekinesis.Nome = "Telekinesis";
	const mental = Object.assign({}, npc, { Forca: npc.Inteligencia, "Força": npc.Inteligencia, Destreza: npc.Raciocinio });
	const armasDeFogo = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"];

	let html = "";
	npc.Armas.forEach((v) => {
		const arma = armas[v.trim()];
		if (!arma || armasDeFogo.includes(arma.Tecnica)) return;

		let dano;
		if (arma.Tecnica === "Arco" || arma.Tecnica === "Arquearia" || arma.Tecnica === "Besta")
			dano = mental.Destreza + tecnicaDaArma(npc, arma) + arma.ModDano;
		else
			dano = calculaDanoArma(mental, arma, { ModDano: 0 });

		html += `<tr><td>${v.trim()} ${GeraHtmlLink("Telekinesis")}</td>
			<td>${calculaVelocidade(npc, telekinesis)}</td>
			<td>${dano}</td>
			<td>${calculaMovimento(npc, telekinesis)}</td>
			<td>${npc.Foco}</td>
			<td>${telekinesis.Chi} Chi</td>
			${celulaEspecial(estilizaSistema("Projétil. A arma volta às mãos do dono ao final do turno, a menos que tenha uma falha crítica no teste de dano." + (arma.Sistema ? " " + arma.Sistema : "")))}</tr>`;
	});
	return html;
}

//Buffs e passivas (manobras que não consomem o turno: jogadas em conjunto com outra carta, como Toughskin e Psychokinetic Channeling,
//ou passivas, como Kippup e Breakfall) vão para a tabela própria (Buffs/Passivas, Custo, Efeito). Por padrão, são as manobras sem nenhum
//modificador numérico de Vel, Dano e Mov; o campo Buff (true/false) decide as exceções (Flight e Bull Horn consomem o turno: Buff: false)
function isBuffPassiva(manobra) {
	if (typeof manobra.Buff === "boolean") return manobra.Buff;
	const numerico = (v) => typeof v === "number" || /^\s*[+-]?\d/.test(v || "");
	return !numerico(manobra.ModVel) && !numerico(manobra.ModDano) && !numerico(manobra.ModMov);
}

//Colunas Alc. e Custo sem nenhum valor (vazio ou "-") saem da tabela; cada uma que sai aumenta o limite da coluna Especial
//(Alc. +3, Custo +7), e as células da Especial são remontadas com o novo limite. Linhas com colspan perdem as colunas removidas.
const COLUNAS_OPCIONAIS = [{ indice: 4, titulo: "Alc.", bonusLimite: 3 }, { indice: 5, titulo: "Custo", bonusLimite: 7 }];

function conteudoCelula(td) {
	return td.replace(/^<td[^>]*>/, "").replace(/<\/td>$/, "");
}

function celulaVazia(td) {
	const texto = conteudoCelula(td).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
	return texto === "" || texto === "-";
}

function celulasDaLinha(inner) {
	return inner.match(/<td[^>]*>[\s\S]*?<\/td>/g) || [];
}

//devolve { html, titulos } da tabela geral sem as colunas opcionais vazias
function removeColunasVazias(html, titulos) {
	const linhas = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m => celulasDaLinha(m[1])).filter(c => c.length === titulos.length);
	const removidas = COLUNAS_OPCIONAIS.filter(col => linhas.every(c => celulaVazia(c[col.indice])));
	if (!removidas.length) return { html, titulos };

	const indices = removidas.map(col => col.indice);
	const limite = LIMITE_ESPECIAL + removidas.reduce((soma, col) => soma + col.bonusLimite, 0);
	const total = titulos.length - removidas.length;
	html = html.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (linha, atributos, inner) => {
		const celulas = celulasDaLinha(inner);
		if (celulas.length !== titulos.length) return linha.replace(/colspan=(['"]?)\d+\1/g, `colspan='${total}'`);
		const novas = celulas.filter((c, i) => !indices.includes(i)).map((c) => {
			if (!/^<td class="especial(-longa)?"/.test(c)) return c;
			const completo = c.match(/<span class="especial-completo">([\s\S]*)<\/span><svg class="seta-especial"/);
			return celulaEspecial(completo ? completo[1] : conteudoCelula(c), limite);
		});
		return `<tr${atributos}>${novas.join("")}</tr>`;
	});
	return { html, titulos: titulos.filter((t, i) => !indices.includes(i)) };
}

function custoManobra(manobra) {
	let custo = "";
	if (manobra.Chi > 0) custo += " " + manobra.Chi + " Chi<br />";
	if (manobra.FdV > 0) custo += " " + manobra.FdV + " FdV ";
	return custo;
}

function carregarTabela(npc) {

	npc = prepareNpc(npc);

	//preenchendo manobras básicas
	const manobrasBasicas = getManobrasBasicas(npc);

	let html = "";
	manobrasBasicas.forEach((v) => {
		const manobra = manobras[v.trim()];
		if (!manobra) {
			html += `<tr><td>${v.trim()}</td><td></td><td></td><td></td><td></td><td></td><td>${erroTabela("Manobra " + v.trim() + " não encontrada!")}</td></tr>`;
			return;
		}
		manobra.Nome = v.trim();

		html += `<tr><td>${v.trim()}</td>
			<td>${calculaVelocidade(npc, manobra)}</td>
			<td>${calculaDano(npc, manobra)}</td>
			<td>${calculaMovimento(npc, manobra)}</td>
			<td></td>
			<td></td>
			${celulaEspecial(estilizaSistema(manobra.Sistema))}</tr>`;
	})
	//as básicas de Híbrido Animal (montadas com as especiais) entram aqui, logo depois das básicas comuns
	const fimBasicas = html.length;
	let htmlHibridas = "";

	if (npc.Armas != null && npc.Armas != undefined) {
		npc.Armas.forEach((v) => {
			const arma = armas[v.trim()];
			if (!arma) {
				html += `<tr><td>${v.trim()}</td><td></td><td></td><td></td><td></td><td></td><td>${erroTabela("Arma " + v.trim() + " não encontrada!")}</td></tr>`;
				return;
			}

			const armasDeFogo = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"];
			if (armasDeFogo.includes(arma.Tecnica)) {
				html += `<tr><td><a href='/post/armas-de-fogo'>${v.trim()}</a></td>
					<td>${calculaVelocidadeArmaFogo(npc, arma)}</td>
					<td>${calculaDanoArmaFogo(npc, arma)}</td>
					<td>-</td>
					<td>${arma.Alcance || "-"}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(arma.Sistema))}</tr>`;
			}
			else if (arma.Tecnica === "Arco" || arma.Tecnica === "Arquearia") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${v.trim()}</a></td>
					<td>${calculaVelocidadeArma(npc, arma, { ModVel: 0 })}</td>
					<td>${npc.Destreza + npc["Arco"] + arma.ModDano}</td>
					<td>${calculaMovimentoArmaDistancia(npc, arma)}</td>
					<td>${calculaAlcanceArremesso(npc, arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(arma.Sistema))}</tr>`;
			}
			else if (arma.Tecnica === "Besta") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${v.trim()}</a></td>
					<td>${calculaVelocidadeArmaFogo(npc, arma)}</td>
					<td>${npc.Destreza + npc["Besta"] + arma.ModDano}</td>
					<td>-</td>
					<td>${arma.Alcance}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(arma.Sistema))}</tr>`;
			}
			else if (arma.Tecnica === "Arremesso") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${v.trim()}</a></td>
					<td>${calculaVelocidadeArmaDistancia(npc, arma)}</td>
					<td>${calculaDanoArmaDistancia(npc, arma)}</td>
					<td>${calculaMovimentoArmaDistancia(npc, arma)}</td>
					<td>${calculaAlcanceArremesso(npc, arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(arma.Sistema))}</tr>`;
			}
			else if (arma.Tecnica === "Apresamento") {
				html += `<tr><td><a href='/post/armas-brancas'>${v.trim()}</a></td>
					<td>${calculaVelocidadeArma(npc, arma, { ModVel: 0 })}</td>
					<td>${calculaDanoArma(npc, arma, { ModDano: 0 })}</td>
					<td>${calculaMovimentoArma(npc, arma, { ModMov: 0 })}</td>
					<td>${calculaAlcanceArma(arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(arma.Sistema))}</tr>`;
			}
			else {
				const manobrasComArmas = ["Jab", "Strong", "Fierce", "Berserk", "Aparar", "Desarmar"];
				manobrasComArmas.forEach((v2) => {
					const manobra = manobras[v2];
					manobra.Nome = v2;

					html += `<tr><td>${v.trim()} ${v2.trim()}</td>
						<td>${calculaVelocidadeArma(npc, arma, manobra)}</td>
						<td>${calculaDanoArma(npc, arma, manobra)}</td>
						<td>${calculaMovimentoArma(npc, arma, manobra)}</td>
						<td>${calculaAlcanceArma(arma)}</td>
						<td>${manobra.FdV ? manobra.FdV + " FdV" : ""}</td>
						${celulaEspecial(estilizaSistema(manobra.Sistema + (arma.Sistema ? ". " + arma.Sistema : "")))}</tr>`;
				})
			}
		})

		html += linhasTelekinesisArmas(npc);
	}

	let htmlBuffs = "";
	const soDoItem = manobrasSoDoItem(npc);
	if (npc.ManobrasEspeciais || soDoItem.length) {
		npc.ManobrasEspeciais = npc.ManobrasEspeciais || "";
		//especiais em ordem alfabética (depois das básicas e das armas, que mantêm a ordem fixa)
		const especiais = npc.ManobrasEspeciais.split(/[,;]/).filter(v => v.trim()).concat(soDoItem)
			.map(v => ({ texto: v.trim(), nome: normalizarNomeManobra(v) }))
			.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }));

		let manobrasNormalizadas = "";
		especiais.forEach(({ texto, nome }) => {
			const aprendida = !soDoItem.includes(nome);
			if (aprendida) manobrasNormalizadas += nome + ";";
			const manobra = manobras[nome];
			const item = itemDaManobra(npc, nome);
			const celulaNome = `<td>${GeraHtmlLink(texto)}${item ? " <small>(" + GeraHtmlLink("Item de Poder") + (item.Nome ? ": " + item.Nome : "") + ")</small>" : ""}</td>`;

			if (manobra == null || manobra == undefined) {
				html += `<tr>${celulaNome}<td></td><td></td><td></td><td></td><td></td><td>${erroTabela("Manobra " + nome + " não encontrada!")}</td></tr>\r\n`;
				return;
			}
			manobra.Nome = nome;

			if (isBuffPassiva(manobra)) {
				htmlBuffs += `<tr>${celulaNome}<td>${custoManobra(manobra)}</td><td>${estilizaSistema(manobra.Sistema)}</td></tr>\r\n`;
				return;
			}

			//manobra só do item: nível do item no lugar do Foco; aprendida e também do item: +1 de dano com o item
			const calc = item && !aprendida ? npcComItem(npc, manobra, item) : npc;
			let dano = calculaDano(calc, manobra);
			if (item && aprendida) dano = somaDano(dano, 1);
			const linha = `<tr>${celulaNome}
				<td>${calculaVelocidade(calc, manobra)}</td>
				<td>${dano}</td>
				<td>${calculaMovimento(calc, manobra)}</td>
				<td>${calculaAlcance(calc, manobra)}</td>
				<td>${custoManobra(manobra)}</td>
				${celulaEspecial(estilizaSistema(manobra.Sistema))}</tr>\r\n`;
			if (isBasicaHibrido(nome)) htmlHibridas += linha;
			else html += linha;
		})
		npc.ManobrasEspeciais = manobrasNormalizadas;
	}
	html = html.substring(0, fimBasicas) + htmlHibridas + html.substring(fimBasicas);

	const erroItem = erroItemArmaComManobras(npc);
	if (erroItem) html += `<tr><td colspan='7'>${erroTabela(erroItem)}</td></tr>\r\n`;

	if (npc.Combos) {
		html += `<tr style="font-weight:bold;background-color:Black;color:white;"><td colspan='7'>Combos:</td></tr>
			<tr><td colspan='7'>${npc.Combos.replaceAll(/[;,]/g, ";<br />")}</td></tr>`;
	}

	const cabecalho = 'style="font-weight:bold;background-color:Black;color:white;"';
	const geral = removeColunasVazias(html, ["Manobra", "Vel.", "Dano", "Mov.", "Alc.", "Custo", "Especial"]);
	const titulos = geral.titulos.map((t, i) => i === 0 ? `<td width="25%">${t}</td>` : `<td>${t}</td>`).join("");
	let tabelas = `<table id="tbCalculada" border=1><thead><tr ${cabecalho}>${titulos}</tr></thead><tbody>${geral.html}</tbody></table>`;
	if (htmlBuffs) {
		//Custo dos buffs/passivas também sai quando nenhum deles tem custo
		const semCusto = [...htmlBuffs.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].every(m => celulaVazia(celulasDaLinha(m[1])[1] || ""));
		if (semCusto) htmlBuffs = htmlBuffs.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (l, a, inner) => `<tr${a}>${celulasDaLinha(inner).filter((c, i) => i !== 1).join("")}</tr>`);
		tabelas += `<table id="tbBuffs" border=1><thead><tr ${cabecalho}><td width="25%">Buffs/Passivas</td>${semCusto ? "" : "<td>Custo</td>"}<td>Efeito</td></tr></thead><tbody>${htmlBuffs}</tbody></table>`;
	}
	return tabelas;
}

function montaCarta(npc, nomeManobra) {
	const manobra = manobras[nomeManobra.trim()];
	if (!manobra) return alert("Manobra " + nomeManobra.trim() + " não encontrada!");
	manobra.Nome = nomeManobra.trim();

	const x =
		`<table style="border:1px solid black;">
		<tr><td colspan="2" class="ArialBlackBlack" style="font-size:14px">${manobra.Nome}</td></tr>
		<tr><td class="ArialBlackBlack">Vel.:</td><td class="ArialPadrao">${calculaVelocidade(npc, manobra)}</td></tr>
		<tr><td class="ArialBlackBlack">Dano:</td><td class="ArialPadrao">${calculaDano(npc, manobra)}</td></tr>
		<tr><td class="ArialBlackBlack">Mov.:</td><td class="ArialPadrao">${calculaMovimento(npc, manobra)}</td></tr>
		<tr><td class="ArialBlackBlack">Chi/FdV:</td><td class="ArialPadrao">${manobra.Chi || ""}/${manobra.FdV | ""}</td></tr>
		<tr><td class="ArialBlackBlack">Espec.:</td><td class="ArialPadrao">${manobra.Sistema}</td></tr>
	</table>`;
	return x;
}

function carregarCartas(npc) {

	npc = prepareNpc(npc);

	//preenchendo manobras básicas
	const manobrasBasicas = getManobrasBasicas(npc);

	let html = "";
	manobrasBasicas.forEach((v) => html += montaCarta(npc, v));

	// if (npc.Armas != null && npc.Armas != undefined) {
	// 	npc.Armas.forEach((v) => {
	// 		const arma = armas[v.trim()];
	// 		if (!arma) return alert("Arma " + v.trim() + " não encontrada!");

	// 		const armasDeFogo = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"];
	// 		if (armasDeFogo.includes(arma.Tecnica)) {
	// 			html += "<tr><td><a href='/post/armas-de-fogo'>" + v.trim() + "</a></td>";
	// 			html += "<td>" + calculaVelocidadeArmaFogo(npc, arma) + "</td>";
	// 			html += "<td>" + calculaDanoArmaFogo(npc, arma) + "</td>";
	// 			html += "<td>-</td>";
	// 			html += "<td>-</td>";
	// 			html += "<td></td>";
	// 			html += "<td>" + estilizaSistema(arma.Sistema) + "</td></tr>\r\n";
	// 		}
	// 		else if (arma.Tecnica === "Arco" || arma.Tecnica === "Arquearia") {
	// 			html += "<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>" + v.trim() + "</a></td>";
	// 			html += "<td>" + calculaVelocidadeArma(npc, arma, { ModVel: 0 }) + "</td>";
	// 			html += "<td>" + (npc.Destreza + npc["Arco"] + arma.ModDano) + "</td>";
	// 			html += "<td>-</td>";
	// 			html += "<td>" + calculaAlcanceArremesso(npc, arma) + "</td>";
	// 			html += "<td></td>";
	// 			html += "<td>" + estilizaSistema(arma.Sistema) + "</td></tr>\r\n";
	// 		}
	// 		else if (arma.Tecnica === "Besta") {
	// 			html += "<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>" + v.trim() + "</a></td>";
	// 			html += "<td>" + calculaVelocidadeArmaFogo(npc, arma) + "</td>";
	// 			html += "<td>" + (npc.Destreza + npc["Besta"] + arma.ModDano) + "</td>";
	// 			html += "<td>-</td>";
	// 			html += "<td>" + arma.Alcance + "</td>";
	// 			html += "<td></td>";
	// 			html += "<td>" + estilizaSistema(arma.Sistema) + "</td></tr>\r\n";
	// 		}
	// 		else if (arma.Tecnica === "Arremesso") {
	// 			html += "<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>" + v.trim() + "</a></td>";
	// 			html += "<td>" + calculaVelocidadeArmaDistancia(npc, arma) + "</td>";
	// 			html += "<td>" + calculaDanoArmaDistancia(npc, arma) + "</td>";
	// 			html += "<td>" + calculaMovimentoArmaDistancia(npc, arma) + "</td>";
	// 			html += "<td>" + calculaAlcanceArremesso(npc, arma) + "</td>";
	// 			html += "<td></td>";
	// 			html += "<td>" + estilizaSistema(arma.Sistema) + "</td></tr>\r\n";
	// 		}
	// 		else if (arma.Tecnica === "Apresamento") {
	// 			html += "<tr><td><a href='/post/armas-brancas'>" + v.trim() + "</a></td>";
	// 			html += "<td>" + calculaVelocidadeArma(npc, arma, { ModVel: 0 }) + "</td>";
	// 			html += "<td>" + calculaDanoArma(npc, arma, { ModDano: 0 }) + "</td>";
	// 			html += "<td>" + calculaMovimentoArma(npc, arma, { ModMov: 0 }) + "</td>";
	// 			html += "<td>" + calculaAlcanceArma(arma) + "</td>";
	// 			html += "<td></td>";
	// 			html += "<td>" + estilizaSistema(arma.Sistema) + "</td></tr>\r\n";
	// 		}
	// 		else {
	// 			const manobrasComArmas = ["Jab", "Strong", "Fierce", "Berserk", "Aparar", "Desarmar"];
	// 			manobrasComArmas.forEach((v2) => {
	// 				const manobra = manobras[v2];
	// 				manobra.Nome = v2;

	// 				html += "<tr><td>" + v.trim() + " " + v2.trim() + "</td>";
	// 				html += "<td>" + calculaVelocidadeArma(npc, arma, manobra) + "</td>";
	// 				html += "<td>" + calculaDanoArma(npc, arma, manobra) + "</td>";
	// 				html += "<td>" + calculaMovimentoArma(npc, arma, manobra) + "</td>";
	// 				html += "<td>" + calculaAlcanceArma(arma) + "</td>";
	// 				html += "<td></td>";
	// 				html += "<td>" + estilizaSistema(manobra.Sistema + (arma.Sistema ? ". " + arma.Sistema : "")) + "</td></tr>\r\n";
	// 			})
	// 		}
	// 	})
	// }

	// if (npc.ManobrasEspeciais) {
	// 	if (npc.ManobrasEspeciais.indexOf("Boxing Punches") !== -1)
	// 		npc.ManobrasEspeciais += "Straight, Cross/hook, Uppercut";

	// 	let manobrasNormalizadas = "";
	// 	npc.ManobrasEspeciais.split(/[,;]/).sort().forEach((v) => {
	// 		const nome = normalizarNomeManobra(v);
	// 		manobrasNormalizadas += nome + ";";
	// 		if (!manobras[nome]) {
	// 			alert("Manobra " + nome + " não encontrada!");
	// 			throw new Error("Manobra " + nome + " não encontrada!");
	// 		}
	// 		const manobra = manobras[nome];
	// 		manobra.Nome = nome;

	// 		html += "<tr><td>" + GeraHtmlLink(v.trim()) + "</td>";
	// 		if (manobra == null || manobra == undefined) {
	// 			html += "<td></td><td></td><td></td><td></td><td></td><td>Manobra não encontrada</td>";
	// 		}
	// 		else {
	// 			html += "<td>" + calculaVelocidade(npc, manobra) + "</td>";
	// 			html += "<td>" + calculaDano(npc, manobra) + "</td>";
	// 			html += "<td>" + calculaMovimento(npc, manobra) + "</td>";
	// 			html += "<td>" + calculaAlcance(npc, manobra) + "</td>";

	// 			if (manobra.Chi || manobra.FdV) {
	// 				html += "<td>";
	// 				if (manobra.Chi > 0) html += " " + manobra.Chi + " Chi<br />";
	// 				if (manobra.FdV > 0) html += " " + manobra.FdV + " FdV ";
	// 				html += "</td>";
	// 			} else {
	// 				html += "<td></td>";
	// 			}
	// 			html += "<td>" + estilizaSistema(manobra.Sistema) + "</td></tr>\r\n";
	// 		}
	// 	})
	// 	npc.ManobrasEspeciais = manobrasNormalizadas;
	// }
	return html;
	// return `<table id="tbCartas" border=1>
	// 			<thead>
	// 				<tr style="font-weight:bold;background-color:Black;color:white;">
	// 					<td width="30%">Manobra</td><td>Vel.</td>
	// 					<td>Dano</td><td>Mov.</td>
	// 					<td>Alc.</td>
	// 					<td>Custo</td>
	// 					<td>Especial</td>
	// 				</tr>
	// 			</thead>
	// 			<tbody>${html}</tbody>
	// 		</table>`;
}

function numeroPorExtenso(valor) {
	const extenso = { "um": 1, "dois": 2, "três": 3, "quatro": 4, "cinco": 5, "seis": 6 };
	const texto = (valor + "").toLowerCase();
	return extenso[texto] || parseInt(texto);
}

//PC (Pontos de Combate) mede a eficiência de uma manobra em combate (não é custo).
//Valores das Vantagens e Desvantagens: cada uma vale +1/-1, exceto "Área" (acertar vários alvos só ajuda
//contra capangas fracos), "Aérea" e "Agachamento" (só a postura da manobra), que valem 0, e "Ignora Vigor" e "Anula Ataque", que valem 2;
//a Desvantagem "Condição Rara" (só funciona numa situação rara: interromper uma Aérea do oponente, alvo em KD/Dizzy,
//turno após bloquear interrompendo, exigir Sustentado antes ou equipamento) vale -3.
//Dano: manobra que causa dano (ModDano numérico) soma +3 (BONUS_DANO) por hit (-3 vale 0, -2 vale 1, 0 vale 3...), para golpes não ficarem abaixo de manobras sem dano;
//sem dano (ModDano omitido, "", "-" ou "Nenhum") vale -2; "Especial" vale +1.
//Multi-hit: todos os hits contam (soma dos modificadores, com +3 em cada); hit limitado (ex.: só se o alvo estiver a alcance) leva "Ataque Condicional" e a quantidade de hits soma um bônus (vale o maior):
//hits fixos (ModDano "x/y") +1 por hit extra; Impacto Técnico (hits = técnica) +4 e o dano conta 4 hits;
//Impacto Dinâmico (hits = hex do movimento, ver pcMovimento) o movimento; Apresamento Sustentado (hits possíveis = Apresamento) +2.
const BONUS_DANO = 3;
const BONUS_HITS = { "Impacto Técnico": 4, "Impacto Dinâmico": 3, "Sustentado": 2 };//no Impacto Dinâmico o bônus é o movimento (pcMovimento), não este valor

function valorModificador(valor) {//"Especial", "", "Nenhum" e "-" valem 0
	const numero = parseInt(valor);
	return isNaN(numero) ? 0 : numero;
}

function valorVantagem(vantagem) {//"Aérea", "Agachamento" e "Área" não dão PC ("Esquiva de Projétil" continua valendo +1)
	if (vantagem === "Aérea" || vantagem === "Agachamento" || vantagem === "Área") return 0;
	if (vantagem === "Ignora Vigor" || vantagem === "Anula Ataque" || vantagem === "Enfraquece Perm" || vantagem === "Cura") return 2;
	return 1;
}

function valorDesvantagem(desvantagem) {//"Condição Rara" (ex.: só interrompendo uma Aérea do oponente) vale 3
	return desvantagem === "Condição Rara" ? 3 : 1;
}

//Movimento: vale os hex que a manobra anda, supondo Esportes 3 (MOV_ESPORTES): sem movimento (Nenhum, "Especial", "", "-" ou omitido) = 0;
//fixos valem o número (Um = 1, Dois = 2, Três = 3); modificador numérico = modificador + 3, no mínimo 0
//(-2 vale 1, como Um; -3 ou menos valem 0, como Nenhum)
const MOV_ESPORTES = 3;
function pcMovimento(modMov, npc) {
	if (modMov === undefined || modMov === null) return 0;
	const texto = (modMov + "").trim();
	const minusculo = texto.toLowerCase();
	if (["", "-", "nenhum"].includes(minusculo)) return 0;
	if (minusculo === "especial") return 0;
	const fixos = { "um": 1, "dois": 2, "três": 3 };
	if (fixos[minusculo] !== undefined) return fixos[minusculo];
	if (texto.indexOf("/") !== -1) return pcMovimento(texto.split("/")[0], npc);//ex.: "Dois/Um" usa o 1º movimento
	if (/^\+(\p{L}+)$/u.test(texto)) return MOV_ESPORTES + 3;//ex.: "+Foco" (Esportes + Foco) supõe a técnica em 3, como um modificador +3 (o PC da manobra não usa a ficha)
	const base = baseMovRegex.exec(texto);//ex.: "Foco+2" vale como modificador +2 (a técnica no lugar de Esportes)
	if (base) return Math.max(0, (parseInt(base[2].replace(/\s/g, "")) || 0) + MOV_ESPORTES);
	return Math.max(0, valorModificador(texto) + MOV_ESPORTES);
}

//Alcance: mesmo hex (0, padrão do Apresamento) = -1; adjacente (1, padrão) = 0; fixo (2, 3...) = o próprio número, no máximo +3;
//um atributo ou técnica = +3; atributo + técnica = +5
function pcAlcance(manobra) {
	//o Alcance só conta quando a manobra causa dano (ModDano numérico, positivo ou negativo); senão é desconsiderado
	const temDano = !isNaN(parseInt(manobra.ModDano));
	const alcance = temDano ? manobra.Alcance : undefined;
	if (alcance === undefined || alcance === null || alcance === "")
		return /apresamento/i.test(manobra.Tecnica) ? -1 : 0;
	const numero = numeroPorExtenso(alcance);
	if (!isNaN(numero)) return numero <= 0 ? -1 : numero === 1 ? 0 : Math.min(numero, 3);
	return (alcance + "").split("+").length >= 2 ? 5 : 3;
}

//Quando a manobra não tem os campos Vantagens/Desvantagens, eles são deduzidos do texto do Sistema (mesmas regras usadas na migração)
function inferirVantagens(sistema) {
	const s = (sistema || "").toLowerCase();
	const clausulas = s.replace(/vs\./g, "vs").split(/[;.]/).map(c => c.trim()).filter(Boolean);
	const v = [], d = [];
	if (/\b(kd|knockdown)\b/.test(s) && !/não sofre kd/.test(s)) {
		const soAereo = /\bkd (vs\.?|contra) a[ée]rea/.test(s) && !/(^|[;.,]\s*|causa |e )kd(?! (vs\.?|contra))/.test(s.replace(/kd (vs\.?|contra) a[ée]rea/g, ""));
		v.push(soAereo ? "Anti-Aérea" : "Knockdown");
	}
	if (clausulas.some(c => /^(manobra )?a[ée]rea\b(?! enquanto)/.test(c)) || /\b(é|são) (considerada )?(uma )?(manobra )?a[ée]rea\b/.test(s.replace(/não é a[ée]rea/g, "")) || /manobra a[ée]rea\.?$/.test(s)) v.push("Aérea");
	if (/esquivar? (de )?proj[ée]t|esquiva proj|não pode ser atingid[oa] por proj|esquiva de fireball/.test(s)) v.push("Esquiva de Projétil");
	if (/não pode ser esquivad[ao]/.test(s)) v.push("Anti-Esquiva");
	if (/apenas kick defense funciona|única forma de se defender/.test(s)) v.push("Ignora Bloqueio");
	if (clausulas.some(c => /^(manobra de )?agachamento\b/.test(c))) v.push("Agachamento");
	if (/acerta (oponentes|lutadores|alvos)? ?em agachamento|mas os afeta|ainda é atingido pelo último|afeta personagens em agachamento/.test(s)) v.push("Acerta Agachamento");
	if (/não é afetad[ao] por agachamento/.test(s)) v.push("Imune a Agachamento");
	if (/ignora (o )?bloqueio|não pode (ser )?bloque|não pode bloquear/.test(s)) v.push("Ignora Bloqueio");
	if (/ignora vigor|absorve com apenas metade|metade .*vigor|½ do vigor|contra ½/.test(s)) v.push("Ignora Vigor");
	if (/ignora toughskin|armaduras/.test(s)) v.push("Ignora Toughskin");
	if (/(\d+|um|dois|três) (hex|hexes|hexágonos?) de raio|raio de (\d+|um|dois|três) (hex|hexes|hexágonos?)|\bárea\b|todos os hex adjacentes|todos ao redor|todos os alvos|afeta todos|todos os lutadores/.test(s)) v.push("Área");
	if (/sustentado/.test(s) && !/preso em sustentado|em um sustentado antes|como em um sustentado|apresamento sustentado!/.test(s)) v.push("Sustentado");
	if (/hits ?= ?(soco|chute|esportes|foco|apresamento)|número de vezes igual|(hits?|ataques?|golpes?|fireballs?|projéte?is?|projétil) por ponto de (soco|chute|esportes|foco|apresamento)/.test(s)) v.push("Impacto Técnico");
	if (/toda vez que se move|toda vez que entra|rolar o dano novamente|rolando novos danos|role o dano para cada hex|rola o dano a cada hex/.test(s)) v.push("Impacto Dinâmico");
	if (/dano agravado/.test(s)) v.push("Dano Agravado");
	if (/(?<!para )empurr|(?<!não pode ser )arremess(ad[oa]|a)|jogad[oa][^;.]*hex|joga[^;.]*hex(es)? para trás|(alvos?|oponentes?|todos)[^;.]*recua|forçando-o recuar/.test(s)) v.push("Knockback");
	if (/após o dano|para trás após|atravess[^;.]*hex do (alvo|oponente)|atravessa o hex|termina seu movimento após|seguir se movimentando após|fazer o ataque a qualquer momento e continuar|continuar seu movimento|continue se movendo|termina(r)? o movimento \d+ hex na frente|termina \d+ hex na frente/.test(s)) v.push("Move Depois");
	if (/se o alvo foi interrompido, perde o ataque|anula manobra do oponente|perderá sua ação/.test(s)) v.push("Anula Ataque");
	if (/não (afeta|atinge)[^;.]*agach/.test(s)) d.push("Não afeta Agachamento");
	if (/não (afeta|atinge)[^;.]*a[ée]re/.test(s)) d.push("Não afeta Aérea");
	if (/(precisa|tem de|deve) interromper (uma )?a[ée]rea|tem de interromper a[ée]rea/.test(s)) d.push("Condição Rara");
	else if (/interromper um alvo em a[ée]rea|precisa interromper|interrompendo o oponente/.test(s)) d.push("Ataque Condicional");
	if (/(precisa|tem de|deve) (de movimento para )?(entrar|atravessar|mover)[^;.]*hex|precisa entrar|tem de entrar|deve entrar/.test(s)) d.push("Mesmo Hex");
	if (/não pode atacar (o oponente )?(que|quem) lançou/.test(s)) d.push("Esquiva Condicional");
	if (/requer \d+ turno de concentração|requer 1 turno/.test(s)) d.push("Concentração");
	if (/(o alvo precisa estar|só contra vítima em) (kd|knockdown)/.test(s)) d.push("Condição Rara");
	if (/somente pode ser usado no turno após bloquear/.test(s)) d.push("Condição Rara");
	if (/precisa sofrer um ataque/.test(s)) d.push("Ataque Condicional");
	if (/(dano|dano conta) (somente|só) para atordoar|dano só para atordoar/.test(s)) d.push("Dano Dizzy");
	if (/não pode fazer parte de combo/.test(s)) d.push("Não entra em combo");
	if (/só pode usar o 2º ataque|pode usar o 2º ataque se/.test(s)) d.push("Ataque Condicional");
	if (/(precisa|tem de|deve) estar com (a )?fúria assassina/.test(s)) d.push("Ataque Condicional");
	if (/só pode ser usada em um portador/.test(s)) d.push("Ataque Condicional");
	if (/precisa olhar nos olhos/.test(s)) d.push("Ataque Condicional");
	if (/não pode levar dano no turno/.test(s)) d.push("Concentração");
	if (/exige equipamento/.test(s)) d.push("Condição Rara");
	if (/precisa estar em contato com a terra/.test(s)) d.push("Ataque Condicional");
	if (/(deve|precisa) prender o alvo em um sustentado antes/.test(s)) d.push("Condição Rara");
	//a Condição Rara já inclui a restrição; não soma também o Ataque Condicional
	const desv = d.includes("Condição Rara") ? d.filter(x => x !== "Ataque Condicional") : d;
	return { Vantagens: [...new Set(v)], Desvantagens: [...new Set(desv)] };
}

//Hits citados só no texto ("dois testes", "três hits"...), para manobras sem os campos novos e com ModDano de um valor só
function inferirHits(sistema) {
	const s = (sistema || "").toLowerCase();
	if (/\b(3|três) (testes|vezes|hits)\b/.test(s)) return 3;
	if (/\b(2|dois) (testes|hits)\b|duas vezes/.test(s)) return 2;
	return 1;
}

function getPCManobra(nome, npc) {
	const manobra = manobras[nome];
	if (!manobra) return 1;//no mínimo cada manobra vale 1 PC
	return calculaPCManobra(manobra, npc);
}

function calculaPCManobra(manobra, npc) {
	const temCampos = manobra.Vantagens !== undefined || manobra.Desvantagens !== undefined;
	const inferido = temCampos ? null : inferirVantagens(manobra.Sistema);
	//nomes repetidos contam uma vez só (ex.: duas restrições de "Ataque Condicional" valem -1)
	const vantagens = [...new Set(temCampos ? (manobra.Vantagens || []) : inferido.Vantagens)];
	const desvantagens = [...new Set(temCampos ? (manobra.Desvantagens || []) : inferido.Desvantagens)];
	const especial = (manobra.ModVel + "" + manobra.ModDano + manobra.ModMov).toLowerCase() === "especialespecialespecial";
	if (manobra.PC === 0) return 0;//manobra que não é usada em combate (ex.: Telepathy) não vale nada
	if (especial && manobra.PC === undefined) return 1;//manobra "Especial" sem PC definido vale 1

	let base;
	if (manobra.PC !== undefined)
		base = manobra.PC;//valor definido à mão, no lugar dos modificadores (ex.: Rekka Ken +3 VEL = 3)
	else {
		//DanoPC: hits que o ModDano não mostra (dano nos turnos seguintes, ex.: Acid Puke "4/2/0"), só para o PC
		const modDanoPC = manobra.DanoPC !== undefined ? manobra.DanoPC : manobra.ModDano;
		const danos = (modDanoPC + "").split("/").map(valorModificador);
		let hits = danos.length;
		if (!temCampos && hits === 1 && manobra.ModDano !== undefined && !semModificador(manobra.ModDano))
			hits = inferirHits(manobra.Sistema);
		const movimento = pcMovimento(manobra.ModMov, npc);
		//no Impacto Dinâmico com dois movimentos (ex.: Daikyou Burning, "Um/-2": entra no hex e arrasta a vítima), os hits vêm do 2º
		const movHits = (manobra.ModMov + "").indexOf("/") !== -1 ? pcMovimento((manobra.ModMov + "").split("/").pop(), npc) : movimento;
		//no Impacto Dinâmico o dano conta um hit por hex do movimento (mínimo 1), como nas manobras de hits fixos
		if (vantagens.includes("Impacto Dinâmico") && danos.length === 1 && !isNaN(parseInt(manobra.ModDano)))
			hits = Math.max(1, movHits);
		//no Impacto Técnico o dano conta 4 hits (o mesmo valor do bônus de hits)
		if (vantagens.includes("Impacto Técnico") && danos.length === 1 && !isNaN(parseInt(manobra.ModDano)))
			hits = Math.max(hits, BONUS_HITS["Impacto Técnico"]);
		//no Impacto Dinâmico o bônus é o movimento, que já conta os hex andados (quanto mais anda, mais hits)
		const bonusHits = Math.max(hits - 1, ...vantagens.map(v => v === "Impacto Dinâmico" ? movHits : BONUS_HITS[v] || 0));
		//dano: soma dos modificadores de todos os hits + 3 por hit (-3 vale 0, -1 vale 2, +0 vale 3, "1/4" vale 4 + 7); sem dano -2; "Especial" +1
		//(hits citados só no texto repetem o modificador do ModDano)
		let dano;
		if (!isNaN(parseInt(manobra.ModDano)))
			dano = (danos.length === hits ? danos.reduce((a, d) => a + d, 0) : danos[0] * hits) + BONUS_DANO * hits;
		else if (manobra.ModDano === undefined || manobra.ModDano === null || semModificador(manobra.ModDano)) dano = -2;
		else dano = 1;
		base = valorModificador(manobra.ModVel) + dano + bonusHits + movimento;
	}

	let total = base;
	//Knockdown, Knockback, Move Depois e Atordoa pontuam juntos uma vez só (+1), mesmo que a manobra tenha mais de um deles
	const afastamento = ["Knockdown", "Knockback", "Move Depois", "Atordoa"];
	total += vantagens.filter(v => BONUS_HITS[v] === undefined && !afastamento.includes(v)).reduce((a, v) => a + valorVantagem(v), 0);
	if (vantagens.some(v => afastamento.includes(v))) total += 1;
	total -= desvantagens.reduce((a, d) => a + valorDesvantagem(d), 0);
	//apresamentos ignoram bloqueio e bloqueios dão bônus de ABS
	if (/bloqueio|apresamento/i.test(manobra.Tecnica) && !vantagens.includes("Ignora Bloqueio"))
		total += 1;
	total += pcAlcance(manobra);
	//gastos em Chi e FdV reduzem a eficiência: custo total 1 = -1, 2 = -3 (cada ponto além do 1º custa -2)
	const custo = parseInt(manobra.Chi || 0) + parseInt(manobra.FdV || 0);
	if (custo > 0) total -= custo * 2 - 1;

	return total >= 1 ? total : 1;//no mínimo cada manobra vale 1 PC
}

//Manobras básicas com a melhor arma do personagem, como aparecem na tabela (ex.: "Katana Fierce"), para o cálculo de PC.
//Como o lutador usa uma arma por vez, só entra a arma cujas manobras somam mais PC.
function getManobrasComArmas(npc) {
	if (!npc || !npc.Armas) return [];
	const semManobrasBasicas = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas", "Arco", "Arquearia", "Besta", "Arremesso", "Apresamento"];
	let melhor = [], melhorPC = 0;
	npc.Armas.forEach(nomeArma => {
		const arma = armas[(nomeArma + "").trim()];
		if (!arma) return;
		let lista;
		if (semManobrasBasicas.includes(arma.Tecnica))
			lista = [{ Tecnica: arma.Tecnica, ModVel: arma.ModVel, ModDano: arma.ModDano, ModMov: arma.ModMov, Alcance: arma.Alcance }];
		else
			lista = ["Jab", "Strong", "Fierce", "Berserk", "Aparar", "Desarmar"].map(nomeBasica => {
				const basica = manobras[nomeBasica];
				const semMov = basica.ModMov === undefined || semModificador(basica.ModMov) || semModificador(arma.ModMov);
				return {
					Tecnica: arma.Tecnica,
					ModVel: valorModificador(basica.ModVel) + valorModificador(arma.ModVel),
					ModDano: basica.ModDano === undefined ? undefined : valorModificador(basica.ModDano) + valorModificador(arma.ModDano),
					ModMov: semMov ? undefined : valorModificador(basica.ModMov) + valorModificador(arma.ModMov),
					Alcance: arma.Alcance,
					FdV: basica.FdV,
					Vantagens: [], Desvantagens: []
				};
			});
		lista.forEach(m => { if (m.Vantagens === undefined) { m.Vantagens = []; m.Desvantagens = []; } });
		const pc = lista.reduce((total, m) => total + calculaPCManobra(m, npc), 0);
		if (pc > melhorPC) { melhor = lista; melhorPC = pc; }
	});
	return melhor;
}