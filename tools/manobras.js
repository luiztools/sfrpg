//http://www.convertcsv.com/csv-to-json.htm
//PP (Pontos de Poder, do post): [{ "Estilo": custo }, ...]; "Outros" = qualquer outro estilo; chave de antecedente
//(Elemental (Ar), Híbrido Animal, Paranormal...) também vale; Obs = observação do custo; sem PP = sem custo (básicas)
//PR (pré-requisitos, do post; usados pelo parâmetro buff da ficha, aplicarBuff): "Jump" = manobra; { "Soco": 4 } = técnica/atributo/antecedente
//com nível; { Manobra: "Bite", Obs: "..." } = manobra com observação; { Ou: [...] } = alternativas (um array dentro de Ou = todos
//os itens juntos); Obs = restrição do pré-requisito; sem PR = sem pré-requisitos
const manobras = {
	//básicas
	"Jab": { Tec: "Soco", Vel: 2, Dano: -1, Mov: 0, Sis: "Básica" },
	"Strong": { Tec: "Soco", Vel: 0, Dano: 1, Mov: 0, Sis: "Básica" },
	"Fierce": { Tec: "Soco", Vel: -1, Dano: 3, Mov: -1, Sis: "Básica" },
	"Short": { Tec: "Chute", Vel: 1, Dano: 0, Mov: 0, Sis: "Básica" },
	"Forward": { Tec: "Chute", Vel: 0, Dano: 2, Mov: -1, Sis: "Básica" },
	"Roundhouse": { Tec: "Chute", Vel: -2, Dano: 4, Mov: -1, Sis: "Básica" },
	"Apresamento": { Tec: "Apresamento", Vel: 0, Dano: 0, Mov: "Um", Vant: ["Ignora Bloqueio"], Sis: "Básica. Ignora Bloqueio" },
	"Bloqueio": { Tec: "Bloqueio", Vel: 4, Vant: ["Impede KD", "Absorção", "Mais Velocidade"], Sis: "Básica. Interrupção. +2 Vel próx. turno. Impede KD." },
	"Movimento": { Tec: "Esportes", Vel: 3, Mov: 3, Sis: "Básica" },
	"Berserk": { Tec: "Arma Branca", Vel: -2, Dano: 4, Mov: -3, FdV: 1, Sis: "Básica" },
	"Aparar": { Tec: "Arma Branca", Vel: 4, Vant: ["Impede KD", "Absorção", "Mais Velocidade"], Sis: "Básica. Interrupção. +2 Vel próx. turno. Impede KD." },
	"Desarmar": { Tec: "Arma Branca", Vel: -1, Sis: "Básica. Role FOR + Técnica - ABS do alvo para saber quantos hexes caiu a arma" },
	"Bite": { Tec: "Híbrido Animal/Mordida", Vel: 1, Dano: 1, Mov: -1, PR: [{ Ou: [{ "Híbrido Animal": 1 }, { "Mordida": 1, Obs: "mascotes" }] }], Sis: "Básica de Híbrido Animal. Mascotes usam a técnica Mordida" },
	"Tail Slash": { Tec: "Híbrido Animal", Vel: -1, Dano: 1, Mov: 1, Sis: "Básica de Híbrido Animal" },
	"Fin Slash": { Tec: "Híbrido Animal", Vel: 1, Dano: 0, Mov: 0, Sis: "Básica de Híbrido Animal. Ataque com barbatanas" },
	"Wing Slash": { Tec: "Híbrido Animal", Vel: 1, Dano: 0, Mov: 0, Sis: "Básica de Híbrido Animal. Ataque com asas" },
	"Quill Sweep": { Tec: "Híbrido Animal", Vel: -1, Dano: 1, Mov: 1, Sis: "Básica de Híbrido Animal" },
	"Tentacle Squeeze": { Tec: "Híbrido Animal", Vel: 0, Dano: 0, Mov: 1, Alc: 2, Sis: "Básica de Híbrido Animal. Ataque com tentáculos, alcance de 2 hex" },
	"Claw": { Tec: "Híbrido Animal", Vel: -1, Dano: 2, Mov: 0, Sis: "Básica de Híbrido Animal" },
	"Horn": { Tec: "Híbrido Animal", Vel: 0, Dano: 3, Mov: -1, Sis: "Básica de Híbrido Animal" },
	"Sting": { Tec: "Híbrido Animal", Vel: 0, Dano: 3, Mov: -1, PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal. Ataque com ferrão (mesmos modificadores do Horn)" },
	"Web": { Tec: "Híbrido Animal", Vel: 0, Dano: 0, Mov: "Um", Alc: "Vigor", Vant: ["Anula Ataque"], Desv: ["Pode ser Esquivada"], PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal. Projétil de teia que agarra o adversário, alcance de Vigor em hex (precisa de Linha de Visão); se causar dano e o alvo ainda não tinha agido, ele perde a ação; o alvo precisa de 1 sucesso em teste de Força ao final do turno para se soltar e poder agir no turno seguinte com -2 Vel (a menos que tenha perdido a ação, como no Knockdown)" },
	"Slime": { Tec: "Híbrido Animal", Vel: 0, Dano: 0, Mov: "Um", Alc: "Vigor", Vant: ["Anula Ataque"], Desv: ["Pode ser Esquivada"], PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal (mesmos efeitos do Web). Projétil de meleca que agarra o adversário, alcance de Vigor em hex (precisa de Linha de Visão); se causar dano e o alvo ainda não tinha agido, ele perde a ação; o alvo precisa de 1 sucesso em teste de Força ao final do turno para se soltar e poder agir no turno seguinte com -2 Vel (a menos que tenha perdido a ação, como no Knockdown)" },
	"Tongue Slap": { Tec: "Híbrido Animal", Vel: 0, Dano: 0, Mov: -2, Alc: 3, PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal. Golpe de chicote com a língua, alcance extra de 2 hex" },
	"Tongue Hold": { Tec: "Híbrido Animal", Vel: 0, Dano: 0, Mov: "Um", Alc: 2, Vant: ["Ignora Bloqueio"], PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal. Agarra com a língua, alcance de 2 hex; efeito igual ao Apresamento básico (Ignora Bloqueio)" },
	"Tongue Disarm": { Tec: "Híbrido Animal", Vel: 0, Dano: 1, Mov: "Um", Alc: 2, PR: [{ "Híbrido Animal": 1 }], Sis: "Básica de Híbrido Animal. Agarra com a língua, alcance de 2 hex; efeito igual ao Desarmar das armas brancas" },
	"Mordida Jab": { Tec: "Mordida", Vel: 2, Dano: -2, Mov: 0, Sis: "Básica de Mascote" },
	"Mordida Strong": { Tec: "Mordida", Vel: 1, Dano: 0, Mov: -1, Sis: "Básica de Mascote" },
	"Mordida Fierce": { Tec: "Mordida", Vel: 0, Dano: 2, Mov: -2, Sis: "Básica de Mascote. -1 Honra se o mascote matar o alvo" },
	"Bite Hold": { Tec: "Mordida", Vel: 0, Dano: 0, Mov: "Um", Vant: ["Sustentado"], Sis: "Básica de Mascote. Sustentado" },
	"Athletic": { Tec: "Tarkatan", Vel: "Especial", Dano: "Nenhum", Mov: "Nenhum", PCFixo: 2, Sis: "Passiva Tarkatan: -2 de dificuldade para tarefas com Esportes, exceto dano" },

	//soco
	"Buffalo Punch": { Tec: "Soco/Espada/Lança/Machado/Bastão", Vel: -2, Dano: 5, Mov: "Um", PR: [{ Ou: [{ "Soco": 2 }, { "Espada": 2 }, { "Lança": 2 }, { "Machado": 2 }, { "Bastão": 2 }] }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Pankration": 1 }, { "Kalaripayt": 1 }, { "Bojutsu": 1 }, { "Kenjutsu": 1 }, { "Sojutsu": 1 }, { "Maculelê": 1 }, { "Medieval Europeu": 1 }, { "Louva-a-Deus": 1 }, { "Kenpo": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "" },
	"Bull Head": { Tec: "Soco", Vel: -1, Dano: 4, Mov: 1, FdV: 1, Vant: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Soco": 3 }, { "Esportes": 2 }, "Head Butt"], PP: [{ "Wrestling": 3 }, { "Híbrido Animal": 3 }, { "Sumô": 3 }, { "Outros": 4 }], Sis: "Esquiva de projétil antes de iniciar o movimento; linha reta, KD; pode ser carregada por até 3 turnos, ganhando +1 VEL e dano a cada turno carregado (mas resultando em Movimento Um) e reduzindo, enquanto carregada, os três modificadores das manobras utilizadas em 1" },
	"Dashing Punch": { Tec: "Soco/Bastão", Vel: 0, Dano: 4, Mov: 2, FdV: 1, PR: [{ Ou: [{ "Soco": 4 }, { "Bastão": 4 }] }, { "Esportes": 1 }], PP: [{ "Boxe": 4 }, { "Vale-Tudo": 4 }, { "Bojutsu": 4 }, { "Karatê Rindoukan": 4 }, { "Kickboxe": 5 }, { "Medieval Europeu": 5 }, { "Maculelê": 5 }, { "Savate": 4 }], Sis: "" },
	"Dashing Uppercut": { Tec: "Soco/Bastão", Vel: 0, Dano: 4, Mov: 2, FdV: 1, Vant: ["Anti-Aérea"], PR: ["Dashing Punch"], PP: [{ "Boxe": 1 }, { "Vale-Tudo": 1 }, { "Bojutsu": 1 }, { "Kickboxe": 2 }, { "Savate": 2 }], Sis: "KD vs. Aérea" },
	"Spring Punch": { Tec: "Soco", Vel: 0, Dano: 4, Mov: 2, FdV: 1, Vant: ["Knockback", "Knockdown"], PR: [{ "Soco": 4 }, { "Esportes": 3 }], PP: [{ "Kung Fu": 4 }, { "Wu Shu": 5 }], Sis: "Linha Reta; percorre todo o movimento; empurra o alvo 1 hex para trás; KD se o alvo não estiver bloqueando" },
	"Dim Mak": { Tec: "Soco/Faca/Bastão/Arco/Arremesso", Vel: 0, Dano: 0, Mov: 0, Chi: 1, Vant: ["Enfraquece Perm"], PR: [{ Ou: [{ "Soco": 4 }, { "Faca": 4 }, { "Bastão": 4 }, { "Arco": 4 }, { "Arremesso": 4 }] }, { "Foco": 3 }, "Chi Kun Healing"], PP: [{ "Kung Fu": 4 }, { "Aikidô": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Tai Chi Chuan": 4 }, { "Soul Power": 4 }, { "Kyujutsu": 4 }, { "Kalaripayt": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Bukijutsu": 5 }, { "Mão de Veneno": 3 }], Sis: "Pode retardar o dano se desejado; -1 para qualquer atributo físico" },
	"Zan Ei": { Tec: "Soco", Vel: 0, Dano: 5, Mov: 0, Chi: 2, Vant: ["Dano Agravado", "Move Depois", "Enfraquece Perm"], PR: [{ "Soco": 5 }, { "Foco": 5 }, { "Esportes": 2 }, { "Medicina": 4 }, "Ansatsuken", "Dim Mak"], PP: [{ "Kung Fu": 5 }], Sis: "Precisa de movimento para atravessar o hex do oponente e parar no mínimo 1 hex atrás dele; funciona como Dim Mak (pode retardar o dano; reduz Atributos Físicos, recuperados como Dano Agravado); manobra assassina, causa dano agravado; custa 1 Honra temporária e 1 permanente se matar" },
	"Dragon Punch": { Tec: "Soco/Espada/Lança/Machado/Faca/Garra", Vel: 0, Dano: 6, Mov: -2, FdV: 1, Vant: ["Anti-Aérea", "Esquiva de Projétil", "Knockback"], Desv: ["Esquiva Condicional"], PR: [{ Ou: [{ "Soco": 4 }, { "Arma Branca com Lâmina": 4 }] }, "Jump", "Power Uppercut"], PP: [{ "Karatê Shotokan": 4 }, { "Kenjutsu": 5 }, { "Maculelê": 4 }, { "Kung Fu": 5, Exceto: ["Punho Bêbado"] }, { "Jeet Kune Dô": 5 }, { "Silat": 5 }, { "Thai Kickboxe": 5 }, { "Boxe": 5 }, { "Kickboxe": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Vale-Tudo": 5 }, { "Soul Power": 5 }, { "Sojutsu": 5 }, { "Kalaripayt": 5 }], Sis: "KD vs. Aérea; empurra 1 hex; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Ear Pop": { Tec: "Soco", Vel: -1, Dano: -4, Mov: -1, Vant: ["Ignora Vigor"], Desv: ["Perde Honra"], PR: [{ "Soco": 2 }], PP: [{ "Ninjitsu Espanhol": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Sumô": 2 }, { "Baraqah": 2 }, { "Jeet Kune Dô": 2 }, { "Jiu Jitsu": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Ninjitsu": 2 }, { "Outros": 3 }], Sis: "Ignora o Vigor; -1 Honra por uso" },
	"Fist Sweep": { Tec: "Soco", Vel: -1, Dano: 3, Mov: -2, Vant: ["Knockdown", "Agachamento"], PR: [{ "Soco": 3 }], PP: [{ "Boxe": 2 }, { "Kickboxe": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Karatê Rindoukan": 2 }, { "Kalaripayt": 2 }, { "Soul Power": 2 }, { "Medieval Europeu": 2 }], Sis: "Agachamento, KD" },
	"Flaming Dragon Punch": { Tec: "Soco/Espada", Vel: -1, Dano: "6/6", Mov: -2, Chi: 1, FdV: 1, Vant: ["Knockdown", "Esquiva de Projétil", "Knockback"], Desv: ["Ataque Condicional", "Esquiva Condicional"], PR: [{ Ou: [{ "Soco": 5 }, { "Espada": 5 }] }, { "Foco": 2 }, "Dragon Punch"], PP: [{ "Thai Kickboxe": 4 }, { "Karatê Shotokan": 4 }, { "Kenjutsu": 5 }, { "Dragão": 4 }], Sis: "KD e empurra 1 hex; Dois hits se alvo estiver adjacente (vc não se mover); pode esquivar de projétil mas não pode atacar quem lançou" },
	"Head Butt": { Tec: "Soco", Vel: 0, Dano: 3, Mov: -2, PR: [{ "Soco": 1 }], PP: [{ "Boxe": 1 }, { "Capoeira": 1 }, { "Kabaddi": 1 }, { "Sumô": 1 }, { "Pankration": 1 }, { "Vale-Tudo": 1 }, { "Kalaripayt": 1 }, { "Karatê Rindoukan": 1 }, { "Medieval Europeu": 1 }, { "Ninjitsu": 1 }, { "Outros": 2 }], Sis: "" },
	"Electro Bolt": { Tec: "Foco", Vel: 1, Dano: 6, Mov: "Nenhum", Chi: 1, Alc: 5, Sis: "Arco de eletricidade com alcance de até 5 hex. Exclusiva dos Robôs de Elite." },
	"Gore": { Tec: "Soco", Vel: -1, Dano: 3, Mov: -4, Vant: ["Knockback"], Sis: "Chifrada; se acertar, o oponente é arremessado 3 hex para trás. Exclusiva do touro Diablo." },
	"Hundred Hand Slap": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote/Arco/Arremesso", Vel: -2, Dano: "0/0/0", Mov: "Um", FdV: 1, PR: [{ Ou: [{ "Soco": 5 }, { "Arma Branca": 5 }] }], PP: [{ "Sumô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Kenjutsu": 4 }, { "Bojutsu": 4 }, { "Sojutsu": 4 }, { "Kalaripayt": 4 }, { "Kyujutsu": 4 }, { "Kung Fu": 5 }, { "Sanbo": 5 }, { "Baraqah": 5 }, { "Jeet Kune Dô": 5 }, { "Silat": 5 }, { "Maculelê": 5 }], Sis: "Três hits" },
	"Hundred Shots": { Tec: "Soco", Vel: 1, Dano: -2, Mov: "Dois", FdV: 2, Vant: ["Impacto Técnico", "Anti-Aérea", "Aérea", "Esquiva de Projétil"], Desv: ["Mesmo Hex", "Ataque Condicional"], PR: [{ "Soco": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Silat": 3 }, { "Jeet Kune Dô": 3 }, { "Tae Kwon Dô": 3 }, { "Boxe": 3 }, { "Tai Chi Chuan": 3 }, { "Kickboxe": 3 }, { "Karatê Rindoukan": 4 }, { "Lua": 4 }, { "Kenpo": 4 }, { "Wu Shu": 4 }, { "Outros": 5 }], Sis: "Usa o movimento para entrar no hex do oponente; Hits = Esportes; cada novo tapa só se o anterior causar dano; KD vs. Aérea; Aérea; esquiva de projétil como Jump" },
	"Hyper Fist": { Tec: "Soco", Vel: 1, Dano: "0/0/0", Mov: "Um", FdV: 1, PR: [{ "Soco": 4 }, "Power Uppercut"], PP: [{ "Kickboxe": 4 }, { "Boxe": 4 }, { "Vale-Tudo": 4 }, { "Forças Especiais": 5 }, { "Ler Drit": 5 }, { "Jeet Kune Dô": 5 }, { "Karatê Rindoukan": 5 }], Sis: "Três hits" },
	"Monkey Grab Punch": { Tec: "Soco/Bastão/Espada/Machado/Faca/Mangual/Chicote", UmaMao: true, Vel: -2, Dano: 1, Mov: 0, Vant: ["Ignora Bloqueio"], PR: [{ Ou: [{ "Soco": 1 }, { "Arma Branca de Uma Mão": 1 }] }, { "Apresamento": 1 }], PP: [{ "Ninjitsu Espanhol": 1 }, { "Kung Fu": 1, Exceto: ["Chin Na"] }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Silat": 1 }, { "Tai Chi Chuan": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Kalaripayt": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Ignora Bloqueio" },
	"Power Uppercut": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Anti-Aérea"], PR: [{ Ou: [{ "Soco": 1 }, { "Arma Branca": 1 }] }], PP: [{ "Bukijutsu": 1 }, { "Outros": 1 }], Sis: "KD vs. Aérea" },
	"Shoot Upper": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: 0, Dano: "2/3", Mov: -1, FdV: 1, Vant: ["Knockback"], Desv: ["Ataque Condicional"], PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }, "Power Uppercut"], PP: [{ "Kickboxe": 3 }, { "Ninjitsu Espanhol": 3 }, { "Kalaripayt": 3 }, { "Bukijutsu": 4 }, { "Outros": 4 }], Sis: "Dois hits; Como Double Dread Kick, com dois testes de dano: o 1º, com +2 DAN, empurra o alvo 1 hex para trás, o atacante usa o resto do movimento para o 2º teste com +3; pode lançar o alvo ao ar com o 1º golpe para acertá-lo com o 2º" },
	"Rekka Ken": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: "Especial", Dano: "Especial", Mov: "Especial", FdV: 1, PCFixo: 3, Vant: ["Atordoa"], PR: [{ Ou: [{ "Soco": 4 }, { "Arma Branca": 4 }] }, { "Esportes": 2 }], PP: [{ "Kung Fu": 4 }, { "Bojutsu": 4 }, { "Maculelê": 4 }, { "Karatê Rindoukan": 4 }, { "Kickboxe": 5 }, { "Wu Shu": 5 }, { "Boxe": 5 }, { "Vale-Tudo": 5 }, { "Kenjutsu": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Ninjitsu": 5 }, { "Kalaripayt": 5 }, { "Bukijutsu": 5 }], Sis: "Deve ser jogado com um Soco Básico, adiciona +3 na VEL; pode ser jogado por até 3 turnos consecutivos, somando para atordoar; mas neste caso deve se exibir após senão -3 Glória" },
	"Shockwave": { Tec: "Soco/Bastão/Machado", Vel: 0, Dano: 0, Chi: 1, Alc: "Forca", Vant: ["Knockdown", "Área"], Desv: ["Não afeta Aérea"], PR: [{ Ou: [{ "Soco": 4 }, { "Bastão": 4 }, { "Machado": 4 }] }, { "Foco": 2 }], PP: [{ "Luta-Livre Nativo Americana": 3 }, { "Jiu Jitsu": 3 }, { "Medieval Europeu": 3 }, { "Palma de Ferro": 3 }, { "Bukijutsu": 4 }, { "Outros": 4 }], Sis: "Afeta (Força) hex em liha reta; todos os alvos na linha sofrem o dano e sofrem KD automático; não afeta lutadores que estão executando uma Aérea" },
	"Spinning Back Fist": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: -1, Dano: 2, Mov: 1, PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }], PP: [{ "Thai Kickboxe": 1 }, { "Forças Especiais": 1 }, { "Kickboxe": 1 }, { "Baraqah": 1 }, { "Pankration": 1 }, { "Bojutsu": 1 }, { "Tae Kwon Dô": 1 }, { "Vale-Tudo": 1 }, { "Medieval Europeu": 1 }, { "Maculelê": 1 }, { "Bukijutsu": 2 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "" },
	"Spinning Clothesline": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: 0, Dano: 0, Mov: -2, FdV: 1, Vant: ["Área", "Impacto Dinâmico", "Knockback"], Desv: ["Não afeta Agachamento"], PR: [{ Ou: [{ "Soco": 4 }, { "Arma Branca": 4 }] }, { "Esportes": 3 }], PP: [{ "Sanbo": 3 }, { "Kenjutsu": 3 }, { "Bojutsu": 3 }, { "Maculelê": 3 }, { "Sojutsu": 3 }, { "Capoeira": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Forças Especiais": 5 }, { "Medieval Europeu": 5 }, { "Elemental (Ar)": 5 }, { "Shan Tsung": 4 }, { "Kalaripayt": 4 }], Sis: "Acerta todos os hex adjacentes, empurrando 1 hex; o lutador pode se mover e rolar o dano novamente, não afeta oponentes em Manobras de Agachamento" },
	"Spinning Knuckle": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: -1, Dano: "1/1", Mov: 3, FdV: 1, Vant: ["Esquiva de Projétil"], PR: [{ Ou: [{ "Soco": 3 }, { "Arma Branca": 3 }] }, { "Esportes": 1 }, "Spinning Back Fist"], PP: [{ "Forças Especiais": 2 }, { "Ler Drit": 3 }, { "Kickboxe": 3 }, { "Wu Shu": 3 }, { "Baraqah": 3 }, { "Kenjutsu": 3 }, { "Bukijutsu": 4 }, { "Savate": 3 }, { "Outros": 4 }], Sis: "Dois hits; esquiva de projétil" },
	"Triple Strike": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Garra/Mangual", Vel: -2, Dano: "Especial", DanoPC: "0/1", Vant: ["Descarta Rolagem"], PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }, { "Chute": 1 }], PP: [{ "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Maculelê": 1 }, { "Bojutsu": 1 }, { "Medieval Europeu": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Role 3 hits, use somente os dois maiores." },
	"Turbo Spinning Clothesline": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: 1, Dano: 0, Mov: -1, FdV: 1, Vant: ["Área", "Impacto Dinâmico", "Knockback"], Desv: ["Não afeta Agachamento"], PR: [{ "Esportes": 4 }, "Spinning Clothesline"], PP: [{ "Sanbo": 2 }, { "Maculelê": 2 }, { "Medieval Europeu": 2 }, { "Sojutsu": 3 }, { "Bojutsu": 3 }, { "Capoeira": 4 }, { "Forças Especiais": 4 }, { "Elemental (Ar)": 4 }, { "Kalaripayt": 4 }], Sis: "Acerta todos os hex adjacentes, empurrando 1 hex; o lutador pode se mover e rolar o dano novamente, não afeta oponentes em Manobras de Agachamento" },
	"Turn Punch": { Tec: "Soco/Machado/Espada", Vel: -1, Dano: 4, Mov: "Dois", FdV: 1, PR: [{ Ou: [{ "Soco": 5 }, { "Machado": 5 }, { "Espada": 5 }] }], PP: [{ "Boxe": 4 }, { "Thai Kickboxe": 4 }, { "Vale-Tudo": 4 }, { "Medieval Europeu": 5 }, { "Kickboxe": 5 }, { "Kenjutsu": 5 }, { "Savate": 4 }], Sis: "Gaste 1 FV no 1º turno; a carta pode ficar na mesa e ser jogada outras em conjunto (-1 nos três mods. enquanto ela estiver na mesa); turno 2: +1 dano; turno 3: +1 vel, +2 dano; turno 4 ou posterior: +2 vel, +3 dano" },
	"Ducking Fierce": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: -1, Dano: 4, Vant: ["Agachamento"], PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }], PP: [{ "Karatê Rindoukan": 1 }, { "Ler Drit": 1 }, { "Pankration": 1 }, { "Soul Power": 1 }, { "Kenpo": 1 }, { "Medieval Europeu": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Agachamento" },
	"Elbow Smash": { Tec: "Soco/Faca/Bastão/Espada", Vel: 2, Dano: 2, Mov: "Um", PR: [{ Ou: [{ "Soco": 1 }, { "Faca": 1 }, { "Bastão": 1 }, { "Espada": 1 }] }], PP: [{ "Thai Kickboxe": 1 }, { "Jiu Jitsu": 1 }, { "Karatê Rindoukan": 1 }, { "Maculelê": 1 }, { "Kenjutsu": 1 }, { "Louva-a-Deus": 1 }, { "Punho do Leopardo": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "" },
	"Boshi Ken": { Tec: "Soco/Bastão/Lança/Faca/Espada/Arco/Arremesso", Vel: -1, Dano: 2, Mov: 0, Vant: ["Enfraquece Temp"], PR: [{ Ou: [{ "Soco": 3 }, { "Bastão": 3 }, { "Lança": 3 }, { "Faca": 3 }, { "Espada": 3 }, { "Arco": 3 }, { "Arremesso": 3 }] }, "Shikan Ken"], PP: [{ "Ninjitsu": 2 }, { "Garça Azul": 2 }, { "Kenpo": 2 }, { "Kyujutsu": 2 }, { "Bukijutsu": 2 }], Sis: "Se bem sucedido, o alvo terá -1 MOV no próximo turno" },
	"Haymaker": { Tec: "Soco/Bastão/Espada/Machado/Faca/Mangual/Chicote", Vel: -2, Dano: 4, Mov: -2, PR: [{ Ou: [{ "Soco": 1 }, { "Arma Branca de Corte ou Contusão": 1 }] }], PP: [{ "Medieval Europeu": 1 }, { "Savate": 2 }, { "Outros": 2 }], Sis: "" },
	"Shikan Ken": { Tec: "Soco/Bastão/Lança/Faca/Espada/Arco/Arremesso", Vel: 1, Dano: 1, Mov: 0, Vant: ["Anti-Aérea", "Knockback"], PR: [{ Ou: [{ "Soco": 2 }, { "Bastão": 2 }, { "Lança": 2 }, { "Faca": 2 }, { "Espada": 2 }, { "Arco": 2 }, { "Arremesso": 2 }] }], PP: [{ "Kyujutsu": 1 }, { "Ninjitsu": 2 }, { "Sojutsu": 3 }, { "Kenjutsu": 3 }, { "Karatê Rindoukan": 4 }, { "Garça Azul": 3 }, { "Kenpo": 4 }, { "Bukijutsu": 2 }, { "Bojutsu": 3 }], Sis: "Se bem sucedido, o atacante deve vencer um disputa de FOR para empurrar alvo 1 hex; KD vs. Aérea" },
	"Shuto": { Tec: "Soco/Espada/Arco/Arremesso", Vel: -1, Dano: 3, Mov: -2, Vant: ["Ignora Toughskin"], PR: [{ Ou: [{ "Soco": 3 }, { "Espada": 3 }, { "Arco": 3 }, { "Arremesso": 3 }] }, "Shikan Ken"], PP: [{ "Ninjitsu": 2 }, { "Karatê Rindoukan": 2 }, { "Kyujutsu": 2 }, { "Kenjutsu": 3 }, { "Bukijutsu": 2 }], Sis: "Ignora Toughskin, armaduras, etc.; contra um oponente sem proteção, causa +1 DAN" },
	"Widowmaker": { Tec: "Soco/Bastão/Espada/Machado/Faca/Mangual/Chicote", Vel: -3, Dano: 5, Mov: "Dois", Vant: ["Knockdown", "Aérea", "Esquiva de Projétil"], Desv: ["Não afeta Aérea"], PR: [{ Ou: [{ "Soco": 3 }, { "Arma Branca de Corte ou Contusão": 3 }] }, "Jump", "Haymaker"], PP: [{ "Savate": 1 }, { "Outros": 1 }], Sis: "Se bem sucedido, o alvo sofre KD; não afeta lutadores em Aérea; Aérea; esquiva de projétil" },
	"Heart Punch": { Tec: "Soco/Arco/Arremesso", Vel: -1, Dano: 5, Mov: -2, Desv: ["Não entra em combo", "Sem Dano Real"], PR: [{ Ou: [{ "Soco": 3 }, { "Arco": 3 }, { "Arremesso": 3 }] }, { "Foco": 1 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Kyujutsu": 2 }, { "Tae Kwon Dô": 3 }, { "Forças Especiais": 3 }, { "Sumô": 3 }, { "Boxe": 4 }, { "Kickboxe": 4 }, { "Kung Fu": 4 }, { "Mão de Veneno": 3 }], Sis: "Dano somente para atordoar, não perde Saúde; não pode fazer parte de Combo Atordoante" },
	"Knife Hand Strike": { Tec: "Soco/Espada/Arco/Arremesso", Vel: 1, Dano: -1, Mov: -1, Vant: ["Ignora Vigor"], PR: [{ Ou: [{ "Soco": 3 }, { "Espada": 3 }, { "Arco": 3 }, { "Arremesso": 3 }] }], PP: [{ "Kyujutsu": 2 }, { "Karatê Shotokan": 3 }, { "Kung Fu": 3 }, { "Karatê Rindoukan": 3 }, { "Kenjutsu": 3 }, { "Forças Especiais": 4 }, { "Bukijutsu": 5 }, { "Outros": 5 }], Sis: "Dano aplicado contra ½ do Vigor do alvo caso não esteja bloqueando" },
	"Lunging Punch": { Tec: "Soco/Bastão/Lança/Espada", Vel: 0, Dano: 1, Mov: 1, Vant: ["Ignora Bloqueio", "Agachamento"], PR: [{ Ou: [{ "Soco": 3 }, { "Bastão": 3 }, { "Lança": 3 }, { "Espada": 3 }] }, { "Esportes": 1 }], PP: [{ "Kenjutsu": 1 }, { "Boxe": 2 }, { "Karatê Shotokan": 2 }, { "Kickboxe": 2 }, { "Sojutsu": 2 }, { "Bukijutsu": 3 }, { "Outros": 3 }], Sis: "Agachamento; apenas Kick Defense (ou Weapon Defense, contra o ataque armado) funciona" },
	"Houzantou": { Tec: "Soco", Vel: 0, Dano: 2, Mov: 1, FdV: 1, Vant: ["Knockdown", "Esquiva de Projétil"], Sis: "Esquiva de projétil, KD" },
	"Jet Uppercut": { Tec: "Soco", Vel: 1, Dano: 5, Mov: -3, FdV: 1, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], PR: [{ "Soco": 5 }, "Jump"], PP: [{ "Boxe": 4 }, { "Forças Especiais": 5 }, { "Kickboxe": 5 }], Sis: "Aérea; esquiva de projétil como o Dragon Punch; KD vs. Aérea" },
	"Machine Gun Blow": { Tec: "Soco", Vel: 0, Dano: "0/0/0", Mov: 2, FdV: 1, PR: [{ "Soco": 5 }, "Hyper Fist", "Dashing Punch"], PP: [{ "Boxe": 2 }, { "Kickboxe": 3 }], Sis: "Três hits" },
	"Senkju Tai": { Tec: "Soco", Vel: 0, Dano: 4, Mov: 0, FdV: 1, Vant: ["Knockdown"], Sis: "KD" },
	"Thunderbolt": { Tec: "Soco", Vel: -1, Dano: 3, Mov: -1, Vant: ["Knockdown", "Aérea", "Esquiva de Projétil"], Desv: ["Mesmo Hex"], PR: [{ "Soco": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Boxe": 4 }, { "Outros": 5 }], Sis: "Aérea, esquiva de projétil, causa KD, tem de entrar no mesmo hex" },
	"Cross Counter": { Tec: "Bloqueio", Vel: 2, Dano: 4, Mov: "Dois", FdV: 1, Vant: ["Knockdown", "Ignora Vigor", "Knockback", "Move Depois"], Desv: ["Ataque Condicional"], PR: [{ "Bloqueio": 2 }, { "Soco": 2 }, { "Esportes": 1 }, { "Manipulação": 3 }], PP: [{ "Boxe": 3 }, { "Kickboxe": 3 }, { "Thai Kickboxe": 3 }, { "Aikidô": 3 }, { "Karatê Rindoukan": 3 }, { "Punho Bêbado": 3 }, { "Bojutsu": 4 }, { "Savate": 3 }, { "Tai Chi Chuan": 3 }, { "Outros": 5 }], Sis: "Se o lutador é mais rápido que o oponente, ele deve esperar o seu ataque para acertá-lo logo em seguida, de modo que ele absorve com apenas metade do seu Vigor, empurrando um hex e causando KD; o lutador pode seguir se movimentando após o soco, mantendo-se próximo do oponente; se derrubado ou Dizzy, o atacante não prossegue com o Cross Counter; conta como Manobra de Bloqueio, com bônus de Bloqueio -2 na ABS; se atingir antes de receber o ataque, não empurra, não causa KD e não tem bônus; não há ganho de +2 VEL no próximo turno" },
	"Double Hit Punch": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote/Arco/Arremesso", Vel: -1, Dano: "0/0", Mov: -1, Desv: ["Ataque Condicional"], PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }], PP: [{ "Thai Kickboxe": 1 }, { "Kung Fu": 1, Exceto: ["Escorpião"] }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Kickboxe": 1 }, { "Boxe": 1 }, { "Silat": 1 }, { "Vale-Tudo": 1 }, { "Wrestling": 1 }, { "Forças Especiais": 1 }, { "Bojutsu": 1 }, { "Kenjutsu": 1 }, { "Maculelê": 1 }, { "Sojutsu": 1 }, { "Kyujutsu": 1 }, { "Bukijutsu": 2 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "Dois hits; Oponentes aéreos ou agachados tomam apenas 1 hit" },
	"Burn Knuckle": { Tec: "Soco", Vel: -1, Dano: 5, Mov: 3, Chi: 1, FdV: 1, Vant: ["Knockdown"], PR: [{ "Soco": 3 }, { "Esportes": 3 }, { Ou: [{ "Foco": 2 }, { "Paranormal": 3, Obs: "somente para quem tem Paranormal" }] }], PP: [{ "Jeet Kune Dô": 3 }, { "Ler Drit": 3 }, { "Paranormal": 3 }, { "Silat": 3 }, { "Boxe": 4 }, { "Kickboxe": 4 }, { "Outros": 5 }], Sis: "Linha reta, causa KD" },
	"Boxing Punches": { Tec: "Soco", Vel: "", Dano: "", Mov: "", PR: [{ "Soco": 2 }], PP: [{ "Boxe": 1 }, { "Savate": 2 }, { "Kickboxe": 2 }, { "Thai Kickboxe": 2 }, { "Outros": 3 }], Sis: "3 novos socos básicos" },
	"Cross/hook": { Tec: "Soco", Vel: 0, Dano: 2, Mov: -1, Sis: "Básica" },
	"Straight": { Tec: "Soco", Vel: 1, Dano: 0, Mov: 0, Sis: "Básica" },
	"Uppercut": { Tec: "Soco", Vel: -2, Dano: 4, Mov: -1, Sis: "Básica" },
	"Flicker Jab": { Tec: "Soco/Lança", Vel: 3, Dano: -1, Mov: "Um", Alc: 2, PR: [{ Ou: [{ "Soco": 3 }, { "Lança": 3 }] }, { "Esportes": 1 }], PP: [{ "Boxe": 2 }, { "Sojutsu": 2 }, { "Bukijutsu": 3 }, { "Savate": 2 }, { "Outros": 3 }], Sis: "Alcance 2 hex" },
	"Rabbit Punch": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: 1, Dano: 1, Mov: -1, Vant: ["Ignora Vigor"], Desv: ["Perde Honra", "Mesmo Hex"], PR: [{ Ou: [{ "Soco": 3 }, { "Arma Branca": 3 }] }], PP: [{ "Maculelê": 1 }, { "Boxe": 2 }, { "Kickboxe": 2 }, { "Bukijutsu": 3 }, { "Outros": 3 }], Sis: "Tem de entrar no hex; ignora metade do ABS total, -1 Honra" },
	"White Fang": { Tec: "Soco", Vel: 0, Dano: "2/2", Mov: "Um", FdV: 1, Desv: ["Ataque Condicional"], PR: [{ "Soco": 4 }], PP: [{ "Boxe": 3 }, { "Outros": 4 }], Sis: "Dois hits. Agachados ou aéreos só levam um hit. Bloqueio só absorve um hit, exceto Punch Defense (sem o bônus)." },
	"Split Punch": { Tec: "Soco", Vel: -1, Dano: 2, Mov: "Nenhum", Vant: ["Ignora Vigor", "Agachamento", "Atordoa"], Desv: ["Perde Honra"], PR: [{ "Soco": 2 }, { "Esportes": 2 }], PP: [{ "Jeet Kune Dô": 3 }, { "Lua": 3 }, { "Outros": 4 }], Sis: "Agachamento. Ignora Vigor se não bloquear. Dizzy se causar 1 dano. Perde Honra." },
	"Tameshiwari": { Tec: "Soco", Vel: 1, Dano: "", Mov: "Um", Chi: 1, FdV: 1, DanoPC: 8, Vant: ["Knockdown", "Knockback"], Desv: ["Turno Seguinte"], PR: [{ "Soco": 5 }, { "Foco": 5 }, "Turn Punch"], PP: [{ "Karatê Shotokan": 4 }, { "Karatê Rindoukan": 4 }, { "Boxe": 4 }, { "Forças Especiais": 4 }, { "Kung Fu": 5, Exceto: ["Garça Azul", "Serpente", "Mão de Veneno", "Punho Bêbado", "Escorpião"] }, { "Tai Chi Chuan": 5 }, { "Ninjitsu": 5 }], Sis: "Tem de carregar por um turno. No seguinte, FOR + SOCO x 2 de dano, causa KD mesmo bloqueando, empurra FOR hexes" },
	"Reaping Palm": { Tec: "Soco", Vel: -2, Dano: 4, Mov: -1, FdV: 1, Vant: ["Knockdown", "Esquiva de Projétil"], Desv: ["Esquiva Condicional"], PR: [{ "Soco": 4 }, { "Esportes": 1 }, { "Foco": 1 }], PP: [{ "Kung Fu": 3 }, { "Tai Chi Chuan": 3 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }, { "Lua": 4 }, { "Sumô": 4 }, { "Baraqah": 4 }, { "Outros": 5 }], Sis: "Linha reta; KD; gastando 1 Chi, alcance +1 hex com dano +3; se for mais rápido e interromper, anula um projétil por turno gastando 1 Chi e com 2 sucessos em Raciocínio (sem causar dano)" },
	"Metsu Shoryuken": { Tec: "Soco", Vel: 1, Dano: 7, Mov: -1, FdV: 1, Chi: 1, Vant: ["Anti-Aérea", "Esquiva de Projétil", "Dano Agravado"], Desv: ["Perde Honra", "Ataque Condicional", "Esquiva Condicional"], PR: [{ "Soco": 5 }, { "Fúria Assassina": 3 }, "Dragon Punch"], PP: [{ "Karatê Shotokan": 3 }], Sis: "KD vs. Aérea; empourra 1 hex; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva; Dano Agravado, -1 Honra; tem de estar com a Fúria Assassina ativada mas não acumula os efeitos dela" },
	"Short Swing Blow": { Tec: "Soco", Vel: -2, Dano: 3, Mov: "Dois/Um", PR: [{ "Soco": 5 }, "Ducking Blow"], PP: [{ "Boxe": 2 }, { "Kickboxe": 3 }, { "Savate": 3 }, { "Outros": 4 }], Sis: "anda dois hexes para esquivar, anda um para bater" },
	"Alacer Wrist": { Tec: "Soco/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: 1, Dano: 0, Mov: 2, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Move Depois"], PR: [{ Ou: [{ "Soco": 2 }, { "Arma Branca": 2 }] }, { "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 3 }, { "Baraqah": 3 }, { "Ninjitsu Espanhol": 3 }, { "Maculelê": 3 }, { "Bukijutsu": 4 }, { "Outros": 4 }], Sis: "Aérea; esquiva de projétil como Jump; Linha Reta; o atacante pode fazer o ataque a qualquer momento e continuar o movimento" },

	//Chute
	"Air Hurricane Kick": { Tec: "Chute/Faca/Bastão", Vel: -1, Dano: -1, Mov: 1, Chi: 1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Área", "Impacto Dinâmico"], PR: [{ Ou: [{ "Chute": 4 }, { "Faca": 4 }, { "Bastão": 4 }] }, { "Esportes": 3 }, "Jump", "Hurricane Kick"], PP: [{ "Karatê Shotokan": 1 }, { "Kung Fu": 1, Exceto: ["Tigre", "Louva-a-Deus"] }, { "Wu Shu": 1 }, { "Elemental (Ar)": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Maculelê": 1 }], Sis: "Igual Hurricane Kick; salta sobre projéteis como Jump" },
	"Backflip Kick": { Tec: "Chute", Vel: 0, Dano: 2, Mov: "Dois", Vant: ["Move Depois"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Tae Kwon Dô": 1 }, { "Ninjitsu Espanhol": 2 }, { "Capoeira": 2 }, { "Wu Shu": 2 }, { "Jeet Kune Dô": 2 }, { "Ninjitsu": 2 }, { "Kung Fu": 3 }, { "Forças Especiais": 3 }, { "Lua": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Maculelê": 3 }, { "Outros": 4 }], Sis: "Mov para trás após dano" },
	"Double Dread Kick": { Tec: "Chute", Vel: -2, Dano: "1/4", Mov: 1, FdV: 1, Vant: ["Knockback"], Desv: ["Mesmo Hex", "Ataque Condicional"], PR: [{ "Chute": 3 }, "Double Hit Kick"], PP: [{ "Thai Kickboxe": 3 }, { "Kickboxe": 3 }, { "Vale-Tudo": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Karatê Shotokan": 4 }, { "Karatê Rindoukan": 4 }, { "Ler Drit": 4 }, { "Kung Fu": 4 }, { "Forças Especiais": 4 }], Sis: "Dois hits; dois testes de dano: o 1º, com +1 DAN, joga o alvo 1 hex para trás; o atacante deve mover-se para o hex do oponente e fazer o 2º ataque com +4; pode usar o 2º ataque se o alvo estiver a alcance" },
	"Sanren Geki": { Tec: "Chute", Vel: -2, Dano: "1/1/4", Mov: 1, FdV: 1, Chi: 1, Vant: ["Knockdown", "Knockback"], Desv: ["Ataque Condicional"], PR: [{ "Chute": 5 }, { "Esportes": 2 }, "Double Dread Kick"], PP: [{ "Tae Kwon Dô": 4 }, { "Thai Kickboxe": 4 }, { "Karatê Rindoukan": 5 }, { "Tigre": 4 }], Sis: "Três hits; Como Double Dread Kick, mas com três chutes: dano rolado três vezes; cada um dos dois primeiros empurra 1 hex e o lutador acompanha; o último causa KD" },
	"Double Hit Kick": { Tec: "Chute", Vel: -2, Dano: "1/1", Mov: -1, Desv: ["Ataque Condicional"], PR: [{ "Chute": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Kung Fu": 1 }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Kickboxe": 1 }, { "Wu Shu": 1 }, { "Silat": 1 }, { "Vale-Tudo": 1 }, { "Tae Kwon Dô": 1 }, { "Soul Power": 1 }, { "Karatê Rindoukan": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Medieval Europeu": 1 }, { "Maculelê": 1 }, { "Ninjitsu": 1 }, { "Kalaripayt": 1 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "Dois hits a menos que o alvo esteja em Aérea ou Agachamento" },
	"Double Hit Knee": { Tec: "Chute", Vel: 0, Dano: "0/0", Mov: -2, PR: [{ "Chute": 2 }], PP: [{ "Thai Kickboxe": 1 }, { "Capoeira": 1 }, { "Pankration": 1 }, { "Tae Kwon Dô": 1 }, { "Ninjitsu": 1 }, { "Lua": 1 }, { "Outros": 2 }], Sis: "Dois hits" },
	"Dragon Kick": { Tec: "Chute", Vel: -1, Dano: "6/6", Mov: -2, Chi: 1, FdV: 1, Vant: ["Knockdown", "Esquiva de Projétil", "Área", "Knockback"], Desv: ["Ataque Condicional", "Esquiva Condicional"], PR: [{ "Chute": 5 }, { "Foco": 4 }, "Jump"], PP: [{ "Kung Fu": 5, Exceto: ["Serpente"] }, { "Silat": 5 }], Sis: "Dois hits; KD e joga todos os alvos 1 hex para trás; 2 testes vs. alvo que estiver no hex adjacente no começo do movimento; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Flash Kick": { Tec: "Chute/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote", Vel: -1, Dano: 7, Chi: 1, FdV: 1, Vant: ["Anti-Aérea", "Aérea"], PR: [{ Ou: [{ "Chute": 3 }, { "Arma Branca": 3 }] }, { "Esportes": 2 }, { "Foco": 2 }], PP: [{ "Forças Especiais": 4 }, { "Tae Kwon Dô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Medieval Europeu": 4 }, { "Bukijutsu": 5 }, { "Outros": 5 }], Sis: "Aérea; KD vs. Aérea" },
	"Flying Knee Thrust": { Tec: "Chute", Vel: 1, Dano: 2, Mov: 1, FdV: 1, Vant: ["Anti-Aérea", "Aérea"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Thai Kickboxe": 1 }, { "Ler Drit": 1 }, { "Forças Especiais": 1 }, { "Kickboxe": 1 }, { "Jeet Kune Dô": 1 }, { "Pankration": 1 }, { "Vale-Tudo": 1 }, { "Outros": 2 }], Sis: "Aérea; KD vs. Aérea" },
	"Flying Thrust Kick": { Tec: "Chute/Lança", Vel: 0, Dano: 6, Mov: -2, FdV: 1, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil", "Knockback"], Desv: ["Esquiva Condicional"], PR: [{ Ou: [{ "Chute": 4 }, { "Lança": 4 }] }, { "Esportes": 4 }, "Jump"], PP: [{ "Forças Especiais": 3 }, { "Karatê Rindoukan": 3 }, { "Wu Shu": 4 }, { "Tae Kwon Dô": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Ninjitsu": 4 }, { "Savate": 4 }, { "Outros": 5 }], Sis: "KD vs. Aérea; joga o alvo 1 hex para trás; esquiva de projétil; não pode atacar o oponente que lançou o projétil de que se esquiva" },
	"Flying Twin Kick": { Tec: "Chute", Vel: 0, Dano: "1/1", Mov: 1, FdV: 1, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], Desv: ["Ataque Condicional"], PR: [{ "Chute": 5 }, "Jump", "Double Hit Kick"], PP: [{ "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Jeet Kune Dô": 3 }, { "Kickboxe": 4 }, { "Thai Kickboxe": 4 }, { "Savate": 4 }, { "Capoeira": 4 } ], Sis: "Dois hits; KD vs. Aérea se causar dano; contra oponente em Agachamento, só um hit e sem KD; Aérea; esquiva de projétil como Jump" },
	"Two Sided Jumping Kick": { Tec: "Chute", Vel: 0, Dano: 2, Mov: -1, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil", "Área", "Knockback"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Ninjitsu Espanhol": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Forças Especiais": 2 }, { "Kung Fu": 2, Exceto: ["Tigre"] }, { "Silat": 2 }, { "Capoeira": 2 } ], Sis: "O lutador ocupa o hex central de uma linha reta de 3 hex, com um oponente em cada ponta, e o dano atinge os dois; KD vs. Aérea; oponentes no solo recuam 1 hex se falharem numa disputa de Força; Aérea após se posicionar; esquiva de projétil como Jump" },
	"Foot Sweep": { Tec: "Chute/Espada/Bastão/Lança/Machado/Mangual/Chicote", Vel: -2, Dano: 3, Mov: -2, Vant: ["Knockdown", "Agachamento"], PR: [{ Ou: [{ "Chute": 2 }, { "Espada": 2 }, { "Bastão": 2 }, { "Lança": 2 }, { "Machado": 2 }, { "Mangual": 2 }, { "Chicote": 2 }] }], PP: [{ "Thai Kickboxe": 1 }, { "Karatê Shotokan": 1 }, { "Forças Especiais": 1 }, { "Sumô": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Jiu Jitsu": 1 }, { "Pankration": 1 }, { "Tai Chi Chuan": 1 }, { "Vale-Tudo": 1 }, { "Tae Kwon Dô": 1 }, { "Karatê Rindoukan": 1 }, { "Punho do Leopardo": 1 }, { "Medieval Europeu": 1 }, { "Sojutsu": 1 }, { "Kalaripayt": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Agachamento; KD" },
	"Kick Roll": { Tec: "Chute", Vel: 1, Dano: 2, Mov: "Um", Vant: ["Agachamento"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Capoeira": 1 }, { "Outros": 2 }], Sis: "Agachamento; rolamento para frente atacando com o pé" },
	"Forward Flip Knee": { Tec: "Chute", Vel: -2, Dano: 4, Mov: "Dois", Vant: ["Aérea", "Anula Ataque"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Capoeira": 2 }, { "Wu Shu": 2 }, { "Ninjitsu Espanhol": 3 }, { "Ler Drit": 3 }, { "Kung Fu": 3 }, { "Forças Especiais": 3 }, { "Jeet Kune Dô": 3 }, { "Outros": 4 }], Sis: "Aérea; não esquiva de projétil; somente acerta alvos no mesmo e/ou adjacente hex; o atacante move-se para trás do alvo e rola o dano; se o alvo foi interrompido, perde o ataque" },
	"Great Wall Of China": { Tec: "Chute", Vel: -2, Dano: "1/1/1", FdV: 2, PR: [{ "Chute": 5 }, "Lightning Leg"], PP: [{ "Wu Shu": 5 }, { "Tae Kwon Dô": 5 }, { "Majestic Crow Kung Fu": 5 }], Sis: "Três hits, afeta 3 hex adjacentes e consecutivos" },
	"Handstand Kick": { Tec: "Chute", Vel: -1, Dano: 4, Mov: -2, Vant: ["Anti-Aérea"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Ninjitsu Espanhol": 1 }, { "Forças Especiais": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Soul Power": 1 }, { "Capoeira": 1 }, { "Escorpião": 1 }, { "Sojutsu": 1 }, { "Ninjitsu": 1 }, { "Kalaripayt": 1 }, { "Outros": 2 }], Sis: "KD vs. Aérea" },
	"Hurricane Kick": { Tec: "Chute/Bastão/Lança/Espada/Machado/Chicote/Faca/Mangual/Garra", Vel: 0, Dano: -1, Mov: -1, Chi: 1, FdV: 1, Vant: ["Aérea", "Área", "Impacto Dinâmico", "Knockback"], PR: [{ Ou: [{ "Chute": 4 }, { "Arma Branca": 4 }] }, { "Esportes": 3 }], PP: [{ "Karatê Shotokan": 4 }, { "Tae Kwon Dô": 4 }, { "Kenjutsu": 4 }, { "Bojutsu": 4 }, { "Maculelê": 4 }, { "Kung Fu": 5 }, { "Wu Shu": 5 }, { "Jeet Kune Dô": 5 }, { "Elemental (Ar)": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Shan Tsung": 4 }], Sis: "Linha Reta; acerta todos os hex adjacentes e o mesmo hex, causando dano toda vez que se move; todos os alvos recuam um hex; Aérea" },
	"Lightning Leg": { Tec: "Chute", Vel: -2, Dano: "1/1/1", FdV: 1, PR: [{ "Chute": 4 }, "Double Hit Kick"], PP: [{ "Wu Shu": 3 }, { "Tae Kwon Dô": 3 }, { "Escorpião": 3 }, { "Thai Kickboxe": 4 }, { "Kung Fu": 4, Exceto: ["Tigre"] }, { "Savate": 5 }, { "Jeet Kune Dô": 4 }, { "Silat": 4 }, { "Vale-Tudo": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Capoeira": 5 }, { "Forças Especiais": 5 }], Sis: "Três hits" },
	"Slide Kick": { Tec: "Chute", Vel: -1, Dano: 3, Mov: 1, Vant: ["Knockdown"], PR: [{ "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Kabaddi": 2 }, { "Ninjitsu Espanhol": 2 }, { "Ler Drit": 2 }, { "Kickboxe": 2 }, { "Aikidô": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Kalaripayt": 2 }, { "Tae Kwon Dô": 2 }, { "Soul Power": 2 }, { "Maculelê": 2 }, { "Sojutsu": 2 }, { "Savate": 2 }, { "Outros": 3 }], Sis: "KD a menos que o alvo esteja bloqueando, Agachamento" },
	"Spinning Foot Sweep": { Tec: "Chute/Bastão/Lança/Machado", Vel: -2, Dano: 3, FdV: 1, Vant: ["Knockdown", "Agachamento"], PR: [{ Ou: [{ "Chute": 2 }, { "Bastão": 2 }, { "Lança": 2 }, { "Machado": 2 }] }, { "Esportes": 1 }, "Foot Sweep"], PP: [{ "Forças Especiais": 1 }, { "Sumô": 1 }, { "Aikidô": 1 }, { "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Sojutsu": 1 }, { "Medieval Europeu": 1 }, { "Escorpião": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Agachamento; KD a menos que o alvo esteja bloqueando" },
	"Stepping Front Kick": { Tec: "Chute", Vel: 0, Dano: "1/1", Mov: 1, FdV: 1, Alc: 0, Vant: ["Knockback"], Desv: ["Ataque Condicional"], PR: [{ "Chute": 4 }, "Double Hit Kick"], PP: [{ "Kung Fu": 3 }, { "Jeet Kune Dô": 3 }, { "Silat": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Ler Drit": 4 }, { "Kickboxe": 4 }, { "Wu Shu": 4 }], Sis: "Dois hits; o atacante se move para o hex do alvo para o 1º dano, forçando-o recuar um hex antes do 2º teste; só pode usar o 2º ataque se estiver a alcance" },
	"Whirlwind Kick": { Tec: "Chute", Vel: -2, Dano: 0, Mov: -1, FdV: 2, Vant: ["Aérea", "Área", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, { "Esportes": 4 }], PP: [{ "Wu Shu": 4 }, { "Karatê Shotokan": 5 }, { "Tae Kwon Dô": 5 }, { "Majestic Crow Kung Fu": 5 }, { "Karatê Rindoukan": 5 }], Sis: "Linha Reta; acerta todos os hex adjacentes e o mesmo hex, causando dano toda vez que se move; todos os alvos recuam um hex; Aérea" },
	"Wounded Knee": { Tec: "Chute/Bastão/Lança/Espada/Machado/Faca/Mangual/Chicote/Arco/Arremesso", Vel: -2, Dano: 3, Mov: -1, Vant: ["Enfraquece Temp"], PR: [{ Ou: [{ "Chute": 3 }, { "Arma Branca": 3 }] }], PP: [{ "Thai Kickboxe": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Kickboxe": 2 }, { "Baraqah": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Tae Kwon Dô": 2 }, { "Kenjutsu": 2 }, { "Punho do Leopardo": 2 }, { "Kyujutsu": 2 }, { "Bojutsu": 2 }, { "Bukijutsu": 3 }, { "Outros": 3 }], Sis: "Alvo tem -2 VEL nos chutes -2 MOV em todas as manobras nos próximos 2 turnos se bem sucedido" },
	"Forward Slide Kick": { Tec: "Chute", Vel: 0, Dano: 2, Mov: 0, Vant: ["Knockdown"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Ler Drit": 2 }, { "Ninjitsu Espanhol": 3 }], Sis: "KD a menos que o alvo esteja bloqueando" },
	"Scissor Kick": { Tec: "Chute", Vel: 0, Dano: "3/3", Mov: 3, FdV: 1, Vant: ["Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump"], PP: [{ "Ler Drit": 3 }, { "Jeet Kune Dô": 3 }, { "Tae Kwon Dô": 3 }, { "Ninjitsu Espanhol": 4 }, { "Wu Shu": 4 }], Sis: "Dois hits; Aérea" },
	"Tiger Knee": { Tec: "Chute", Vel: 3, Dano: 2, Mov: 0, FdV: 2, Vant: ["Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Thai Kickboxe": 4 }, { "Vale-Tudo": 4 }, { "Tae Kwon Dô": 4 }, { "Forças Especiais": 5 }, { "Kickboxe": 5 }, { "Jeet Kune Dô": 5 }, { "Tigre": 5 }], Sis: "KD; Aérea; esquiva de projétil" },
	"Ax Kick": { Tec: "Chute/Lança/Bastão/Machado", Vel: -1, Dano: 4, Mov: -2, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil", "Acerta Agachamento"], Desv: ["Mesmo Hex"], PR: [{ Ou: [{ "Chute": 2 }, { "Lança": 2 }, { "Bastão": 2 }, { "Machado": 2 }] }, "Jump"], PP: [{ "Savate": 2 }, { "Tae Kwon Dô": 2 }, { "Karatê Rindoukan": 2 }, { "Medieval Europeu": 2 }, { "Forças Especiais": 3 }, { "Kickboxe": 3 }, { "Vale-Tudo": 3 }, { "Sojutsu": 3 }, { "Bojutsu": 3 }, { "Kung Fu": 4 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }], Sis: "Precisa entrar no hex do oponente; KD vs. Aérea; Acerta oponentes em Agachamento; Aérea; esquiva de projétil" },
	"Cartwheel Kick": { Tec: "Chute", Vel: 0, Dano: 1, Mov: 2, FdV: 1, Vant: ["Knockback"], PR: [{ "Chute": 2 }, { "Esportes": 2 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu": 2 }, { "Wu Shu": 2 }, { "Outros": 3 }], Sis: "Linha Reta; Dano = Força + Chute + 1 para cada hex que andou; o alvo recua 1 hex" },
	"Heel Stamp": { Tec: "Chute", Vel: 2, Dano: -4, Mov: 1, Vant: ["Knockback", "Move Depois"], PR: [{ "Chute": 1 }, { "Esportes": 1 }], PP: [{ "Ninjitsu": 1 }, { "Tae Kwon Dô": 1 }, { "Medieval Europeu": 1 }, { "Kyujutsu": 2 }, { "Outros": 3 }], Sis: "O atacante recua 1 hex após o dano, o alvo recua [(Força + Esportes do atacante) - Força do alvo] hex" },
	"Reverse Frontal Kick": { Tec: "Chute", Vel: -1, Dano: 3, Mov: -1, Vant: ["Ignora Bloqueio"], PR: [{ "Chute": 3 }, "Double Hit Kick"], PP: [{ "Savate": 1 }, { "Kickboxe": 1 }, { "Tae Kwon Dô": 1 }, { "Wu Shu": 2 }, { "Outros": 3 }], Sis: "Ignora bloqueios" },
	"Forward Backflip Kick": { Tec: "Chute", Vel: 2, Dano: "1/1", Mov: "Dois", FdV: 1, Vant: ["Knockdown"], Desv: ["Ataque Condicional"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump", "Backflip Kick"], PP: [{ "Capoeira": 1 }, { "Ninjitsu Espanhol": 1 }, { "Wu Shu": 1 }, { "Tae Kwon Dô": 1 }, { "Kung Fu": 2 }, { "Forças Especiais": 2 }, { "Outros": 3 }], Sis: "Dois hits e KD se o atacante interromper um alvo em Aérea" },
	"Bushin Hurricane Kick": { Tec: "Chute", Vel: 1, Dano: -1, Mov: "Um", Chi: 1, FdV: 1, Vant: ["Impacto Técnico", "Knockdown", "Área", "Knockback"], Sis: "Todos ao redor são atingidos e empurrados para trás; oponentes no mesmo hex são puxados pelo golpe, podendo ser acertados até um número de vezes igual à Técnica Esportes do usuário; para cada novo ataque, devem ter sofrido dano no ataque anterior; KD no último acerto" },
	"Dankukyaku": { Tec: "Chute", Vel: 0, Dano: -1, Mov: -1, FdV: 2, Vant: ["Aérea", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Karatê Shotokan": 3 }, { "Tae Kwon Dô": 3 }, { "Karatê Rindoukan": 3 }, { "Forças Especiais": 4 }, { "Kung Fu": 4 }, { "Wu Shu": 4 }, { "Jeet Kune Dô": 4 }, { "Majestic Crow Kung Fu": 4 }], Sis: "Linha Reta; Aérea; causa dano a cada hex em que entra, e o alvo é jogado 1 hex para trás (knockback); pode seguir um único oponente, acertando-o a cada hex, até gastar o Movimento; o oponente pode Bloquear cada rolamento; os danos múltiplos não se combinam para Dizzy" },
	"Dive Kick": { Tec: "Chute", Vel: 0, Dano: 2, Mov: -1, Vant: ["Aérea", "Esquiva de Projétil", "Acerta Agachamento"], Desv: ["Mesmo Hex"], PR: [{ "Chute": 2 }, { "Esportes": 2 }, "Jump"], PP: [{ "Tai Chi Chuan": 2 }, { "Karatê Rindoukan": 2 }, { "Kung Fu": 3 }, { "Thai Kickboxe": 3 }, { "Pankration": 3 }, { "Tae Kwon Dô": 3 }, { "Karatê Shotokan": 3 }, { "Wu Shu": 3 }, { "Savate": 3 }, { "Baraqah": 4 }, { "Capoeira": 3 }, { "Outros": 4 }], Sis: "Aérea; esquiva de projétil; termina o ataque no hex do oponente; acerta oponentes em Agachamento" },
	"Power Kick": { Tec: "Chute", Vel: -2, Dano: 5, Mov: "Dois", Vant: ["Anti-Aérea", "Knockback"], PR: [{ "Chute": 3 }], PP: [{ "Forças Especiais": 3 }, { "Karatê Shotokan": 3 }, { "Karatê Rindoukan": 3 }, { "Tae Kwon Dô": 3 }, { "Kickboxe": 4 }, { "Wu Shu": 4 }, { "Savate": 4 }, { "Outros": 5 }], Sis: "Empurra a vítima 1 hex para trás; KD vs. Aérea se causar dano" },
	"Soccer Kick": { Tec: "Chute", Vel: -2, Dano: 4, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Chute": 2 }], PP: [{ "Outros": 2 }], Sis: "Causa KD se causar dano" },
	"Rhino Horn": { Tec: "Chute", Vel: -1, Dano: 3, Mov: 3, FdV: 1, Vant: ["Aérea"], PR: [{ "Chute": 4 }, { "Esportes": 3 }], PP: [{ "Capoeira": 3 }, { "Wu Shu": 4 }, { "Kung Fu": 4 }, { "Tae Kwon Dô": 4 }, { "Kickboxe": 4 }, { "Outros": 5 }], Sis: "Aérea" },
	"Roundabout Kick": { Tec: "Chute", Vel: -2, Dano: 4, FdV: 1, Vant: ["Knockdown", "Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Karatê Shotokan": 2 }, { "Kickboxe": 2 }, { "Savate": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 3 }, { "Capoeira": 3 }, { "Outros": 4 }], Sis: "Acerta oponentes no mesmo hex ou adjacente igual à técnica Chute do lutador; causa KD; Aérea" },
	"Wheel Kick": { Tec: "Chute", Vel: -1, Dano: 3, Mov: 1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, "Jump"], PP: [{ "Thai Kickboxe": 3 }, { "Capoeira": 3 }, { "Wu Shu": 3 }, { "Karatê Shotokan": 3 }, { "Karatê Rindoukan": 3 }, { "Jeet Kune Dô": 3 }, { "Kung Fu": 3 }, { "Savate": 3 }, { "Baraqah": 3 }, { "Outros": 4 }], Sis: "Aérea, esquiva de projétil" },
	"Wind Kick": { Tec: "Chute", Vel: 0, Dano: 3, Mov: 2, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil"], Sis: "Roundhouse voador com giro de corpo; Aérea; esquiva de projétil como o Jump" },
	"Gekiro": { Tec: "Chute", Vel: 1, Dano: -1, Mov: "Um", FdV: 2, Alc: 0, Vant: ["Impacto Técnico", "Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Chute": 4 }, { "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 3 }, { "Silat": 3 }, { "Kung Fu": 4 }, { "Karatê Shotokan": 4 }, { "Tae Kwon Dô": 4 }, { "Karatê Rindoukan": 4 }, { "Jiu Jitsu": 4 }, { "Outros": 5 }], Sis: "Mesmo hex; Hits = Esportes; Causa KD; Aérea; esquiva de projétil como Jump" },
	"Flamingo Stance": { Tec: "Chute", Vel: "Especial", Dano: "Nenhum", Mov: "Especial", PC: 1, PR: [{ "Chute": 3 }, { "Esportes": 1 }], PP: [{ "Tae Kwon Dô": 1 }, { "Karatê Rindoukan": 1 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "Precisa de carta de combate (jogada no começo do turno); +1 Vel em chutes especiais; Movimento vira Um ou 1/2 (Aéreas); em combo, declarada junto à manobra" },
	"Bushin Sempu Kyaku": { Tec: "Chute/Bastão", Vel: 1, Dano: -1, Mov: "Um", Chi: 1, FdV: 1, Vant: ["Impacto Técnico", "Knockdown", "Aérea", "Esquiva de Projétil", "Área"], Desv: ["Mesmo Hex"], PR: [{ Ou: [{ "Chute": 4 }, { "Bastão": 4 }] }, { "Esportes": 3 }, "Jump", { Ou: [{ "Herança de Clã": 4, Obs: "somente ninjas" }, { Manobra: "Hurricane Kick", Obs: "somente Shotokan" }, { "Elemental": 4, Obs: "somente Elementais" }] }], PP: [{ "Ninjitsu": 4 }, { "Karatê Shotokan": 4 }, { "Elemental (Ar)": 4 }, { "Bojutsu": 4 }], Sis: "Tem de entrar no hex. Acerta todos ao redor. Hits = Esportes. Se não causar dano, acaba. KD. Manobra Aérea; esquiva de projétil como Jump." },
	"Take Down": { Tec: "Chute", Vel: "+0", Dano: 2, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Chute": 3 }], PP: [{ "Tae Kwon Dô": 2 }, { "Ninjitsu": 2 }, { "Lua": 2 }, { "Ninjitsu Espanhol": 2 }, { "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Capoeira": 3 }, { "Outros": 4 }], Sis: "Apresamento. KD." },
	"Flying Kick": { Tec: "Chute", Vel: "+0", Dano: 3, Mov: 2, FdV: 1, Vant: ["Knockdown", "Aérea"], PR: [{ "Chute": 3 }, { "Esportes": 4 }, "Jump"], PP: [{ "Kung Fu": 2, Exceto: ["Tigre", "Louva-a-Deus"] }, { "Jeet Kune Dô": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 4 }, { "Outros": 5 }], Sis: "Aérea. KD." },
	"Bicycle Kick": { Tec: "Chute", Vel: 0, Dano: 0, Mov: 1, FdV: 1, Vant: ["Aérea", "Impacto Dinâmico", "Knockback"], PR: [{ "Chute": 4 }, "Flying Kick"], PP: [{ "Kung Fu": 4, Exceto: ["Wudang"] }, { "Wu Shu": 5 }], Sis: "Linha Reta; causando dano toda vez que entra no hex da vítima; o alvo recua um hex; Aérea" },
	"Somersault Kick": { Tec: "Chute", Vel: -1, Dano: "2/7", Mov: "Um", Chi: 1, FdV: 1, Desv: ["Ataque Condicional"], PR: [{ "Chute": 5 }, { "Esportes": 4 }, "Flash Kick"], PP: [{ "Forças Especiais": 2 }, { "Outros": 4 }], Sis: "Dois hits se não andar" },
	"Slash Kick": { Tec: "Chute", Vel: -1, Dano: 5, Mov: 3, Chi: 1, FdV: 1, Vant: ["Knockdown"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, { "Foco": 2 }], PP: [{ "Thai Kickboxe": 4 }, { "Outros": 5 }], Sis: "Linha reta, causa KD" },
	"Shadow Kick": { Tec: "Chute", Vel: 0, Dano: 4, Mov: 2, Chi: 1, Vant: ["Knockdown"], Desv: ["Não afeta Agachamento"], PR: [{ "Chute": 3 }, { "Esportes": 3 }, { "Foco": 2 }], PP: [{ "Jeet Kune Dô": 3 }, { "Karatê Shotokan": 3 }, { "Wu Shu": 3 }, { "Karatê Rindoukan": 3 }, { "Outros": 5 }], Sis: "Causa KD. Não afeta agachamento." },
	"Rising Jaguar": { Tec: "Chute", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 1, FdV: 2, Sis: "Manobra fanmade removida. Muito roubada." },
	"Spin Kick": { Tec: "Chute", Vel: "Especial", Dano: "Especial", Mov: "Especial", FdV: 1, PC: 2, PR: [{ "Chute": 4 }, "Foot Sweep"], PP: [{ "Ninjitsu": 4 }, { "Capoeira": 4 }, { "Ninjitsu Espanhol": 4 }, { "Wu Shu": 4 }, { "Kung Fu": 5 }, { "Kickboxe": 5 }, { "Forças Especiais": 5 }], Sis: "Deve ser jogado com um Chute Básico ou Foot Sweep (turno 2 ou 3), adiciona +2 na VEL; pode ser jogado por até 3 turnos consecutivos; se usar Foot Sweep, não pode usar de novo no turno seguinte;" },
	"Sonic Scythe": { Tec: "Chute", Vel: -1, Dano: 4, Mov: "Nenhum", Alc: 2, Chi: 1, PR: [{ "Chute": 4 }, "Flash Kick"], PP: [{ "Forças Especiais": 2 }, { "Ninjitsu": 2 }, { "Kung Fu": 3 }, { "Outros": 4 }], Sis: "Alcance 2 hexes" },

	//bloqueio
	"Deflecting Punch": { Tec: "Soco", Vel: 2, Dano: 0, Vant: ["Contra Ataque", "Absorção", "Mais Velocidade"], PR: [{ "Bloqueio": 3 }, { "Soco": 1 }, "Punch Defense"], PP: [{ "Boxe": 1 }, { "Kung Fu": 1 }, { "Kickboxe": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jeet Kune Dô": 1 }, { "Jiu Jitsu": 1 }, { "Silat": 1 }, { "Tai Chi Chuan": 1 }, { "Tae Kwon Dô": 1 }, { "Vale-Tudo": 1 }, { "Ninjitsu": 1 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "Bônus de BLOCK apenas para socos; Após a ABS faça um contra-soco (vs. qualquer ataque)" },
	"Energy Reflection": { Tec: "Bloqueio", Vel: 1, Dano: "Especial", Chi: 1, Vant: ["Esquiva de Projétil"], PR: [{ "Bloqueio": 4 }, { "Foco": 4 }, "Missile Reflection"], PP: [{ "Tai Chi Chuan": 2 }, { "Soul Power": 2 }, { "Kalaripayt": 2 }, { "Kyujutsu": 2 }, { "Kabaddi": 3 }, { "Karatê Shotokan": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Jiu Jitsu": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Kenjutsu": 3 }, { "Outros": 4 }], Sis: "Cada projétil requer 2 sucessos num teste de Raciocínio; 1 Chi por projétil" },
	"Energy Absorption": { Tec: "Bloqueio", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Chi: 1, Vant: ["Anula Ataque"], Sis: "Como Energy Reflection, mas anula o projétil de energia e absorve o Chi nele utilizado; 1 Chi por turno de ativação" },
	"Kick Defense": { Tec: "Bloqueio", Vel: 4, Abs: 2, Vant: ["Impede KD", "Absorção", "Mais Velocidade"], PR: [{ "Bloqueio": 2 }], PP: [{ "Tae Kwon Dô": 0 }, { "Outros": 1 }], Sis: "ABS+4 vs. Chute; -2 vs. outros" },
	"Maka Wara": { Tec: "Bloqueio", Vel: "Especial", Dano: "Especial", Mov: "Especial", DanoPC: -3, Vant: ["Dano Passivo"], PR: [{ "Bloqueio": 4 }], PP: [{ "Kung Fu": 3 }, { "Karatê Shotokan": 3 }, { "Sumô": 3 }, { "Thai Kickboxe": 3 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Pankration": 3 }, { "Silat": 3 }, { "Tae Kwon Dô": 3 }, { "Karatê Rindoukan": 3 }, { "Medieval Europeu": 3 }, { "Wu Shu": 4 }, { "Jiu Jitsu": 4 }, { "Sojutsu": 4 }, { "Maculelê": 4 }, { "Ninjitsu": 4 }, { "Bojutsu": 4 }, { "Outros": 5 }], Sis: "Passiva no bloqueio, causa dano no atacante;" },
	"Missile Reflection": { Tec: "Bloqueio", Vel: 3, Mov: -1, PR: [{ "Bloqueio": 4 }], PP: [{ "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Kenjutsu": 1 }, { "Medieval Europeu": 1 }, { "Kyujutsu": 1 }, { "Bojutsu": 1 }, { "Outros": 2 }], Sis: "DES para refletir projétil; armas de arremesso=1 sucesso; flechas=2; armas de fogo=3 e um pedaço de material; balas não podem ser refletidas no atirador" },
	"Punch Defense": { Tec: "Bloqueio", Vel: 4, Abs: 2, Vant: ["Impede KD", "Absorção", "Mais Velocidade"], PR: [{ "Bloqueio": 2 }], PP: [{ "Outros": 1 }], Sis: "ABS+4 vs. Soco; -2 vs. outros" },
	"San He": { Tec: "Bloqueio", Vel: 2, Chi: 1, Abs: 3, Vant: ["Impede KD", "Absorção"], PR: [{ "Bloqueio": 3 }, { "Foco": 2 }], PP: [{ "Tai Chi Chuan": 2 }, { "Elemental (Planta)": 2 }, { "Kalaripayt": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3 }, { "Sumô": 3 }, { "Wu Shu": 3 }, { "Ler Drit": 3 }, { "Aikidô": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Soul Power": 3 }, { "Sojutsu": 3 }, { "Kenjutsu": 3 }, { "Karatê Shotokan": 4 }, { "Karatê Rindoukan": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Bojutsu": 4 }], Sis: "BlOCK x2 na ABS; não sofre KD e não pode ser forçado para fora do hex exceto por Apresamentos; o lutador não ganha +2 na VEL no próximo turno" },

	//apresamento
	"Air Suplex": { Tec: "Apresamento", Vel: -1, Dano: 4, Mov: 0, Vant: ["Knockdown", "Aérea"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 3 }, { "Esportes": 3 }, "Jump", "Suplex"], PP: [{ "Ninjitsu Espanhol": 1 }, { "Kabaddi": 2 }, { "Kalaripayt": 2 }, { "Outros": 3 }], Sis: "Precisa interromper uma Aérea do oponente; KD; Atacante e alvo terminam no hex da interrupção; Aérea" },
	"Air Throw": { Tec: "Apresamento", Vel: 2, Dano: 5, Mov: 0, FdV: 1, Vant: ["Knockdown", "Aérea", "Knockback", "Move Depois"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 2 }, { "Esportes": 1 }, "Jump", "Throw"], PP: [{ "Jiu Jitsu": 1 }, { "Vale-Tudo": 1 }, { "Soul Power": 1 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Wu Shu": 2 }, { "Ninjitsu Espanhol": 2 }, { "Aikidô": 2 }, { "Jeet Kune Dô": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Wrestling": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Maculelê": 2 }, { "Medieval Europeu": 2 }, { "Ninjitsu": 2 }, { "Outros": 3 }], Sis: "Precisa interromper uma Aérea do oponente; KD; o alvo pode ser arremessado a 3 hex do atacante; atacante termina seu movimento após o ataque; Aérea" },
	"Air Baton Throw": { Tec: "Apresamento", Vel: 2, Dano: 4, Mov: -1, FdV: 1, Vant: ["Knockdown", "Aérea", "Knockback"], Desv: ["Condição Rara"], PR: [{ "Bastão": 3 }, { "Apresamento": 2 }, { "Esportes": 1 }, "Jump", "Baton Throw"], PP: [{ "Bojutsu": 1 }, { "Maculelê": 2 }], Sis: "Precisa interromper uma Aérea do oponente; KD; o alvo pode ser arremessado a 3 hex do atacante; dano soma o mod. de dano do bastão; não pode se mover após o dano; Aérea" },
	"Arm Wrist Lock": { Tec: "Apresamento", Vel: 0, Dano: 0, Mov: "Dois", Vant: ["Knockdown", "Sustentado"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 3 }, { "Soco e/ou Chute": 1 }], PP: [{ "Aikidô": 1 }, { "Jiu Jitsu": 1 }, { "Forças Especiais": 2 }, { "Kabaddi": 2 }, { "Lua": 2 }, { "Baraqah": 2 }, { "Tai Chi Chuan": 2 }, { "Outros": 3 }], Sis: "Sustentado. KD. Somente pode ser usado no turno após bloquear soco ou chute e interrompendo o oponente." },
	"Back Breaker": { Tec: "Apresamento", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Jiu Jitsu": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Vale-Tudo": 2 }, { "Kalaripayt": 2 }], Sis: "KD" },
	"Argentine Back Breaker": { Tec: "Apresamento", Vel: 0, Dano: "2/0", Mov: "Dois", FdV: 1, Vant: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 4 }, { "Esportes": 2 }, "Throw"], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Wrestling": 3 }, { "Forças Especiais": 3 }, { "Jiu Jitsu": 4 }, { "Lua": 4 }, { "Outros": 5 }], Sis: "Dois hits; Joga o oponente para cima, apara-o no ombro e depois o arremessa no chão a no máximo 3 hex; KD" },
	"Dark Spark": { Tec: "Apresamento", Vel: -2, Dano: "0/3", Mov: "Nenhum", Chi: 1, Desv: ["Ataque Condicional"], Sis: "Dois hits; Prende o alvo com o garrote e o eletrifica: dois testes de dano em sequência, o 1º com Força + Apresamento e o 2º com Inteligência + Cibernético +3; se o 1º não causar dano, o 2º não é rolado; aplica os modificadores de VEL e DAN do Garrote (no 1º dano)" },
	"Back Roll Throw": { Tec: "Apresamento", Vel: -1, Dano: 4, Mov: "Um", Vant: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 2 }, { "Chute": 1 }, { "Esportes": 1 }, "Throw"], PP: [{ "Capoeira": 1 }, { "Karatê Shotokan": 1 }, { "Kickboxe": 1 }, { "Wu Shu": 1 }, { "Ninjitsu Espanhol": 1 }, { "Aikidô": 1 }, { "Baraqah": 1 }, { "Jiu Jitsu": 1 }, { "Tai Chi Chuan": 1 }, { "Vale-Tudo": 1 }, { "Louva-a-Deus": 1 }, { "Kenjutsu": 1 }, { "Ninjitsu": 1 }, { "Outros": 2 }], Sis: "O alvo é arremessado a FOR + CHUT hex; KD" },
	"Baton Throw": { Tec: "Apresamento", Vel: -3, Dano: 2, Mov: "Um", Vant: ["Knockdown", "Knockback"], PR: [{ "Bastão": 2 }, { "Apresamento": 1 }], PP: [{ "Bojutsu": 1 }, { "Maculelê": 2 }], Sis: "O alvo é arremessado a (FOR) hex; KD" },
	"Bear Hug": { Tec: "Apresamento", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 2 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Sumô": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Híbrido Animal": 2 }, { "Medieval Europeu": 2 }, { "Outros": 3 }], Sis: "Sustentado" },
	"Brain Cracker": { Tec: "Soco/Bastão", Vel: 0, Dano: 2, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 2 }, { Ou: [{ "Soco": 1 }, { "Bastão": 1 }] }], PP: [{ "Thai Kickboxe": 1 }, { "Boxe": 1 }, { "Kabaddi": 1 }, { "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Kickboxe": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Kalaripayt": 1 }, { "Vale-Tudo": 1 }, { "Maculelê": 1 }, { "Medieval Europeu": 1 }, { "Kenjutsu": 1 }, { "Bukijutsu": 2 }, { "Outros": 2 }], Sis: "Sustentado" },
	"Bushin Musou Renge": { Tec: "Apresamento", Vel: -2, Dano: "4/4/4", Mov: "Um", Chi: 1, FdV: 1, Vant: ["Ignora Vigor"], PR: [{ "Apresamento": 5 }, { "Foco": 4 }, "Ansatsuken", { "Herança de Clã": 5 }], PP: [{ "Ninjitsu": 5 }], Sis: "Três hits baseado em Soco, Chute ou Apresamento; oponente absorve com Honra" },
	"Choke Throw": { Tec: "Apresamento", Vel: -1, Dano: 2, Mov: 0, Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Jump"], PP: [{ "Ninjitsu Espanhol": 1 }, { "Lua": 2 }, { "Pankration": 2 }, { "Vale-Tudo": 2 }, { "Kalaripayt": 2 }, { "Outros": 3 }], Sis: "Pode interromper oponente em pé ou em Aérea; atacante e alvo terminam no mesmo hex; KD" },
	"Block And Grab": { Tec: "Apresamento", Vel: 3, Dano: 2, Mov: "Um", FdV: 1, Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Bloqueio": 2 }, "Throw"], PP: [{ "Aikidô": 2 }, { "Wrestling": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Karatê Shotokan": 2 }, { "Karatê Rindoukan": 2 }, { "Tai Chi Chuan": 2 }, { "Lua": 2 }, { "Ninjitsu Espanhol": 2 }, { "Sumô": 2 }, { "Outros": 3 }], Sis: "Bloqueio normal (adiciona Bloqueio na ABS e evita KD); após sofrer o dano, se não ficar Dizzy, agarra o membro do oponente e pode seguir com Throw usando estes modificadores (só então gasta FdV e aplica o dano); só contra Soco e Chute; Esportes e Foco são bloqueados mas não contra-atacados; Apresamento não é bloqueado; não funciona contra manobras agachadas" },
	"Clinch": { Tec: "Apresamento", Vel: 2, Dano: 0, Mov: "Um", Vant: ["Anula Ataque"], Desv: ["Sem Dano Real"], PR: [{ "Apresamento": 1 }], PP: [{ "Sumô": 1 }, { "Aikidô": 1 }, { "Outros": 1 }], Sis: "Não causa dano real, apenas anula manobra do oponente se agarrar. +1 Vel em apresamentos no próximo turno." },
	"Daikyou Burning": { Tec: "Soco", Vel: 0, Dano: -1, Mov: "Um/-2", FdV: 2, Vant: ["Knockdown", "Impacto Dinâmico"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 4 }, { "Esportes": 4 }, "Pile Driver"], PP: [{ "Ninjitsu": 4 }, { "Outros": 5 }], Sis: "Só contra vítima em Knockdown ou Atordoada; entra no hex da vítima e a arrasta com o 2º modificador de Movimento; rola o dano a cada hex arrastado; dano calculado com Soco (punhos ou arma); KD no final" },
	"Disengage": { Tec: "Apresamento", Vel: 1, Mov: -2, PCPassiva: true, PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Ninjitsu": 1 }, { "Jiu Jitsu": 1 }, { "Kenjutsu": 1 }, { "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Ninjitsu Espanhol": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Kyujutsu": 2 }, { "Tai Chi Chuan": 3 }, { "Outros": 4 }], Sis: "Jogado quando estiver preso em Sustentado; o lutador pode fazer um 2º teste para sair do apresamento (Destreza vs. Força do atacante)" },
	"Dislocate Limb": { Tec: "Apresamento", Vel: -1, Dano: 1, Mov: 1, Vant: ["Enfraquece Temp"], PR: [{ "Apresamento": 3 }, { "Chute": 2 }, { "Esportes": 1 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu": 2 }, { "Baraqah": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Luta-Livre Nativo Americana": 3 }, { "Sanbo": 3 }, { "Kabaddi": 3 }, { "Forças Especiais": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Wrestling": 3 }, { "Vale-Tudo": 3 }, { "Kalaripayt": 3 }, { "Garça Azul": 3 }, { "Chin Na": 2 }], Sis: "O alvo tem -3 VEL para todas as Manobras; Socos do alvo tem também -2 no DAN. Alvo pode recolocar o braço no lugar, perdendo um turno." },
	"Displacement": { Tec: "Soco/Bastão/Espada/Machado/Faca/Mangual/Chicote", UmaMao: true, Vel: 2, Dano: -1, Mov: 1, FdV: 1, Vant: ["Anula Ataque"], Desv: ["Ataque Condicional"], PR: [{ "Esportes": 2 }, { "Bloqueio": 2 }, { Ou: [{ "Soco": 1 }, { "Arma Branca de Uma Mão": 1 }] }], PP: [{ "Savate": 2 }, { "Medieval Europeu": 2 }, { "Kenjutsu": 2 }, { "Ninjitsu Espanhol": 3 }, { "Wu Shu": 4 }, { "Punho Bêbado": 2 }, { "Bojutsu": 2 }], Sis: "Precisa interromper um ataque; o lutador move-se para um dos lados esquivando do ataque e deve mover-se para o alvo à alcance de seu contra-soco" },
	"Elemental Rage": { Tec: "Apresamento", Vel: 0, Dano: 3, Mov: "Um", Chi: 1, Vant: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Foco": 3 }, { Ou: [{ "Elemental (Qualquer)": 2 }, "Shock Treatment"] }], PP: [{ "Outros": 3 }], Sis: "Dano igual a Inteligência + Apresamento +3; se causar dano, KD; ignora Grappling Defense" },
	"Eye Rake": { Tec: "Apresamento", Vel: -2, Dano: -3, Mov: 0, Vant: ["Atordoa"], Desv: ["Perde Honra"], PR: [{ "Apresamento": 1 }, { "Soco": 1 }], PP: [{ "Ninjitsu": 1 }, { "Lua": 1 }, { "Híbrido Animal": 1 }, { "Chin Na": 1 }, { "Outros": 2 }], Sis: "Se funcionar, alvo deve rolar Percepção + Luta às Cegas, se falhar estará Dizzy no próximo turno; -1 Honra; em torneios -1 Glória também" },
	"Face Slam": { Tec: "Apresamento", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Força": 4 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sumô": 2 }, { "Medieval Europeu": 2 }, { "Sanbo": 3 }, { "Kalaripayt": 3 }, { "Jiu Jitsu": 3 }, { "Outros": 5 }], Sis: "KD" },
	"Flying Tackle": { Tec: "Apresamento", Vel: -1, Dano: 0, Mov: 2, Vant: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Outros": 2 }], Sis: "Atacante e alvo sofrem KD se nenhum dano for causado; ambos voam por 2 hex a partir do hex do oponente; +2 VEL na próxima manobra se ela for um Apresamento" },
	"Grappling Defense": { Tec: "Apresamento", Vel: 4, Mov: -1, PCPassiva: 2, Vant: ["Absorção"], PR: [{ "Apresamento": 4 }], PP: [{ "Jiu Jitsu": 2 }, { "Vale-Tudo": 2 }, { "Luta-Livre Nativo Americana": 3 }, { "Sanbo": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Pankration": 3 }, { "Tai Chi Chuan": 3 }, { "Wrestling": 3 }, { "Ler Drit": 4 }, { "Kung Fu": 4, Exceto: ["Macaco"] }, { "Jeet Kune Dô": 4 }, { "Silat": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sis: "Adiciona a técnica APRE ao VIG para absorver Apresamentos" },
	"Hair Throw": { Tec: "Apresamento", Vel: -2, Dano: 5, Mov: "Dois", Vant: ["Knockdown", "Knockback", "Move Depois"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Throw"], PP: [{ "Kung Fu": 2, Exceto: ["Dragão", "Garça Branca"] }, { "Forças Especiais": 2 }, { "Jiu Jitsu": 2 }, { "Silat": 2 }, { "Vale-Tudo": 2 }, { "Soul Power": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Ninjitsu": 2 }, { "Kalaripayt": 2 }, { "Outros": 3 }], Sis: "Deve entrar no hex do alvo e atravessá-lo; o alvo é jogado (FOR do atacante) hex na linha do movimento; KD" },
	"Head Bite": { Tec: "Apresamento", Vel: 1, Dano: 3, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 2 }], PP: [{ "Boxe": 1 }, { "Híbrido Animal": 1 }, { "Capoeira": 2 }, { "Sanbo": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Outros": 3 }], Sis: "Sustentado" },
	"Head Butt Grab Attack": { Tec: "Soco", Vel: -1, Dano: 4, Mov: "Um", Vant: ["Enfraquece Temp"], PR: [{ "Apresamento": 2 }, "Head Butt"], PP: [{ "Boxe": 2 }, { "Sanbo": 2 }, { "Luta-Livre Nativo Americana": 2 }, { "Sumô": 2 }, { "Forças Especiais": 3 }, { "Outros": 4 }], Sis: "Apresamento; -2 Vel no próx. turno do oponente se causar dano" },
	"Head Butt Hold": { Tec: "Soco", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 2 }, "Head Butt"], PP: [{ "Medieval Europeu": 1 }, { "Boxe": 2 }, { "Kabaddi": 2 }, { "Sumô": 2 }, { "Thai Kickboxe": 2 }, { "Kalaripayt": 2 }, { "Soul Power": 2 }, { "Outros": 3 }], Sis: "Sustentado" },
	"Improved Pin": { Tec: "Apresamento", Vel: 0, Dano: 2, Mov: 1, FdV: 1, Alc: 1, Vant: ["Sustentado"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Pin"], PP: [{ "Aikidô": 2 }, { "Baraqah": 2 }, { "Jiu Jitsu": 2 }, { "Lua": 2 }, { "Wrestling": 2 }, { "Forças Especiais": 3 }, { "Kung Fu": 3, Exceto: ["Serpente"] }, { "Pankration": 3 }, { "Silat": 3 }, { "Tai Chi Chuan": 3 }, { "Wu Shu": 3 }, { "Kalaripayt": 3 }, { "Wudang": 2 }, { "Outros": 4 }], Sis: "Sustentado; atinge mesmo hex ou adjacente; turnos subsequentes DAN +1 e MOV Dois; o atacante ganha +3 FOR para sustentar mas precisa causar 2 dano ao invés de 1" },
	"Iron Claw": { Tec: "Apresamento", Vel: -1, Dano: 4, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 5 }], PP: [{ "Sanbo": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Wrestling": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Ler Drit": 5 }, { "Serpente": 4 }], Sis: "Sustentado" },
	"Jaw Spin": { Tec: "Híbrido Animal", Vel: -1, Dano: 5, Chi: 1, Desv: ["Ataque Condicional"], PR: [{ "Apresamento": 4 }, { "Esportes": 3 }, "Tearing Bite"], PP: [{ "Híbrido Animal": 3 }], Sis: "Precisa sofrer um ataque mais lento antes de executar esta manobra" },
	"Knee Basher": { Tec: "Chute", Vel: -1, Dano: 4, Mov: "Um", Vant: ["Knockdown", "Sustentado", "Knockback"], PR: [{ "Apresamento": 2 }, { "Chute": 1 }], PP: [{ "Thai Kickboxe": 2 }, { "Capoeira": 2 }, { "Forças Especiais": 2 }, { "Sumô": 2 }, { "Kickboxe": 2 }, { "Pankration": 2 }, { "Wrestling": 2 }, { "Tae Kwon Dô": 2 }, { "Vale-Tudo": 2 }, { "Medieval Europeu": 2 }, { "Outros": 3 }], Sis: "Sustentado; uma vez que o alvo é arremessado, ele é considerado KD" },
	"Power Bomb": { Tec: "Apresamento", Vel: 0, Dano: 6, Mov: "Um", FdV: 1, Vant: ["Knockdown"], PR: [{ "Apresamento": 4 }, "Back Breaker"], PP: [{ "Wrestling": 4 }, { "Sanbo": 4 }, { "Forças Especiais": 5 }], Sis: "KD, vítima quica a até 2 hex de distância; o atacante escolhe a direção" },
	"Neck Choke": { Tec: "Apresamento", Vel: -1, Dano: 3, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 3 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Forças Especiais": 1 }, { "Jiu Jitsu": 1 }, { "Wrestling": 1 }, { "Vale-Tudo": 1 }, { "Karatê Rindoukan": 1 }, { "Medieval Europeu": 1 }, { "Sanbo": 2 }, { "Lua": 2 }, { "Pankration": 2 }, { "Outros": 3 }], Sis: "Sustentado" },
	"Pile Driver": { Tec: "Apresamento", Vel: -2, Dano: 4, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 1 }], PP: [{ "Sanbo": 2 }, { "Jiu Jitsu": 2 }, { "Forças Especiais": 3 }, { "Wrestling": 3 }, { "Medieval Europeu": 3 }, { "Outros": 4 }], Sis: "KD" },
	"Pin": { Tec: "Apresamento", Vel: -1, Dano: 2, Mov: 1, FdV: 1, Vant: ["Knockdown", "Sustentado"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 2 }], PP: [{ "Aikidô": 2 }, { "Jiu Jitsu": 2 }, { "Lua": 2 }, { "Wrestling": 2 }, { "Pankration": 2 }, { "Tai Chi Chuan": 2 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Kung Fu": 3, Exceto: ["Garça Azul", "Dragão"] }, { "Karatê Shotokan": 3 }, { "Silat": 3 }, { "Wu Shu": 3 }, { "Kalaripayt": 3 }, { "Karatê Rindoukan": 3 }, { "Forças Especiais": 4 }, { "Wudang": 2 }, { "Outros": 5 }], Sis: "Sustentado; o alvo precisa estar KD ou Dizzy; turnos subsequentes DAN +0 e MOV Zero; o atacante ganha +3 FOR para sustentar mas precisa causar 2 dano ao invés de 1" },
	"Push Body": { Tec: "Apresamento/Bastão/Lança", Vel: 1, Mov: "Um", Vant: ["Knockdown", "Knockback"], PR: [{ Ou: [{ "Apresamento": 2 }, { "Bastão": 2 }, { "Lança": 2 }] }], PP: [{ "Aikidô": 1 }, { "Kabaddi": 1 }, { "Sumô": 1 }, { "Medieval Europeu": 1 }, { "Sojutsu": 1 }, { "Kalaripayt": 1 }, { "Bukijutsu": 2 }, { "Tai Chi Chuan": 1 }, { "Outros": 2 }], Sis: "arremessa FOR + APR hexes e causa KD" },
	"Ripping Bite": { Tec: "Híbrido Animal", Vel: -1, Dano: 1, Mov: "Um", FdV: 1, Vant: ["Enfraquece Perm"], PR: [{ "Apresamento": 3 }, { Manobra: "Bite", Obs: "Manobra Básica de Híbrido Animal" }], PP: [{ "Híbrido Animal": 2 }], Sis: "Alvo tem -1 FOR e DES pelo resto do combate; pode ser usado várias vezes no mesmo alvo" },
	"Sean Tackle": { Tec: "Apresamento", Vel: 1, Dano: 3, Mov: 2, FdV: 2, Vant: ["Knockdown", "Knockback"], Sis: "KD e empurra um hex para trás" },
	"Siberian Bear Crusher": { Tec: "Apresamento", Vel: 0, Dano: 3, Mov: 1, FdV: 1, Vant: ["Knockdown"], PR: [{ "Apresamento": 3 }, { "Esportes": 2 }, "Back Breaker"], PP: [{ "Sanbo": 5 }], Sis: "KD; Aérea enquanto estiver sendo executado (após o movimento)" },
	"Siberian Suplex": { Tec: "Apresamento", Vel: 0, Dano: "2/2", Mov: "Um", FdV: 1, Vant: ["Knockdown"], PR: [{ "Apresamento": 4 }, { "Esportes": 2 }, "Suplex"], PP: [{ "Sanbo": 3 }], Sis: "KD; considere um Suplex feito imediatamente após outro num mesmo alvo numa mesma direção (Dois hits, mas move 1 hex depois)" },
	"Sleeper": { Tec: "Apresamento", Vel: -1, Dano: 2, Mov: "Um", FdV: 1, Vant: ["Sustentado", "Atordoa"], Desv: ["Condição Rara"], PR: [{ "Apresamento": 3 }], PP: [{ "Maculelê": 2 }, { "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Karatê Rindoukan": 3 }, { "Aikidô": 4 }, { "Jiu Jitsu": 4 }, { "Ninjitsu": 4 }, { "Sumô": 4 }, { "Forças Especiais": 4 }, { "Chin Na": 3 }, { "Outros": 5 }], Sis: "Sustentado; se o apresamento for mantido por 3 turnos o alvo é Dizzy" },
	"Soul Throw": { Tec: "Foco", Vel: 0, Dano: 4, Mov: "Dois", Chi: 1, FdV: 1, Vant: ["Knockdown", "Knockback", "Move Depois"], Desv: ["Sem Dano Real"], PR: ["Throw", "Psychic Vise"], PP: [{ "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Tai Chi Chuan": 2 }, { "Soul Power": 2 }, { "Baraqah": 3 }, { "Silat": 3 }, { "Outros": 4 }], Sis: "Como Hair Throw: atravessa o hex do oponente e o arremessa; dano contra a Inteligência do alvo, em Força de Vontade em vez de Saúde; KD se houver ao menos 1 sucesso; Dizzy se o alvo perder mais FdV que sua Inteligência" },
	"Spinning Pile Driver": { Tec: "Apresamento", Vel: -2, Dano: 7, Mov: "Dois", FdV: 2, Vant: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Apresamento": 4 }, { "Esportes": 3 }, "Jump", "Pile Driver"], PP: [{ "Wrestling": 3 }, { "Jiu Jitsu": 3 }, { "Sanbo": 4 }, { "Luta-Livre Nativo Americana": 5 }], Sis: "KD; o alvo cai a 3 hex após o impacto; Aérea enquanto estiver sendo executado (após o movimento); esquiva de projétil enquanto estiver sendo executado" },
	"Stomach Pump": { Tec: "Apresamento/Soco/Bastão/Espada/Machado/Faca/Mangual/Chicote", UmaMao: true, Vel: 0, Dano: 4, Mov: "Um", Vant: ["Sustentado"], PR: [{ "Apresamento": 4 }, { Ou: [{ "Soco": 2 }, { "Arma Branca de Uma Mão": 2 }] }], PP: [{ "Sanbo": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Jiu Jitsu": 3 }, { "Pankration": 3 }, { "Wrestling": 3 }, { "Vale-Tudo": 3 }, { "Medieval Europeu": 3 }], Sis: "Sustentado" },
	"Storm Hammer": { Tec: "Apresamento", Vel: -2, Dano: 7, Mov: "Um", Vant: ["Knockdown", "Esquiva de Projétil"], PR: [{ "Apresamento": 5 }, { "Esportes": 3 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 5 }, { "Wrestling": 5 }], Sis: "KD; atacante e alvo terminam a 3 hex do hex do ataque; Aérea enquanto estiver sendo executado (após o movimento inicial); esquiva de projétil enquanto estiver sendo executado" },
	"Suplex": { Tec: "Apresamento", Vel: 0, Dano: 2, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 1 }], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Forças Especiais": 1 }, { "Ninjitsu Espanhol": 1 }, { "Jiu Jitsu": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Vale-Tudo": 1 }, { "Kalaripayt": 1 }, { "Maculelê": 1 }, { "Outros": 2 }], Sis: "KD; o alvo cai no hex adjacente" },
	"Tearing Bite": { Tec: "Híbrido Animal", Vel: 1, Dano: 4, Mov: "Um", Chi: 1, Vant: ["Knockback"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }, { Manobra: "Bite", Obs: "Manobra Básica de Híbrido Animal" }], PP: [{ "Híbrido Animal": 2 }], Sis: "O dano é causado quando o alvo é arremessado a (FOR -1) hex na direção em que veio o ataque" },
	"Thigh Press": { Tec: "Apresamento", Vel: -1, Dano: 4, Mov: "Um", Vant: ["Knockdown"], PR: [{ "Apresamento": 2 }, { "Esportes": 2 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Sanbo": 2 }, { "Forças Especiais": 2 }, { "Wrestling": 2 }, { "Vale-Tudo": 2 }, { "Sojutsu": 2 }, { "Outros": 3 }], Sis: "KD; o alvo termina no hex inicial da atacante; se ambos começaram no mesmo hex o atacante escolhe o hex adjacente em que o alvo cai" },
	"Throw": { Tec: "Apresamento", Vel: -2, Dano: 2, Mov: "Um", Vant: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 1 }], PP: [{ "Jiu Jitsu": 0 }, { "Vale-Tudo": 0 }, { "Outros": 1 }], Sis: "O alvo é arremessado a (FOR) hex; KD" },
	"Tornado Throw": { Tec: "Apresamento", Vel: 0, Dano: 6, Mov: "Um", FdV: 1, Vant: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 5 }, { "Esportes": 3 }, "Throw"], PP: [{ "Aikidô": 4 }, { "Jiu Jitsu": 4 }, { "Vale-Tudo": 4 }, { "Forças Especiais": 5 }], Sis: "KD, arremessa em qualquer hex adjacente" },
	"Rising Storm Crow": { Tec: "Apresamento", Vel: -3, Dano: "Especial", Mov: 2, FdV: 1, Vant: ["Knockdown", "Knockback"], PR: [{ "Apresamento": 3 }, { "Esportes": 3 }, "Throw"], PP: [{ "Majestic Crow Kung Fu": 4 }, { "Kung Fu": 5 }], Sis: "Precisa se mover por pelo menos 2 hex para entrar no hex do alvo; 2 hits, o 1º de FOR -3 e o 2º de 2x FOR; o dano combina para atordoar; o alvo sofre KD e é arremessado na direção do movimento a (FOR do atacante) hex, mesmo se não sofrer dano" },

	//Esportes
	"Air Smash": { Tec: "Esportes", Vel: -1, Dano: 4, Mov: -1, Alc: 0, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 1 }, "Jump"], PP: [{ "Sumô": 1 }, { "Luta-Livre Nativo Americana": 1 }, { "Sanbo": 1 }, { "Pankration": 1 }, { "Wrestling": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Medieval Europeu": 1 }, { "Outros": 2 }], Sis: "Aérea; esquiva de projétil; Linha Reta; o atacante termina o movimento no hex do alvo" },
	"Beast Roll": { Tec: "Esportes", Vel: 0, Dano: 3, Mov: -2, FdV: 1, Alc: 0, Vant: ["Aérea", "Esquiva de Projétil", "Move Depois"], Desv: ["Mesmo Hex"], PR: [{ "Esportes": 5 }, "Rolling Attack", "Vertical Rolling Attack"], PP: [{ "Capoeira": 3 }], Sis: "Aérea; esquiva de projétil;Linha Reta; 1º ataque move-se para trás, então reverte a direção para o 2º ataque; o atacante termina 2 hex na frente do 2º alvo; precisa entrar no hex de ambos os alvos; mov +2 para segundo ataque" },
	"Cannon Drill": { Tec: "Esportes", Vel: 2, Dano: 2, Mov: 2, FdV: 1, PR: [{ "Esportes": 5 }], PP: [{ "Forças Especiais": 4 }, { "Kabaddi": 5 }, { "Wu Shu": 5 }, { "Kalaripayt": 5 }, { "Majestic Crow Kung Fu": 5 }], Sis: "linha reta" },
	"Charge": { Tec: "Esportes", Vel: -2, Dano: 3, Mov: 1, Sis: "Linha reta; o touro corre de cabeça baixa e termina o movimento no hex do alvo. Exclusiva do touro Diablo." },
	"Diving Hawk": { Tec: "Esportes", Vel: 0, Dano: 5, Mov: 2, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, { "Foco": 1 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 4 }, { "Ninjitsu Espanhol": 4 }, { "Maculelê": 4 }], Sis: "Aérea; esquiva de projétil" },
	"Drunken Monkey Roll": { Tec: "Esportes", Vel: 3, Mov: 2, Vant: ["Esquiva de Projétil", "Agachamento"], PR: [{ "Esportes": 2 }], PP: [{ "Kung Fu": 1 }, { "Jeet Kune Dô": 1 }, { "Kyujutsu": 1 }, { "Kalaripayt": 1 }, { "Capoeira": 2 }, { "Wu Shu": 2 }, { "Aikidô": 2 }, { "Silat": 2 }, { "Baraqah": 2 }, { "Vale-Tudo": 2 }, { "Majestic Crow Kung Fu": 2 }, { "Híbrido Animal": 2 }, { "Maculelê": 2 }, { "Ninjitsu": 2 }, { "Outros": 3 }], Sis: "Agachamento; esquiva de projétil" },
	"Flying Body Spear": { Tec: "Esportes", Vel: 0, Dano: 3, Mov: 1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Kabaddi": 2 }, { "Kalaripayt": 2 }, { "Ler Drit": 3 }, { "Thai Kickboxe": 3 }, { "Outros": 4 }], Sis: "Aérea; esquiva de projétil; Linha Reta" },
	"Flying Head Butt": { Tec: "Esportes", Vel: 0, Dano: 4, Mov: 3, FdV: 1, Vant: ["Aérea"], PR: [{ "Esportes": 3 }, "Head Butt", "Jump"], PP: [{ "Sumô": 2 }, { "Wrestling": 2 }, { "Outros": 3 }], Sis: "Aérea; Linha Reta" },
	"Flying Heel Stomp": { Tec: "Esportes", Vel: 0, Dano: 1, Mov: 2, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Move Depois"], PR: [{ "Esportes": 3 }, { Ou: [{ "Chute": 2 }, { "Faca": 2 }, { "Espada": 2 }] }, "Jump"], PP: [{ "Ninjitsu Espanhol": 3 }, { "Ler Drit": 3 }, { "Wu Shu": 3 }, { "Pankration": 3 }, { "Tae Kwon Dô": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Kyujutsu": 3 }, { "Ninjitsu": 3 }, { "Bukijutsu": 3 }, { "Outros": 4 }], Sis: "Aérea; esquiva de projétil; Linha Reta; o atacante pode fazer o ataque a qualquer momento e continuar o movimento" },
	"Multiple Stomp": { Tec: "Esportes", Vel: -1, Dano: "0/0/0", Mov: -1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Acerta Agachamento"], PR: [{ "Esportes": 4 }, "Flying Heel Stomp"], PP: [{ "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Forças Especiais": 3 }, { "Outros": 4 }], Sis: "Três hits; Aérea; Linha Reta; dano rolado três vezes; esquiva de projétil como Jump; oponente em manobra de agachamento ainda é atingido pelo último chute" },
	"Jump": { Tec: "Esportes", Vel: 3, Mov: 0, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 1 }], PP: [{ "Outros": 1 }], Sis: "Aérea; Esquiva de projétil (Des + Esp vs. Foco); combina com chutes e socos básicos (use a VEL, DAN e MOV da manobra)" },
	"Double Jump": { Tec: "Esportes", Vel: 3, Mov: "+Foco", Chi: 1, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, { "Foco": 3 }, "Jump"], PP: [{ "Wu Shu": 1 }, { "Kung Fu": 1 }, { "Ninjitsu": 1 }, { "Baraqah": 1 }, { "Sojutsu": 1 }, { "Outros": 2 }], Sis: "Similar ao Jump: aérea, combina com básicas e esquiva de projétil (dificuldade 7 para o projétil acertar no teste de Foco); nunca é interrupção (abort); esquiva de Flying Fireball com dificuldade normal (6); Movimento = Esportes + Foco; salta 1 metro por ponto de Esportes + Foco" },
	"Ducking Blow": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, Vant: ["Esquiva de Projétil"], PR: [{ "Esportes": 3 }], PP: [{ "Boxe": 1 }, { "Savate": 1 }, { "Outros": 2 }], Sis: "Jogada com soco básico ou Power Uppercut, mantendo os modificadores dela, com -1 MOV e movimento em linha reta; esquiva de projétil como Jump, mas não é Aérea nem Agachamento" },
	"Jumping Shoulder Butt": { Tec: "Esportes", Vel: 0, Dano: 3, Mov: -1, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 2 }, "Jump"], PP: [{ "Boxe": 1 }, { "Sumô": 1 }, { "Thai Kickboxe": 1 }, { "Garça Branca": 1 }, { "Medieval Europeu": 1 }, { "Sojutsu": 1 }, { "Outros": 2 }], Sis: "Aérea; esquiva de projétil" },
	"Kippup": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 1, Vant: ["Knockdown"], PR: [{ "Esportes": 2 }], PP: [{ "Outros": 1 }], Sis: "Passiva; o lutador sofre apenas -1 VEL após sofrer KD" },
	"Rolling Attack": { Tec: "Esportes", Vel: 0, Dano: 3, Mov: 4, FdV: 1, Alc: 0, Vant: ["Aérea", "Move Depois"], Desv: ["Mesmo Hex"], PR: [{ "Esportes": 3 }], PP: [{ "Capoeira": 3 }, { "Wu Shu": 3 }, { "Maculelê": 3 }, { "Ninjitsu": 3 }, { "Majestic Crow Kung Fu": 4 }, { "Outros": 5 }], Sis: "Aérea; Linha Reta; o atacante termina o movimento 2 hex na frente do alvo; precisa entrar no hex do alvo" },
	"Thunderstrike": { Tec: "Esportes", Vel: 0, Dano: 5, Mov: -1, Alc: 0, Vant: ["Move Depois"], Desv: ["Mesmo Hex"], PR: [{ "Esportes": 2 }, "Jump"], PP: [{ "Luta-Livre Nativo Americana": 1 }, { "Pankration": 1 }, { "Garça Branca": 1 }, { "Kyujutsu": 1 }, { "Maculelê": 2 }, { "Sojutsu": 2 }, { "Medieval Europeu": 2 }], Sis: "Precisa entrar no hex do alvo; Complete o movimento após o dano" },
	"Vertical Rolling Attack": { Tec: "Esportes", Vel: 0, Dano: 3, Mov: 0, FdV: 1, Alc: 0, Vant: ["Anti-Aérea", "Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Capoeira": 2 }, { "Wu Shu": 2 }, { "Ninjitsu": 2 }, { "Maculelê": 3 }, { "Outros": 4 }], Sis: "Aérea; esquiva de projétil; KD vs. Aérea" },
	"Wall Spring": { Tec: "Esportes", Vel: 2, Mov: 0, Vant: ["Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Wu Shu": 1 }, { "Ninjitsu Espanhol": 1 }, { "Jeet Kune Dô": 1 }, { "Tae Kwon Dô": 1 }, { "Majestic Crow Kung Fu": 1 }, { "Karatê Rindoukan": 1 }, { "Bojutsu": 1 }, { "Serpente": 1 }, { "Kyujutsu": 1 }, { "Kenjutsu": 1 }, { "Ninjitsu": 1 }, { "Kalaripayt": 1 }, { "Outros": 2 }], Sis: "Aérea; esquiva de projétil; o lutador pode pular em um obstáculo com +0 MOV, quando quica na direção oposta com +2; pode ser combinado com chutes e socos básicos (use o modificador de MOV do Wall Spring)" },
	"Backflip": { Tec: "Esportes", Vel: 3, Mov: 2, FdV: 1, Vant: ["Invulnerável"], PR: [{ "Esportes": 3 }], PP: [{ "Capoeira": 2 }, { "Ninjitsu Espanhol": 2 }, { "Wu Shu": 2 }, { "Jeet Kune Dô": 2 }, { "Kyujutsu": 2 }, { "Soul Power": 3 }, { "Macaco": 2 }, { "Outros": 4 }], Sis: "Linha Reta; o lutador não pode ser atingido enquanto usa esta manobra, somente antes ou depois" },
	"Flying Punch": { Tec: "Esportes", Vel: -2, Dano: 2, Mov: 5, FdV: 1, Vant: ["Aérea", "Ignora Vigor"], Desv: ["Perde Honra", "Mesmo Hex"], PR: [{ "Esportes": 4 }, { "Soco": 2 }, { "Foco": 3 }, "Jump"], PP: [{ "Ler Drit": 3 }], Sis: "Aérea; o atacante precisa mover 2 hex para trás do alvo e voltar para atingi-lo, reduz a metade (arredondado para baixo) o Vigor efetivo do alvo; -1 Honra por uso; não há perda de Honra ou Vigor se o ataque for frontal" },
	"Light Feet": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, PR: [{ "Esportes": 4 }, "Jump"], PP: [{ "Lucha Libre": 3 }, { "Ninjitsu Espanhol": 3 }, { "Jeet Kune Dô": 3 }, { "Lua": 3 }, { "Tae Kwon Dô": 4 }, { "Kenjutsu": 4 }, { "Jiu Jitsu": 4 }, { "Vale-Tudo": 4 }, { "Maculelê": 4 }, { "Outros": 5 }], Sis: "+1 MOV passivo para todas manobras; pode gastar 1 FdV opcional para virar +3 MOV neste turno" },
	"Tumbling Attack": { Tec: "Esportes/Garra/Faca/Espada/Machado", Vel: -1, Dano: -1, Mov: 0, FdV: 1, Alc: 0, Vant: ["Agachamento", "Impacto Dinâmico", "Knockback", "Move Depois"], Desv: ["Mesmo Hex"], PR: [{ "Esportes": 3 }, "Backflip"], PP: [{ "Capoeira": 3 }, { "Ninjitsu Espanhol": 3 }, { "Maculelê": 3 }, { "Bukijutsu": 5 }, { "Outros": 5 }], Sis: "Agachamento; Linha Reta; precisa entrar no hex do alvo; após o dano o alvo recua 1 hex; role o dano para cada hex que entrar e continue se movendo" },
	"Dragons Tail": { Tec: "Híbrido Animal", Vel: -1, Dano: 5, Mov: -2, Vant: ["Anti-Aérea", "Knockback"], PR: [{ "Esportes": 4 }, "Upper Tail Strike"], PP: [{ "Híbrido Animal": 3 }], Sis: "KD vs. Aérea; oponentes em pé recuam 1 hex" },
	"Esquives": { Tec: "Esportes", Vel: 2, Mov: "Dois", PR: [{ "Esportes": 2 }, { "Bloqueio": 1 }], PP: [{ "Kenjutsu": 1 }, { "Savate": 2 }, { "Boxe": 2 }, { "Aikidô": 2 }, { "Ninjitsu Espanhol": 2 }, { "Maculelê": 2 }, { "Macaco": 2 }, { "Punho Bêbado": 2 }, { "Outros": 3 }], Sis: "Manobra de Interrupção, evita o ataque se for mais rápido" },
	"Pounce": { Tec: "Híbrido Animal", Vel: -1, Dano: 2, Mov: 4, FdV: 1, Vant: ["Knockdown", "Aérea", "Esquiva de Projétil"], PR: [{ "Esportes": 3 }, "Jump"], PP: [{ "Híbrido Animal": 2 }], Sis: "Aérea; esquiva de projétil; KD; ambos os lutadores terminam no mesmo hex" },
	"Tail Sweep": { Tec: "Esportes", Vel: -1, Dano: 1, Vant: ["Knockdown", "Agachamento", "Área"], PR: [{ "Esportes": 1 }, "Upper Tail Strike"], PP: [{ "Híbrido Animal": 2 }], Sis: "KD; Agachamento; atinge todos os hex adjacentes" },
	"Typhoon Tail": { Tec: "Esportes", Vel: -2, Dano: 5, Mov: 1, Chi: 1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Área", "Knockback"], PR: [{ "Esportes": 3 }, "Tail Sweep", "Jump"], PP: [{ "Híbrido Animal": 3 }], Sis: "Aérea; não pode ser atingido por projétil enquanto executa esta manobra; o oponente no hex alvo sofre +5 DAN e é jogado 1 hex para trás; todos os lutadores nos hex adjacentes sofrem +2 DAN e são jogados 1 hex para trás" },
	"Upper Tail Strike": { Tec: "Esportes", Vel: 1, Dano: 2, Mov: 1, Vant: ["Anti-Aérea"], PR: [{ "Esportes": 3 }], PP: [{ "Híbrido Animal": 3 }], Sis: "KD vs. Aérea" },
	"Breakfall": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, PR: [{ "Esportes": 1 }], PP: [{ "Jiu Jitsu": 0 }, { "Aikidô": 1 }, { "Capoeira": 1 }, { "Wrestling": 1 }, { "Pankration": 1 }, { "Tai Chi Chuan": 1 }, { "Maculelê": 1 }, { "Tae Kwon Dô": 1 }, { "Baraqah": 1 }, { "Outros": 2 }], Sis: "Rola DES + ESP quando sofrer Throw e outras projeções para reduzir dano" },
	"Ground Fighting": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, Vant: ["Knockdown"], PR: [{ "Esportes": 4 }], PP: [{ "Pankration": 2 }, { "Jiu Jitsu": 2 }, { "Sanbo": 3 }, { "Wrestling": 3 }, { "Luta-Livre Nativo Americana": 3 }, { "Forças Especiais": 4 }, { "Wudang": 2 }], Sis: "Após sofrer KD o lutador continua a lutar no chão; não pode usar Manobras Aéreas ou manobras que precisem estar de pé (Narrador decide); sem esta manobra os ataques feitos no chão terão -3 na VEL e DAN; ataques contra quem estiver usando esta manobra terão -2 na VEL e DAN, exceto Manobras de Agachamento e ataques rasteiros" },
	"Web Spin": { Tec: "Esportes", Vel: 1, Dano: 0, Mov: 3, Chi: 1, FdV: 1, Vant: ["Atordoa"], Desv: ["Sem Dano Real"], PR: [{ "Esportes": 5 }, { "Foco": 2 }], PP: [{ "Wu Shu": 4 }, { "Outros": 5 }], Sis: "Absorve com Raciocínio. Causa Dizzy, sem dano real." },
	"Hyper Tackle": { Tec: "Esportes", Vel: -1, Dano: 4, Mov: 1, FdV: 1, Alc: 0, Vant: ["Knockdown"], Desv: ["Mesmo Hex"], PR: [{ "Esportes": 3 }], PP: [{ "Luta-Livre Nativo Americana": 2 }, { "Wrestling": 3 }, { "Sanbo": 3 }, { "Sumô": 3 }, { "Pankration": 3 }, { "Kalaripayt": 3 }, { "Outros": 4 }], Sis: "Linha reta. Tem de entrar no hex. Acerta todos até o fim do movimento. -1 Mov por cada impacto. KD. Crítico cancela." },
	"Spin": { Tec: "Esportes", Vel: 1, Dano: "-1/-1/-1", Mov: "Nenhum", Chi: 1, FdV: 1, Vant: ["Knockdown"], PR: [{ "Esportes": 3 }, { "Foco": 3 }, { "Elemental (Ar)": 3 }], PP: [{ "Elemental (Ar)": 4 }], Sis: "Causa KD; até Três hits;" },
	"Elemental Explosion": { Tec: "Esportes", Vel: 0, Dano: "-1/-1", Mov: -2, Chi: 1, Vant: ["Knockdown"], PR: [{ "Esportes": 2 }, { Ou: [{ "Foco": 2 }, { "Paranormal": 2 }] }], PP: [{ "Ninjitsu": 2 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sis: "Dois hits; Acerta duas vezes: o 1º com o corpo (Força + Esportes - 1) e o 2º com a energia (Inteligência + Foco - 1); KD se o 2º acerto causar dano; pode ser usada sem gastar Chi, mas causa apenas o 1º acerto" },
	"Shishiruirui": { Tec: "Esportes", Vel: -1, Dano: -1, Mov: -1, FdV: 1, Vant: ["Knockdown", "Aérea", "Knockback"], Desv: ["Condição Rara"], PR: [{ "Esportes": 5 }, "Air Smash"], PP: [{ "Kung Fu": 5 }], Sis: "Aérea e tem de interromper aérea; Bate e empurra em linha reta; Causa KD no final" },
	"Empty Step": { Tec: "Esportes", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 1, PR: [{ "Esportes": 4 }], PP: [{ "Ninjitsu": 1 }, { "Tai Chi Chuan": 2 }, { "Lua": 2 }, { "Baraqah": 2 }, { "Aikidô": 2 }, { "Capoeira": 2 }, { "Outros": 3 }], Sis: "Passiva. Lutador pode atravessar hexes ocupados ou parcialmente bloqueados durante seu movimento." },

	//Foco
	"Acid Breath": { Tec: "Foco", Vel: -2, Dano: 3, DanoPC: "3/0/-3", Mov: -1, Chi: 1, Alc: "Vigor", Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Planta)": 3 }] }], PP: [{ "Elemental (Planta)": 3 }, { "Outros": 4 }], Sis: "linha de visão; causa +3 DAN imediatamente; no fim do próximo, caso o ácido não seja removido, role agora com +0, e no fim de 2 turnos de espera com -3" },
	"Acid Puke": { Tec: "Foco", Vel: -2, Dano: 4, DanoPC: "4/2/0", Mov: "Nenhum", Chi: 2, Alc: "Um", Desv: ["Pode ser Esquivada"], PR: ["Acid Breath", { Ou: [{ "Foco": 4 }, { "Elemental (Planta)": 4 }] }], PP: [{ "Elemental (Planta)": 3 }, { "Outros": 4 }], Sis: "causa +4 DAN imediatamente; no fim do próximo, caso o ácido não seja removido, role agora com +2, e no fim de 2 turnos de espera com +0" },
	"Chi Kun Healing": { Tec: "Foco", Vel: -1, Mov: -1, Chi: 1, Vant: ["Cura"], PR: [{ "Foco": 4 }], PP: [{ "Tai Chi Chuan": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Palma de Ferro", "Shan Tsung", "Wing Chun"] }, { "Aikidô": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Kalaripayt": 3 }, { "Soul Power": 3 }, { "Kyujutsu": 3 }, { "Kenjutsu": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Karatê Shotokan": 4 }, { "Wu Shu": 4 }, { "Thai Kickboxe": 4 }, { "Jeet Kune Dô": 4 }, { "Jiu Jitsu": 4 }, { "Tae Kwon Dô": 4 }, { "Karatê Rindoukan": 4 }, { "Majestic Crow Kung Fu": 4 }], Sis: "Restaura 1 Saúde/ponto de Chi, até um máximo de (Foco do lutador) por turno; pode ser usado em outros no mesmo hex" },
	"Cobra Charm": { Tec: "Foco", Vel: -1, Mov: -1, Chi: 1, Alc: "Três", Vant: ["Controle"], Desv: ["Ataque Condicional"], PR: [{ "Foco": 2 }], PP: [{ "Kabaddi": 2 }, { "Paranormal": 2 }, { "Ler Drit": 3 }, { "Soul Power": 3 }, { "Híbrido Animal": 3 }, { "Outros": 4 }], Sis: "precisa olhar nos olhos do alvo; atacante precisa vencer uma disputa de Raciocínio + Mistérios para encantar o alvo; o alvo pode quebrar o controle vencendo um teste de Inteligência como em um Sustentado; o encantador só pode usar manobras de movimento sem se afastar mais de 3 hex e pode dar comandos simples para o alvo" },
	"Dream Cancel": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, PR: [{ "Foco": 2 }], PP: [{ "Outros": 1 }], Sis: "Pode ser comprada várias vezes; cada compra encadeia dois combos (C1 para C2) e todas usam uma única carta; após executar o C1 inteiro, baixa a carta junto da primeira do C2 e paga 1 FdV: a primeira manobra do C2 ganha +2 Vel como parte do combo; se ambos forem Dizzy, o dano dos dois combos soma para atordoar; no máximo dois combos; se o C2 for executado até o fim, o usuário fica Dizzy no turno seguinte e ganha 1 Glória temporária" },
	"Extendible Limbs": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 4, PR: [{ "Foco": 4 }], PP: [{ "Kabaddi": 4 }, { "Kalaripayt": 4 }, { "Silat": 5 }, { "Serpente": 4 }], Sis: "Combinado com socos e chutes básicos para adicionar 1 hex de Alcance/Foco; Oponentes podem atingir qualquer parte do membro estendido" },
	"Final Wave": { Tec: "Foco", Vel: -2, Dano: 5, Mov: "Nenhum", Chi: 2, Alc: "Três", Vant: ["Knockdown", "Área"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Magma ou Fogo)": 5 }, { "Paranormal": 5 }] }, { Ou: ["Fireball", "Sonic Boom"] }], PP: [{ "Elemental": 4 }, { "Paranormal": 4 }, { "Soul Power": 4 }, { "Outros": 5 }], Sis: "Área circular de 3 hex de raio, centrada no próprio lutador ou num hex à frente a até 3 hex; atinge aliados e inimigos, menos o próprio lutador; KD se causar dano; -1 de dano por hex de distância do centro (+5 a +3)" },
	"Fireball": { Tec: "Foco", Vel: -2, Dano: 2, Chi: 1, Alc: "Raciocinio+Foco", Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 3 }], PP: [{ "Aikidô": 3 }, { "Karatê Shotokan": 3 }, { "Soul Power": 3 }, { "Kabaddi": 3 }, { "Paranormal": 3 }, { "Elemental (Magma)": 3 }, { "Kyujutsu": 3 }, { "Thai Kickboxe": 4 }, { "Kung Fu": 4, Exceto: ["Chin Na", "Kenpo", "Wing Chun"] }, { "Wu Shu": 4 }, { "Lua": 4 }, { "Silat": 4 }, { "Ler Drit": 4 }, { "Elemental (Trevas)": 4 }, { "Majestic Crow Kung Fu": 4 }, { "Maculelê": 4 }, { "Sojutsu": 4 }, { "Kenjutsu": 4 }, { "Kalaripayt": 4 }, { "Outros": 5 }], Sis: "Linha de visão. Projétil." },
	"Flying Fireball": { Tec: "Foco", Vel: -2, Dano: 2, Mov: 0, Chi: 1, FdV: 1, Alc: "Raciocinio+Foco", Vant: ["Anti-Esquiva", "Aérea", "Esquiva de Projétil"], PR: [{ "Foco": 4 }, "Fireball", "Jump"], PP: [{ "Karatê Shotokan": 2 }, { "Wu Shu": 2 }, { "Tae Kwon Dô": 2 }, { "Kyujutsu": 2 }, { "Kenjutsu": 2 }, { "Kalaripayt": 2 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Palma de Ferro", "Kenpo", "Wing Chun"] }, { "Soul Power": 3 }], Sis: "linha de visão; Não pode ser esquivada com Jump; Aérea (houserule), esquiva de projétil como Jump" },
	"Ground Fireball": { Tec: "Foco", Vel: -2, Dano: 2, Mov: "Nenhum", Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Knockdown", "Ignora Bloqueio", "Anti-Esquiva"], PR: [{ "Foco": 5 }, "Fireball"], PP: [{ "Kabaddi": 4 }, { "Soul Power": 4 }, { "Elemental (Magma ou Vapor)": 4 }, { "Outros": 5 }], Sis: "Como Fireball, mas surge do chão no hex escolhido (exige linha de visão), evitando obstáculos; KD se causar dano; não pode ser bloqueada nem esquivada com Jump: o alvo só escapa se for mais rápido, tiver movimento para sair do hex e vencer Percepção + Mistérios contra o Foco do atacante" },
	"Ghost Form": { Tec: "Foco", Vel: 1, Mov: 0, Chi: 2, Vant: ["Invulnerável"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Vapor)": 5 }] }], PP: [{ "Elemental (Vapor)": 4 }, { "Kabaddi": 5 }, { "Luta-Livre Nativo Americana": 5 }, { "Aikidô": 5 }, { "Baraqah": 5 }, { "Lua": 5 }, { "Tai Chi Chuan": 5 }, { "Soul Power": 5 }], Sis: "2 Chi 1º turno e 1 Chi nos turnos subsequentes; o lutador fica insubstancial" },
	"Ice Blast": { Tec: "Foco", Vel: -2, Dano: 3, Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Atordoa"], Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, [{ "Foco": 2 }, { "Elemental (Gelo)": 2 }]] }], PP: [{ "Elemental (Gelo)": 3 }, { "Outros": 4 }], Sis: "linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR (teste no final de cada turno)" },
	"Improved Ice Blast": { Tec: "Foco", Vel: -1, Dano: 5, Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Atordoa"], Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Gelo)": 5 }] }, "Ice Blast"], PP: [{ "Kabaddi": 4 }, { "Kung Fu": 4, Exceto: ["Wing Chun"] }, { "Elemental (Gelo)": 4 }, { "Outros": 5 }], Sis: "linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 6 sucessos em um teste prolongado de FOR (teste no final de cada turno)" },
	"Aurora Thunder": { Tec: "Foco", Vel: -2, Dano: "2/2", Mov: "Nenhum", Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Atordoa"], Desv: ["Pode ser Esquivada"], PR: ["Ice Blast"], PP: [{ "Elemental (Gelo)": 4 }], Sis: "Dois hits; funciona como o Ice Blast (linha de visão; se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR), mas o dano é rolado duas vezes" },
	"Ice Shower": { Tec: "Foco", Vel: -3, Dano: 3, Mov: "Nenhum", Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Atordoa", "Anti-Esquiva"], PR: [{ "Foco": 5 }, "Ice Blast"], PP: [{ "Elemental (Gelo)": 4 }, { "Outros": 5 }], Sis: "funciona como o Ice Blast (se sofrer dano, a vítima é congelada até ser atingida ou conseguir acumular 4 sucessos em um teste prolongado de FOR), mas a chuva de gelo cai sobre o oponente: não pode ser esquivada com Manobras Aéreas e não precisa de trajeto livre até o alvo" },
	"Aurora Execution": { Tec: "Foco", Vel: -2, Dano: 3, Mov: "Nenhum", Chi: 2, Alc: "Foco", Vant: ["Área", "Atordoa"], PR: [{ "Foco": 4 }, "Aurora Thunder"], PP: [{ "Elemental (Gelo)": 4 }], Sis: "Raio em linha reta de Foco hexágonos que, como o Yoga Flame, ocupa os hexes durante o turno; atinge todos na linha; quem sofrer dano sofre os efeitos do Ice Blast" },
	"Improved Fireball": { Tec: "Foco", Vel: -1, Dano: 4, Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Knockdown"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 5 }, "Fireball"], PP: [{ "Karatê Shotokan": 3 }, { "Kyujutsu": 3 }, { "Maculelê": 4 }, { "Kenjutsu": 4 }, { "Kalaripayt": 4 }, { "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Kenpo", "Wing Chun"] }, { "Wu Shu": 5 }, { "Silat": 5 }, { "Soul Power": 5 }, { "Majestic Crow Kung Fu": 5 }], Sis: "Linha de visão, KD, projétil" },
	"Shinkuu Hadouken": { Tec: "Foco", Vel: -2, Dano: 5, Mov: "Nenhum", Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Knockdown", "Área"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 6 }, "Improved Fireball"], PP: [{ "Karatê Shotokan": 2 }], Sis: "Projétil; linha de visão; atinge todos numa linha reta de Raciocínio + Foco hex; KD em quem sofrer dano sem estar bloqueando; para no primeiro alvo que bloquear ou obstáculo; não pode ser refletida com Energy Reflection, só desviada" },
	"Inferno Strike": { Tec: "Foco", Vel: -2, Dano: 4, Chi: 2, Alc: "Raciocinio+Foco", Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 5 }, { Ou: ["Improved Fireball", { "Elemental (Magma)": 5 }] }], PP: [{ "Karatê Shotokan": 5 }, { "Kabaddi": 5 }, { "Elemental (Magma)": 5 }, { "Dragão": 5 }, { "Kyujutsu": 5 }], Sis: "hex linha de visão; afeta o hex alvo e todos os adjacentes" },
	"Mind Reading": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, Chi: 1, Alc: "Raciocinio+Foco", PR: [{ "Foco": 4 }, "Telepathy"], PP: [{ "Ler Drit": 3 }, { "Kabaddi": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Sojutsu": 3 }, { "Kenjutsu": 3 }, { "Kalaripayt": 3 }, { "Outros": 4 }], Sis: "usuário declara o alvo de Mind Reading e precisa vencer uma disputa de FV Permanente; se conseguir, o usuário pode ver 2 cartas de combate do alvo, uma deve ser jogada no próximo turno; as cartas devem ser mostradas entre os turnos" },
	"Musical Accompaniment": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, PR: [{ "Foco": 2 }], PP: [{ "Capoeira": 1 }, { "Lua": 1 }, { "Kalaripayt": 1 }, { "Maculelê": 1 }, { "Outros": 2 }], Sis: "Se sua música estiver tocando, ganha +1VEL, DAN ou MOV em cada turno" },
	"Regeneration": { Tec: "Foco", Vel: 0, Chi: 1, Vant: ["Cura"], PR: [{ "Foco": 3 }], PP: [{ "Kabaddi": 1 }, { "Baraqah": 1 }, { "Kalaripayt": 1 }, { "Soul Power": 1 }, { "Kung Fu": 2, Exceto: ["Shan Tsung", "Wing Chun"] }, { "Luta-Livre Nativo Americana": 2 }, { "Ler Drit": 2 }, { "Aikidô": 2 }, { "Lua": 2 }, { "Silat": 2 }, { "Híbrido Animal": 2 }, { "Kenjutsu": 2 }, { "Outros": 3 }], Sis: "Recupera 1 Saúde por Chi, até o máximo de Foco por turno" },
	"Repeating Fireball": { Tec: "Foco", Vel: -2, Dano: 0, Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Impacto Técnico"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 5 }, "Fireball"], PP: [{ "Sub-Elemental (Magma)": 3 }, { "Outros": 4 }], Sis: "linha de visão; produz uma Fireball por ponto de Foco; pode atingir diferentes inimigos; alvos que tentam esquivar de vários ataques devem testar para cada ataque separado" },
	"Shock Treatment": { Tec: "Foco", Vel: 0, Dano: 7, Chi: 2, Vant: ["Knockdown", "Área"], PR: [{ Ou: [{ "Foco": 3 }, [{ "Foco": 2 }, { "Elemental (Eletricidade)": 4 }]] }], PP: [{ "Elemental (Eletricidade)": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sis: "Afeta todos adjacentes; KD a menos que bloqueiem;" },
	"Lightning Bolt": { Tec: "Foco", Vel: -2, Dano: 3, Mov: "Nenhum", Chi: 1, Alc: "Percepcao+Foco", Vant: ["Ignora Bloqueio"], Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 4 }, { "Elemental (Eletricidade)": 4 }] }, "Shock Treatment"], PP: [{ "Outros": 2 }], Sis: "Raio que cai do céu no hex do oponente: precisa enxergá-lo, mas não precisa de Linha de Visão; alcance Foco + Percepção; não pode ser bloqueado, só esquivado; se o oponente for mais rápido e interromper, o raio cai no local anunciado sem causar dano" },
	"Sonic Boom": { Tec: "Foco", Vel: -3, Dano: 4, Chi: 1, Alc: "Raciocinio+Foco", Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Ar ou Eletricidade)": 3 }] }], PP: [{ "Silat": 3 }, { "Elemental (Ar ou Eletricidade)": 3 }, { "Outros": 4 }], Sis: "linha de visão" },
	"Sonic Barrage": { Tec: "Foco", Vel: -3, Dano: 2, Mov: "Nenhum", Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Impacto Técnico"], MenosHits: 1, Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Ar)": 5 }] }, "Sonic Boom", "Power Up"], PP: [{ "Outros": 4 }], Sis: "Projétil; linha de visão; dispara (Foco - 1) Sonic Booms, que podem mirar oponentes diferentes; quem esquivar testa para cada um" },
	"Stunning Shout": { Tec: "Foco", Vel: 2, Mov: -2, Chi: 1, Vant: ["Anula Ataque"], PR: [{ "Foco": 2 }], PP: [{ "Karatê Shotokan": 2 }, { "Sumô": 2 }, { "Silat": 2 }, { "Tae Kwon Dô": 2 }, { "Soul Power": 2 }, { "Kenjutsu": 2 }, { "Sojutsu": 2 }, { "Ler Drit": 3 }, { "Aikidô": 3 }, { "Tai Chi Chuan": 3 }, { "Majestic Crow Kung Fu": 3 }, { "Outros": 4 }], Sis: "Afeta um alvo ou, a critério do Narrador, um grupo de pequeno; o atacante deve vencer uma disputa de FV Permanente; se o alvo não agiu neste turno, perderá sua ação; se já agiu, terá um redutor na VEL igual a diferença de que perdeu a disputa" },
	"Telepathy": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 0, Chi: 1, Alc: "Raciocinio+Foco", PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Luz, Planta ou Trevas)": 3 }] }], PP: [{ "Paranormal": 1 }, { "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Aikidô": 2 }, { "Baraqah": 2 }, { "Tai Chi Chuan": 2 }, { "Soul Power": 2 }, { "Elemental (Luz, Planta ou Trevas)": 2 }, { "Sojutsu": 2 }, { "Kalaripayt": 2 }, { "Outros": 3 }], Sis: "personagem pode ligar (Foco) pessoas em comunicação telepática, para poderem conversar mentalmente" },
	"Thunderclap": { Tec: "Foco", Vel: 0, Dano: -3, Mov: "Nenhum", Chi: 1, Alc: "Três", PR: [{ "Foco": 3 }, { "Soco": 1 }], PP: [{ "Luta-Livre Nativo Americana": 4 }, { "Palma de Ferro": 4 }], Sis: "Área: atinge todos a até 3 hex do lutador" },
	"Toughskin": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 1, PCFixo: 2, PR: [{ Ou: [{ "Foco": 2 }, { "Elemental (Terra, Gelo ou Planta)": 2 }] }], PP: [{ "Sumô": 2 }, { "Pankration": 2 }, { "Elemental (Terra, Gelo ou Planta)": 2 }, { "Híbrido Animal": 2 }, { "Thai Kickboxe": 3 }, { "Jiu Jitsu": 3 }, { "Lua": 3 }, { "Vale-Tudo": 3 }, { "Medieval Europeu": 3 }, { "Maculelê": 3 }, { "Kalaripayt": 3 }, { "Savate": 4 }, { "Outros": 4 }], Sis: "Passiva; +2 ABS neste turno" },
	"Yoga Flame": { Tec: "Foco", Vel: -2, Dano: 7, Mov: "Um", Chi: 2, Alc: "Dois", Vant: ["Área"], PR: [{ "Foco": 4 }, "Fireball"], PP: [{ "Kabaddi": 3 }, { "Silat": 3 }, { "Punho Bêbado": 3 }, { "Sojutsu": 4 }], Sis: "Afeta todos no hex adjacente e nos 3 posteriores a este; a chama dura até o fim do turno" },
	"Yoga Teleport": { Tec: "Foco", Vel: 3, Mov: "Especial", MovPC: 8, Chi: 2, PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Luz)": 5 }] }], PP: [{ "Kabaddi": 5 }, { "Soul Power": 5 }, { "Elemental (Luz)": 5 }, { "Ler Drit": 5 }, { "Paranormal": 5 }, { "Kyujutsu": 5 }], Sis: "O personagem desaparece, reaparecendo a qualquer momento do turno em qualquer lugar que esteja a (Inteligência + Foco) hex da posição original" },
	"Zen No Mind": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Luz)": 3 }] }], PP: [{ "Tai Chi Chuan": 2 }, { "Kalaripayt": 2 }, { "Kung Fu": 3, Exceto: ["Wing Chun"] }, { "Thai Kickboxe": 3 }, { "Aikidô": 3 }, { "Baraqah": 3 }, { "Jeet Kune Dô": 3 }, { "Jiu Jitsu": 3 }, { "Silat": 3 }, { "Soul Power": 3 }, { "Elemental (Luz)": 3 }, { "Kenjutsu": 3 }, { "Ninjitsu": 3 }, { "Outros": 4 }], Sis: "Personagem seleciona 3 cartas, no final do turno escolhe uma delas para jogar" },
	"Blind": { Tec: "Foco", Vel: 0, Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Controle"], PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Elemental (Luz, Eletricidade ou Trevas)": 3 }, { "Kabaddi": 5 }], Sis: "atacante rola Inteligência+Foco VS. Vigor+Mistérios do alvo; Se ganhat, alvo é cegado; todo turno alvo rola Inteligência VS. Inteligência do atacante; Se vencer, escapa" },
	"Mind Control": { Tec: "Foco", Vel: -3, Chi: 2, Alc: "Raciocinio+Foco", Vant: ["Controle"], PR: [{ "Foco": 5 }, "Mind Reading", "Psychic Vise"], PP: [{ "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }, { "Paranormal": 5 }], Sis: "alvo não pode ter mais FV; atacante precisa vencer uma disputa de Inteligência contra o alvo; a duração depende do nº de sucessos: 1 = 10 turnos, 2 = 1 hora, 3 = 1 dia, 4 = 1 semana, 5 = 1 mês; alvos controlados ordenados a agir contra seu código moral ou seu instinto de sobrevivência podem resistir ao comando se passarem num teste de Honra Permanente vs. FV do controlador; não afeta alvo com Honra Permanente em 10" },
	"Psycho Crusher": { Tec: "Foco", Vel: -1, Dano: 5, Mov: 6, Chi: 2, Vant: ["Knockdown", "Knockback", "Move Depois"], Desv: ["Mesmo Hex"], PR: [{ "Foco": 5 }, { "Esportes": 3 }, "Psychokinetic Channeling"], PP: [{ "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }], Sis: "O atacante pode mudar a direção, mantendo o mesmo plano, no meio do movimento, para atingir vários alvos; precisa entrar no hex do alvo; alvos que não estejam bloqueando sofrem +5 DAN, KD e caem em um hex adjacente (alvo escolhe), só podem ser atingidos uma vez; quem estiver bloqueando recua 1 hex (na direção do movimento) e sofre 1 dado de dano (Manobra termina se resultar em falha crítica), alvo pode ser atacado 5 vezes antes do atacante passar para trás dele e continuar seu movimento" },
	"Psychic Rage": { Tec: "Foco", Vel: -2, Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Controle"], PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Elemental (Trevas)": 3 }, { "Paranormal": 3 }], Sis: "atacante precisa vencer uma disputa de FV; se bem sucedido, o alvo só poderá usar Fierce, Roundhouse e suas Manobras Especiais que causem maior dano enquanto estiver em fúria; pode atacar amigos e aliados; entre os turnos o alvo pode tentar vencer uma disputa de FV vs. Manipulação do controlador para libertar-se; o alvo perde Honra pelas ações feitas sobre efeito do Psychic Rage" },
	"Awakening Blood": { Tec: "Foco", Vel: 1, Dano: "Nenhum", Mov: "Nenhum", Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Controle"], Desv: ["Ataque Condicional"], Sis: "Só pode ser usada em um portador do Sangue de Orochi; usa as regras do Psychic Rage, mas o alvo sofre os efeitos do sangue despertado em vez dos efeitos do Psychic Rage; em pessoas normais, causa os mesmos efeitos do Psychic Rage" },
	"Psychic Vise": { Tec: "Foco", Vel: 0, Dano: 0, Chi: 1, FdV: 1, Alc: "Raciocinio+Foco", Vant: ["Ignora Bloqueio", "Enfraquece Temp", "Atordoa"], Desv: ["Sem Dano Real"], PR: [{ "Foco": 4 }], PP: [{ "Ler Drit": 4 }, { "Soul Power": 4 }, { "Elemental (Trevas)": 4 }, { "Paranormal": 4 }, { "Kabaddi": 5 }], Sis: "O alvo absorve com Inteligência ao invés de Vigor, ignorando Bloqueios; o dano é retirado da FV do alvo e este terá um redutor na VEL no próximo turno igual ao dano; se o dano exceder a Inteligência do alvo, ele estará Dizzy;" },
	"Brain Mulch": { Tec: "Foco", Vel: 0, Dano: "Especial", Mov: "Nenhum", Chi: 1, Sis: "Canto em área: atinge todos que puderem ouvir. Cada alvo testa Força de Vontade para resistir; quem falhar sofre 3 dados de dano. Custa 1 Chi por turno de canto." },
	"Psycho Shield": { Tec: "Foco", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Chi: 1, Abs: 2, Vant: ["Impede KD", "Absorção"], PR: ["Telekinesis"], PP: [{ "Ler Drit": 1 }, { "Baraqah": 1 }, { "Soul Power": 1 }, { "Elemental (Luz ou Trevas)": 1 }, { "Paranormal": 1 }, { "Outros": 2 }], Sis: "Como Bloqueio, mas ABS = VIG + Foco/Paranormal + 2; vale contra Apresamentos; não é Interrupção; +2 Vel na próxima manobra; dois turnos seguidos: maior velocidade automática, pagando o Chi; proteger outra pessoa adjacente: 1 FdV" },
	"Psychokinetic Channeling": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 1, PCFixo: 2, PR: [{ "Foco": 3 }], PP: [{ "Ler Drit": 3 }, { "Soul Power": 3 }, { "Elemental (Luz, Trevas ou Eletricidade)": 3 }, { "Paranormal": 3 }, { "Aikidô": 4 }, { "Baraqah": 4 }, { "Silat": 4 }, { "Vale-Tudo": 4 }, { "Maculelê": 4 }, { "Medieval Europeu": 4 }, { "Palma de Ferro": 3 }, { "Mão de Veneno": 3 }, { "Bukijutsu": 5 }, { "Outros": 5 }], Sis: "Passiva com socos e chutes básicos (ou com as manobras básicas com armas, declarado na compra); +2 DANO no turno" },
	"Air Blast": { Tec: "Foco", Vel: -1, Dano: 3, Chi: 1, Alc: "Inteligencia+Elemental", Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 2 }, { Ou: [[{ "Elemental (Ar ou Vapor)": 2 }, { "Soco": 1 }], { "Espada": 2, Obs: "ver descrição" }] }], PP: [{ "Elemental (Ar ou Vapor)": 3 }, { "Kenjutsu": 3 }], Sis: "linha de visão; alvo precisa passar em um teste de Percepção + Luta às Cegas para perceber e interromper este ataque" },
	"Balance": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 1, PR: [{ "Foco": 4 }], PP: [{ "Wu Shu": 2 }, { "Tai Chi Chuan": 2 }, { "Sojutsu": 2 }, { "Kyujutsu": 2 }, { "Kenjutsu": 3 }, { "Ninjitsu": 3 }, { "Kabaddi": 3 }, { "Kung Fu": 3, Exceto: ["Wing Chun"] }, { "Baraqah": 3 }, { "Lua": 3 }, { "Silat": 3 }, { "Maculelê": 3 }, { "Kalaripayt": 3 }, { "Karatê Shotokan": 4 }, { "Capoeira": 4 }, { "Karatê Rindoukan": 4 }], Sis: "O lutador ganha +1 MOV para Manobra Aérea; automático" },
	"Deaths Visage": { Tec: "Foco", Vel: 1, Chi: 1, Vant: ["Controle"], PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Trevas)": 3 }] }], PP: [{ "Ninjitsu": 3 }, { "Elemental (Trevas)": 3 }], Sis: "Todos no alcance de visão precisam vencer uma disputa de FdV vs. Manipulação + Foco do atacante ou irão para o mais longe possível do atacante; vítimas podem tentar novamente no final de cada turno; dura 3 turnos a menos que seja quebrado" },
	"Drain": { Tec: "Foco", Vel: -1, Dano: "Especial", Mov: -1, Chi: 1, Vant: ["Enfraquece Temp"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 2 }, { "Elemental": 2 }], PP: [{ "Elemental (Água)": 3 }], Sis: "Testemunhas precisam passar num teste de Percepção + Mistérios para perceber (e tentar esquivar) do projétil; a vítima perde 1 de Saúde e terá -1 VEL e MOV no próximo turno" },
	"Drench": { Tec: "Soco", Vel: -1, Dano: 2, Mov: -2, Chi: 1, Alc: "Inteligencia+Foco", PR: [{ "Foco": 2 }, { "Elemental": 2 }, { "Soco": 1 }], PP: [{ "Elemental (Água)": 2 }], Sis: "" },
	"Elemental Skin": { Tec: "Foco", Vel: -2, Dano: "Especial", Mov: "Especial", Chi: 1, FdV: 1, Vant: ["Knockdown", "Dano Passivo"], PR: [{ "Foco": 2 }, { "Elemental (Qualquer)": 4 }], PP: [{ "Elemental (Qualquer)": 5 }], Sis: "Funciona por (Foco) turnos; efeito varia de acordo com o tipo; Fogo = atacantes sofrem dano (Foco), como em Maka Wara, técnicas de Soco, Chute e Apresamento do elemental ganham +1 DAN; Água = qualquer dano sofrido é reduzido de 1; Ar = Aérea causam -2 DAN, dano de projétil é reduzido de 1; Terra = Socos e Chutes contra o elemental causam -2 DAN, não pode ser arremessado e nem afetado por KD" },
	"Elemental Stride": { Tec: "Foco", Vel: 1, Mov: "Especial", MovPC: 8, Chi: 1, PR: [{ "Foco": 2 }, { "Elemental (Qualquer)": 5 }], PP: [{ "Elemental (Qualquer)": 4 }], Sis: "O lutador pode desaparecer dentro do seu elemento e então reaparecer em outro hex com seu elemento a qualquer momento como Yoga Teleport; fora de combate, custa 1 Chi por hora, o elemental pode mover-se invisível no seu elemento à (Vigor + Foco) em milhas p/ hora" },
	"Entrancing Cobra": { Tec: "Foco", Vel: 2, Mov: -1, Chi: 1, Vant: ["Atordoa"], PR: [{ "Foco": 2 }], PP: [{ "Ninjitsu": 4 }, { "Serpente": 4 }], Sis: "O atacante precisa vencer uma disputa de Destreza + Foco vs. Raciocínio + Mistérios do alvo; se bem sucedido o alvo será Dizzy no próximo turno" },
	"Envelop": { Tec: "Foco", Vel: -2, Dano: 1, Mov: -2, Chi: 1, Alc: "Foco", Vant: ["Sustentado", "Atordoa"], PR: [{ "Foco": 2 }, { "Apresamento": 2 }, { "Elemental": 3 }, "Drench"], PP: [{ "Elemental (Água)": 3 }], Sis: "linha de visão; Sustentado, usa Foco ao invés de Apresamento para duração máxima; a vítima precisa passar num teste de Vigor todo turno para não ser Dizzy; a vítima pode agir normalmente mas terá -2 MOV enquanto estiver presa; se a linha de visão for obstruída, o apresamento acaba; se 2 lutadores estiverem no mesmo hex, o ataque afetará ambos; +1 DAN no 1º turno e -1 nos demais" },
	"Fire Strike": { Tec: "Foco", Vel: -1, Dano: 3, Chi: 1, Alc: "Foco", Vant: ["Área"], PR: [{ "Foco": 2 }, { "Elemental (Fogo ou Magma)": 3 }, "Flaming Fist"], PP: [{ "Elemental (Fogo ou Magma)": 3 }], Sis: "linha de visão; afeta todos (Foco) hex ao longo da linha; dura até o fim do turno" },
	"Flaming Fist": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 1, PCFixo: 2, PR: [{ "Foco": 1 }, { "Soco": 1 }, { "Elemental (Fogo ou Magma)": 2 }], PP: [{ "Elemental (Fogo ou Magma)": 2 }], Sis: "Jogado com qualquer Soco Básico; adiciona +3 DAN" },
	"Flight": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Buff: false, Chi: 1, PC: 1, Desv: ["Concentração"], PR: [{ "Foco": 2 }, { "Esportes": 1 }, { "Elemental (Ar)": 3 }], PP: [{ "Elemental (Ar)": 2 }, { "Outros": 3 }], Sis: "Requer 1 turno de concentração, no qual o lutador só poderá bloquear; nos turnos seguintes o lutador estará flutuando, todas as manobras terão +1 VEL and MOV = Vigor, só pode ser atingido por Manobras Aérea e ataques de projétil; fora de combate, custa 1 chi/hora de vôo de (Foco + Destreza) x 10 milhas p/ hora" },
	"Heal": { Tec: "Foco", Vel: -1, Mov: -1, Chi: 1, Vant: ["Cura"], PR: [{ "Foco": 3 }, { "Elemental": 3 }], PP: [{ "Elemental (Qualquer)": 4 }], Sis: "O usuário pode curar-se ou a alguém no mesmo hex a 1 Chi por Saúde; também pode purificar um elemento por 1 Chi/5 cm³" },
	"Heat Wave": { Tec: "Foco", Vel: 0, Dano: 2, Mov: 0, Chi: 1, Alc: "Raciocínio+Foco", Vant: ["Ignora Bloqueio"], Desv: ["Pode ser Esquivada", "Sem Dano Real"], PR: [{ "Foco": 2 }, { "Elemental (Fogo ou Vapor)": 3 }], PP: [{ "Elemental (Fogo ou Vapor)": 3 }], Sis: "Ignora bloqueio; pode ser esquivado como um projétil; dano conta somente para atordoar" },
	"Leech": { Tec: "Foco", Vel: 0, Dano: "Especial", Chi: 1, Vant: ["Cura"], Desv: ["Condição Rara"], PR: [{ "Foco": 3 }, { "Apresamento": 2 }], PP: [{ "Kabaddi": 3 }, { "Ninjitsu": 3 }, { "Lua": 3 }, { "Soul Power": 3 }, { "Kung Fu": 4, Exceto: ["Dragão", "Wing Chun"] }], Sis: "Atacante deve prender o alvo em um Sustentado antes; atacante pode passar 1 Saúde do alvo para si por ponto de Chi gasto, máximo de (Foco) pontos por turno; atacante não pode ter mais Saúde que o máximo" },
	"Lightness": { Tec: "Foco", Vel: 1, Dano: "Nenhum", Mov: 1, Alc: "Raciocínio+Foco", Chi: 1, Desv: ["Turno Seguinte"], PR: [{ "Foco": 3 }, { "Esportes": 2 }, { "Elemental": 3 }, "Flight"], PP: [{ "Elemental (Ar)": 3 }], Sis: "Pode ser usado no elemental ou outro alvo; o alvo ganha +2 VEL e +3 MOV para todas as manobras acrescidas por Jump; dura (Foco) turnos" },
	"Pit": { Tec: "Foco", Vel: -1, Dano: 1, Mov: -1, Chi: 1, Alc: "Raciocínio+Foco", Desv: ["Ataque Condicional"], PR: [{ "Foco": 3 }, { "Elemental": 3 }, "Wall"], PP: [{ "Elemental (Terra)": 3 }], Sis: "Cria no hex alvo um buraco com (5 + Foco) pés de profundidade; lutadores no buraco sofrem o dano pela queda no fim do turno e devem gastar o próximo turno subindo (Movimento com -4 VEL); o atacante precisa estar em contato com a terra; buracos são permanentes após criados; -1 Glória se usado em arena" },
	"Pool": { Tec: "Foco", Vel: 1, Mov: -2, Vant: ["Invulnerável"], PR: [{ "Foco": 2 }, { "Elemental": 4 }], PP: [{ "Elemental (Água)": 2 }], Sis: "Adquire imunidade a ataques físicos e a habilidade de escoar por frestas, etc.; alguns ataques de Foco podem afetar o lutador (Narrador decide)" },
	"Push": { Tec: "Foco", Vel: -2, Dano: 1, Chi: 1, Alc: "Três", Vant: ["Anti-Aérea", "Área", "Knockback"], PR: [{ "Foco": 3 }, { "Elemental": 3 }, "Air Blast"], PP: [{ "Elemental (Ar)": 4 }], Sis: "Afeta 3 hex a frente e (Foco) hex de lado; todos os lutadores na área são atingidos; todos recuam 1 hex por ponto de dano sofrido; KD vs. Aérea" },
	"Sakki": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, PR: [{ "Foco": 5 }], PP: [{ "Ninjitsu": 3 }], Sis: "Personagem está a par do ataque surpresa e pode agir de acordo com esta informação; pode mover Foco + Esportes para evitar o ataque surpresa" },
	"Shrouded Moon": { Tec: "Foco", Vel: 0, Mov: -1, Chi: 1, PR: [{ Ou: [{ "Foco": 2 }, { "Elemental (Trevas)": 2 }] }, { "Esportes": 1 }], PP: [{ "Ninjitsu": 1 }, { "Elemental (Trevas)": 2 }], Sis: "Ninja fica invisível; atacante precisa vencer uma disputa de Percepção + Prontidão vs. Foco + Furtividade do ninja para percebê-lo; se não percebê-lo o ninja terá +1 VEL no próximo turno" },
	"Speed Of The Mongoose": { Tec: "Foco", Vel: 2, Mov: -2, Chi: 1, Desv: ["Turno Seguinte"], PR: [{ "Foco": 3 }], PP: [{ "Ninjitsu": 3 }], Sis: "Adiciona +4 VEL ou +6 MOV para a Manobra escolhida no próximo turno" },
	"Spontaneous Combustion": { Tec: "Foco", Vel: 0, Dano: 5, DanoPC: "5/2", Mov: -2, Chi: 2, Desv: ["Ataque Condicional"], PR: [{ "Foco": 3 }, { "Elemental": 4 }, "Heat Wave"], PP: [{ "Elemental (Fogo)": 4 }], Sis: "Atacante precisa vencer uma disputa de Foco com o alvo; se vencer o alvo começa a pegar fogo; continua enquanto o elemental manter o efeito ou o alvo gastar um turno rolando no chão para apagar as chamas, neste turno terá -2 VEL; 1 Chi por turno para manter as chamas e dano +2 nos turnos seguintes" },
	"Stone": { Tec: "Foco", Vel: -2, Dano: "Especial", Chi: 1, Alc: "Raciocínio+Foco", Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 2 }, { "Soco": 2 }, { "Elemental (Terra ou Gelo)": 2 }, "Wall"], PP: [{ "Elemental (Terra e Gelo)": 2 }], Sis: "Ataque de projétil; dano é FOR + Foco" },
	"Vacuum": { Tec: "Foco", Vel: -2, Dano: 2, Mov: -2, Chi: 1, Alc: "Raciocínio+Foco", Vant: ["Área", "Atordoa"], PR: [{ "Foco": 3 }, { "Elemental (Ar ou Vapor)": 4 }, "Air Blast"], PP: [{ "Elemental (Ar ou Vapor)": 3 }], Sis: "Afeta todos no hex alvo; vítimas precisam passar em um teste de Vigor ou estarão automaticamente atordoadas no próximo turno; as vítimas podem interromper com uma Manobra mais rápida e saírem do hex; não afeta elementalistas do ar" },
	"Venom": { Tec: "Foco/Garra", Vel: 1, Dano: 2, DanoPC: "2/-2/-2", Mov: -2, Chi: 1, Vant: ["Enfraquece Temp"], PR: [{ "Foco": 2 }, { "Esportes": 2 }, { "Apresamento": 2 }, { Ou: [{ Manobra: "Bite", Obs: "somente Híbrido Animal" }, { "Elemental (Planta)": 2 }] }], PP: [{ "Híbrido Animal": 2 }, { "Elemental (Planta)": 2 }], Sis: "Efeitos retardados: pelos próximos 2 turnos o alvo perde 1 Saúde automático e tem -1 VEL" },
	"Wall": { Tec: "Foco", Vel: -2, Dano: 2, Alc: "Percepcao+Foco", PR: [{ "Foco": 1 }, { "Elemental": 2 }], PP: [{ "Elemental (Terra, Planta, Magma ou Gelo)": 2 }], Sis: "O personagem cria uma barreira em um hex; qualquer um que esteja no hex sofre o dano; a barreira pode ser contornada ou destruída, ela tem Vigor igual ao Antecedente Elemental e Saúde igual Foco do personagem" },
	"Weight": { Tec: "Foco", Vel: -2, Mov: -1, Chi: 1, Alc: "Raciocínio+Foco", Vant: ["Enfraquece Temp"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 3 }, { "Elemental": 4 }, "Wall", "Stone", "Pit"], PP: [{ "Elemental (Terra)": 3 }], Sis: "Ataque de projétil; vítima atingida tem -2 VEL, -2 MOV e não usar Aérea no próximo turno" },
	"Chi Push": { Tec: "Foco", Vel: -3, Dano: "Especial", Chi: 2, Vant: ["Knockback"], PR: [{ "Foco": 4 }, { Ou: ["Chi Kun Healing", "Telekinesis"] }], PP: [{ "Kenjutsu": 3 }, { "Soul Power": 4 }, { "Ler Drit": 4 }, { "Elemental (Luz)": 4 }, { "Paranormal": 4 }, { "Baraqah": 5 }, { "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Wing Chun"] }, { "Lua": 5 }, { "Luta-Livre Nativo Americana": 5 }, { "Silat": 5 }, { "Tai Chi Chuan": 5 }], Sis: "+1 DAN por Chi extra, máximo de 2; opcionalmente pontos de dano podem forçar o alvo recuar 1 hex(1 dano/1 hex recuado); pode aumentar o alcance por -2 dano por hex; alvo pode adicionar +1 na ABS por 2 Chi gasto; não afeta quem estiver usando San He" },
	"Levitation": { Tec: "Foco", Vel: 0, Mov: "Especial", PC: 5, Chi: 1, PR: [{ "Foco": 5 }], PP: [{ "Baraqah": 4 }, { "Kabaddi": 3 }, { "Soul Power": 3 }, { "Paranormal": 3 }, { "Elemental (Vapor, Luz ou Trevas)": 3 }, { "Kyujutsu": 3 }, { "Karatê Shotokan": 4 }, { "Kung Fu": 4, Exceto: ["Palma de Ferro", "Punho do Leopardo", "Wing Chun"] }, { "Lua": 3 }, { "Silat": 4 }, { "Tai Chi Chuan": 4 }, { "Wu Shu": 4 }], Sis: "Lutador pode se mover por Foco hex por turno em qualquer direção" },
	"Power Up": { Tec: "Foco", Vel: 0, Dano: "", Mov: "", Chi: 1, Desv: ["Turno Seguinte"], PR: [{ "Foco": 1 }], PP: [{ "Outros": 1 }], Sis: "+1Vel/Dano ou +1Vel/Abs ou +1Vel/Mov ou +1Dano/Alc ou +1Atri ou +1Habil próx turno" },
	"Accuracy": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, PR: [{ Ou: [{ "Foco": 3 }, { "Arremesso": 3 }] }], PP: [{ "Kyujutsu": 3 }, { "Outros": 4 }], Sis: "dificuldade para esquivar de seus projéteis +1" },
	"Aim Shot": { Tec: "Arco/Arremesso", Vel: "Especial", Dano: "Especial", Mov: "Nenhum", Chi: 1, PCFixo: 2, PR: [{ Ou: [{ "Arco": 4 }, { "Arremesso": 4 }] }, { "Foco": 1 }], PP: [{ "Kyujutsu": 4 }], Sis: "Jogue em conjunto com manobra de Arco, Besta ou Arremesso; movimento Nenhum. -1 Vel e -2 Alcance: dificuldade 5 no dano; -2 Vel e -4 Alcance: dificuldade 4. Afeta só a próxima rolagem de dano" },
	"Mu No Hadou": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 1, PCFixo: 3, PR: [{ "Foco": 5 }], PP: [{ "Kabaddi": 4 }, { "Karatê Shotokan": 4 }, { "Luta-Livre Nativo Americana": 4 }, { "Paranormal": 4 }, { "Outros": 5, Obs: "custo cai em 1 se o lutador possuir Honra 10 ou Zen no Mind" }], Sis: "+1Vel/Dano com Foco ou +1Abs/imune dizzy/imune telepatia neste turno" },
	"Banishing Flat": { Tec: "Soco", Vel: -2, Dano: 4, Mov: -2, Chi: 1, Vant: ["Esquiva de Projétil"], PR: [{ "Soco": 4 }, { "Foco": 1 }, "Spinning Back Fist"], PP: [{ "Vale-Tudo": 1 }, { "Sanbo": 1 }, { "Wrestling": 3 }, { "Sumô": 3 }, { "Outros": 4 }], Sis: "Raciocínio, 2 sucessos, dissipa projétil" },
	"Ansatsuken": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", FdV: 1, PCFixo: 3, Vant: ["Dano Agravado"], Desv: ["Perde Honra"], PR: [{ "Foco": 5 }, { "Herança de Clã": 5, Obs: "somente Ninjitsu" }], PP: [{ "Kung Fu": 4, Exceto: ["Wing Chun"] }, { "Tai Chi Chuan": 4 }, { "Karatê Shotokan": 5 }, { "Lua": 5 }, { "Ninjitsu": 5 }, { "Kenjutsu": 5 }, { "Sojutsu": 5 }, { "Chin Na": 3 }], Sis: "+3 Dano Agravado na Manobra Assassina, -1 Honra" },
	"Ashura Senku": { Tec: "Foco", Vel: 3, Mov: "Foco+2", Chi: 1, Vant: ["Invulnerável"], PR: [{ "Foco": 4 }, { "Fúria Assassina": 4, Obs: "somente se o lutador quiser aprender sem um sensei" }], PP: [{ "Kabaddi": 3 }, { "Karatê Shotokan": 3 }, { "Kenjutsu": 3 }, { "Tai Chi Chuan": 3 }, { "Aikidô": 4 }, { "Kung Fu": 4, Exceto: ["Wing Chun"] }, { "Silat": 4 }, { "Soul Power": 4 }], Sis: "Lutador não pode ser atingido enquanto a executa" },
	"Chill Touch": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 2, PCFixo: 3, Vant: ["Atordoa"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Gelo)": 5 }] }, "Ice Blast"], PP: [{ "Outros": 5 }], Sis: "Usado com qualquer Soco, Chute ou Apresamento básicos; adiciona os efeitos do Ice Blast e +2 de dano" },
	"Criminal Upper": { Tec: "Foco", Vel: -1, Dano: 4, Mov: "Um", Chi: 1, Vant: ["Knockdown", "Ignora Bloqueio"], PR: [{ "Foco": 3 }], PP: [{ "Karatê Shotokan": 3 }, { "Elemental (Ar)": 3 }, { "Aikidô": 4 }, { "Silat": 4 }, { "Baraqah": 4 }, { "Outros": 5 }], Sis: "KD; o oponente não pode Bloquear (só com San He)" },
	"Flaming Heel": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", Chi: 1, PCFixo: 2, PR: [{ "Foco": 1 }, { "Chute": 1 }, { "Elemental (Fogo ou Magma)": 2 }], PP: [{ "Elemental (Fogo ou Magma)": 2 }], Sis: "Adiciona +3 dano a Chutes básicos" },
	"Instant Hell Murder": { Tec: "Foco", Vel: -3, Dano: 5, Mov: 2, Chi: 2, Vant: ["Sustentado", "Ignora Bloqueio", "Ignora Vigor", "Dano Agravado", "Invulnerável"], Desv: ["Perde Honra", "Mesmo Hex"], PR: [{ "Foco": 5 }, { "Apresamento": 4 }, { "Fúria Assassina": 5 }, "Ansatsuken", "Ashura Senku"], PP: [{ "Karatê Shotokan": 5 }], Sis: "Apresamento Sustentado: tem de entrar no hex da vítima; durante o movimento está sob os efeitos do Ashura Senku e não pode ser atingido; velocidade com Raciocínio e dano com Inteligência + Foco, absorvido com a Honra da vítima; dano agravado; após cada rolagem de dano, teste resistido de Raciocínio + Mistérios: se vencer, mantém o apresamento e rola o dano de novo; se perder, a vítima se solta e o lutador sofre 1 de dano agravado por diferença; falha crítica de qualquer um dos dois em algum teste é morte instantânea; pode ser mantido por um número de turnos igual ao Foco; usar consome 1 ponto permanente de Honra, e matar alguém com ela, outro" },
	"Kubiori": { Tec: "Foco", Vel: -1, Dano: 4, Mov: -1, Chi: 1, Vant: ["Knockdown", "Knockback"], Desv: ["Mesmo Hex"], Sis: "KD e empurra 1 hex; atacante deve entrar no hex da vítima" },
	"Raida": { Tec: "Foco", Vel: 0, Dano: 5, Mov: -1, Chi: 1, Vant: ["Knockdown", "Knockback"], Desv: ["Mesmo Hex"], Sis: "KD e empurra 1 hex; atacante deve entrar no hex da vítima" },
	"Energy Ball": { Tec: "Foco", Vel: 0, Dano: "2/2", Chi: 1, Alc: "Um", Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Ar)": 4 }] }], PP: [{ "Karatê Shotokan": 2 }, { "Kabaddi": 2 }, { "Kung Fu": 2, Exceto: ["Chin Na", "Kenpo", "Wing Chun"] }, { "Silat": 2 }, { "Jiu Jitsu": 2 }, { "Elemental (Ar)": 2 }, { "Outros": 3 }], Sis: "Dois hits; projétil (pode ser esquivada com Jump)" },
	"Sonic Hurricane": { Tec: "Foco", Vel: -2, Dano: "2/2/2", Chi: 2, Alc: "Um", Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 5 }, { "Elemental (Ar)": 5 }] }, "Energy Ball"], PP: [{ "Elemental (Ar)": 3 }, { "Silat": 3 }, { "Outros": 4 }], Sis: "Três hits; projétil (pode ser esquivada com Jump, mas não refletida com Energy Reflection)" },
	"Soul Spiral": { Tec: "Foco", Vel: 0, Dano: "0/0/0", Mov: -1, Chi: 1, Vant: ["Knockdown"], PR: [{ "Foco": 4 }, "Psychokinetic Channeling"], PP: [{ "Soul Power": 2 }, { "Ler Drit": 4 }, { "Silat": 4 }], Sis: "Três hits; KD" },
	"Dragon Attack": { Tec: "Foco", Vel: -3, Chi: 2, Sis: "Ver Manobra" },
	"Wolf Animality": { Tec: "Foco", Vel: -3, Chi: 2, Sis: "Ver Manobra" },
	"Lightning": { Tec: "Foco", Vel: -2, Dano: 3, Chi: 1, Alc: "Inteligencia+Foco", Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, { "Elemental (Eletricidade)": 3 }] }], PP: [{ "Elemental (Eletricidade)": 3 }, { "Outros": 4 }], Sis: "Projétil" },
	"Absorb Soul": { Tec: "Foco", Vel: "Especial", Chi: 2, Vant: ["Cura"], Desv: ["Condição Rara"], PR: [{ "Foco": 5 }, "Leech"], PP: [{ "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Wing Chun"] }, { "Soul Power": 5 }], Sis: "Depois de matar o alvo com Leech, rola Inteligência + Foco (sucessos iguais ou superiores ao Foco da vítima) para absorver a alma; ganha XP igual ao Chi do alvo (custa 1 Honra permanente) ou, opcionalmente, recupera FdV ou Chi temporários igual à Saúde permanente do alvo" },
	"Metamorphose": { Tec: "Foco", Vel: 1, Mov: -2, Chi: 2, PR: [{ Ou: [[{ "Foco": 5 }, "Absorb Soul"], { "Cibernético": 5 }] }], PP: [{ "Kabaddi": 5 }, { "Kung Fu": 5, Exceto: ["Wing Chun"] }, { "Soul Power": 5 }], Sis: "Ver Manobra" },
	"Determination": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, PR: [{ "Foco": 2 }], PP: [{ "Boxe": 2 }, { "Thai Kickboxe": 2 }, { "Outros": 3 }], Sis: "Permite usar sua manobra no mesmo turno em que ficou Dizzy, mas não no turno seguinte." },
	"Improved Yoga Teleport": { Tec: "Foco", Vel: 0, Dano: "Nenhum", Mov: "Especial", MovPC: 8, Chi: 1, PR: ["Yoga Teleport"], PP: [{ "Kabaddi": 1 }, { "Soul Power": 1 }, { "Elemental (Luz ou Trevas)": 1 }, { "Ler Drit": 1 }], Sis: "Permite teleportar outras pessoas e a distâncias maiores." },
	"Sense Element": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 0, PR: [{ "Foco": 1 }, { "Elemental (Qualquer)": 1 }], PP: [{ "Elemental (Qualquer)": 1 }], Sis: "Percepção + Elemental para perceber seu elemento" },
	"Sense Orochi": { Tec: "Foco", Vel: "Especial", Dano: "Nenhum", Mov: "Nenhum", PC: 0, Sis: "Percepção + Orochi quando um portador do Sangue de Orochi estiver no campo de visão (o Narrador pede o teste sem dizer para quê); 0 sucessos: percebe um Orochi, mas não sabe quem é; 1: identifica o Orochi; 2: identifica Orochi não despertados; 3: identifica Orochi, seus servos e pessoas de má índole; só não percebe nada em falha crítica" },
	"Ice Ground": { Tec: "Foco", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Chi: 1, Alc: 3, Vant: ["Knockdown", "Enfraquece Temp"], PR: [{ Ou: [[{ "Foco": 4 }, "Ice Blast"], [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }]] }], PP: [{ "Elemental (Gelo)": 2 }, { "Outros": 3 }], Sis: "Congela 3 hexes à frente, se pisar leva KD e -3 Vel na próxima manobra. Gelo dura 2 turnos." },
	"Ice Strike": { Tec: "Foco", Vel: 0, Dano: 5, Mov: 0, Chi: 1, PR: [{ Ou: [[{ "Foco": 4 }, "Ice Blast"], [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }]] }], PP: [{ "Ninjitsu": 3 }, { "Elemental (Gelo)": 3 }, { "Outros": 4 }], Sis: "" },
	"Ice Clone": { Tec: "Foco", Vel: 0, Dano: "Especial", Mov: "Dois", Chi: 1, Vant: ["Atordoa"], Desv: ["Sem Dano Real"], PR: ["Ice Blast", "Jump", { Ou: [{ "Foco": 3 }, { "Elemental (Gelo)": 3 }] }], PP: [{ "Elemental (Gelo)": 2 }, { "Outros": 3 }], Sis: "Move para trás. Alvo testa Des + Esp contra Foco para não tocar no gelo. Mesmo efeito do Ice Blast mas sem dano. Dura 2 rodadas." },
	"The Hand From Hell": { Tec: "Foco", Vel: -2, Dano: 10, Mov: "Nenhum", Chi: 2, Vant: ["Sustentado", "Ignora Bloqueio"], Sis: "rola Carisma + Mistérios e compara com tabela para saber efeito (dano único ou apresamento sustentado). Não pode ser bloqueada. Exclusiva de Shinnok (poder do Amuleto)." },
	"Telekinesis": { Tec: "Foco", Vel: -2, Dano: "Nenhum", Mov: "Nenhum", Alc: "Raciocinio+Foco", Chi: 1, Vant: ["Controle"], Desv: ["Pode ser Esquivada"], PR: [{ Ou: [{ "Foco": 3 }, { "Criatura Sobrenatural": 3 }, { "Paranormal": 3 }] }], PP: [{ "Paranormal": 1 }, { "Kabaddi": 2 }, { "Ler Drit": 2 }, { "Baraqah": 2 }, { "Soul Power": 2 }, { "Elemental (Luz, Trevas ou Eletricidade)": 2 }, { "Outros": 3 }], Sis: "Ver Descrição" },
	"Cryokinesis": { Tec: "Foco", Vel: -2, Dano: "2/0", Mov: "Nenhum", Alc: "Raciocinio+Foco", Chi: 2, Vant: ["Atordoa"], Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 3 }, { Ou: ["Telekinesis", { "Elemental (Gelo)": 3 }] }], PP: [{ "Elemental (Gelo)": 3 }, { "Paranormal": 3 }, { "Outros": 4 }], Sis: "Dois hits; Linha de Visão. Similar a Ice Blast, veja descrição." },
	"Portal Attack": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PC: 7, Alc: "Raciocinio+Foco", Chi: 1, PR: [{ Ou: [{ "Foco": 5 }, [{ "Foco": 4 }, { "Elemental (Trevas)": 4 }]] }], PP: [{ "Kabaddi": 5 }, { "Ler Drit": 5 }, { "Elemental (Trevas)": 5 }], Sis: "Manobras Básicas ou de projeção à distância (alcance)" },
	"Soul Illusion": { Tec: "Foco", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Chi: 1, Vant: ["Atordoa"], PR: [{ "Foco": 5 }, { Ou: [{ Manobra: "Ashura Senku", Obs: "somente Soul Power e Kabaddi" }, { "Paranormal": 5, Obs: "somente Ler Drit" }, { "Herança de Clã": 5, Obs: "somente Ninjitsu" }] }], PP: [{ "Soul Power": 3 }, { "Paranormal": 3 }, { "Ler Drit": 4 }, { "Kabaddi": 4 }, { "Ninjitsu": 4 }], Sis: "1 Chi por turno. Cria 4 ilusões que somem com um hit cada. Diferenciar o verdadeiro exige Percepção + Mistérios dif 2 + cópias existentes. Se o real sofrer hit, todas somem." },
	"Condensed Energy": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Nenhum", PCFixo: 2, Chi: 1, PR: [{ Ou: [{ "Foco": 4 }, { "Sub-Elemental (Eletricidade)": 4 }] }], PP: [{ "Outros": 4 }], Sis: "Jogue em conjunto com projétil; movimento Nenhum. -1 Vel e -2 Alcance: dificuldade 5 no dano; -2 Vel e -4 Alcance: dificuldade 4. Afeta só a próxima rolagem de dano" },
	"Denjin Hadouken": { Tec: "Foco", Vel: -2, Dano: 5, Chi: 2, Alc: "Raciocinio+Foco", Desv: ["Pode ser Esquivada"], PR: [{ "Foco": 5 }, "Improved Fireball", "Condensed Energy"], PP: [{ "Karatê Shotokan": 3 }], Sis: "Linha de visão, projétil, dificuldade pro dano é 5 (normal) ou 4, se diminuir 1 VEL" },
	"Metsu Hadouken": { Tec: "Foco", Vel: 0, Dano: 5, FdV: 1, Chi: 1, Alc: "Raciocinio+Foco", Vant: ["Knockdown", "Dano Agravado"], Desv: ["Pode ser Esquivada", "Perde Honra", "Ataque Condicional"], PR: [{ "Foco": 5 }, { "Fúria Assassina": 4 }, "Improved Fireball"], PP: [{ "Karatê Shotokan": 3 }], Sis: "Projétil, KD, linha de visão, Dano Agravado, tem de estar com a Fúria Assassina ativada e não acumula com os efeitos dela, -1 Honra" },
	"Tanden Vortex": { Tec: "Foco", Vel: 0, Dano: "Especial", Chi: 1, Alc: "Raciocinio", Vant: ["Atordoa"], Desv: ["Sem Dano Real"], Sis: "Linha de visão, Rola INT + CIBER absorvendo com INT, Dano em FdV do alvo e se passar INT do alvo, Dizzy e suga para hex adjacente." },
	"Tanden Copy": { Tec: "Foco", Vel: 0, Dano: "Especial", Chi: 1, Alc: "Percepção", Sis: "Linha de visão, Rola PER + CIBER dificuldade 5 + 1 por ponto de poder para copiar a manobra assistida" },
	"Record": { Tec: "Foco", Vel: 4, Mov: -1, Chi: 1, PR: [{ "Foco": 4 }, { "Inteligência": 4 }], PP: [{ "Kabaddi": 4 }, { "Outros": 5 }], Sis: "Rola Inteligência + Foco (ou Inteligência + Cibernético, se a manobra foi aprendida pelo antecedente) e precisa de 3 sucessos para gravar um golpe logo após vê-lo executado por inteiro (a vítima pode ser o próprio lutador). O golpe gravado dura só uma cena e só pode ser executado por quem cumpre os pré-requisitos dele. Pode ser jogada sozinha ou junto de uma manobra de Bloqueio. Exclusiva de Shinnok." },
	"Confuse": { Tec: "Foco", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, Sis: "Funciona como o Musical Accompaniment, mas em vez de dar bônus ao lutador aplica redutor ao(s) adversário(s); é acionado assim que o adversário recebe dano de uma manobra da Mizuki ou da sua mascote. Exclusiva de Mizuki." },
	"Wolfshift": { Tec: "Foco", Vel: 1, Dano: "Nenhum", Mov: "Nenhum", PC: 0, Sis: "Exclusiva de Jon Talbain. Alterna entre a forma humana e a de lobisomem com um teste de Raciocínio + Foco (dif. 7): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura Foco + sucessos em horas e falha crítica impede a mudança. Na forma humana perde o Híbrido Animal: -2 em Atributos Físicos, +1 em Sociais e +1 em Mentais, -1 em Esportes e sem as manobras de Híbrido" },
	"Catshift": { Tec: "Foco", Vel: 1, Dano: "Nenhum", Mov: "Nenhum", PC: 0, Sis: "Exclusiva de Felicia. Alterna entre a forma de mulher-gato e a de uma gatinha branca com um teste de Raciocínio + Foco (dif. 5): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura no máximo 5 minutos e falha crítica impede a mudança. Na forma de gata mantém as manobras de Híbrido, mas tem -2 em Atributos Físicos, +1 em Sociais e +1 em Mentais e -1 em Esportes" },
	"Humanshift": { Tec: "Foco", Vel: 1, Dano: "Nenhum", Mov: "Nenhum", PC: 0, Sis: "Exclusiva de Lord Raptor. Alterna entre a forma de zumbi e a humana (o Zabel Zarock dos tempos de vida) com um teste de Raciocínio + Foco (dif. 7): com 3 sucessos a mudança é instantânea e completa, e cada sucesso a menos custa 1 turno; dura Foco + sucessos em horas e falha crítica impede a mudança. Com menos de 3 sucessos, os traços de morto-vivo ficam mais fáceis de notar (+2 em Percepção com 1 sucesso, +1 com 2)" },

	//Outros
	"Weapon Choke": { Tec: "Chicote/Bastão/Lança", Vel: -1, Dano: -1, Mov: "Um", FdV: 1, Vant: ["Sustentado", "Ignora Bloqueio", "Atordoa"], Desv: ["Condição Rara"], PR: [{ Ou: [{ "Chicote": 3 }, { "Bastão": 3 }, { "Lança": 3 }] }, { "Apresamento": 1 }], PP: [{ "Bojutsu": 2 }, { "Sojutsu": 2 }, { "Bukijutsu": 3 }, { "Outros": 3 }], Sis: "Apresamento Sustentado com o chicote, bastão ou lança no pescoço; dano com a técnica da arma e limite de turnos com Apresamento; mantido por três turnos, o oponente fica Atordoado; com chicote, o alcance da arma precisa chegar ao hex do oponente; com bastão ou lança, o lutador entra no hex do oponente; FdV só no primeiro turno" },
	"Strangle Throw": { Tec: "Apresamento/Chicote", Vel: -1, Dano: 1, Mov: 0, Vant: ["Knockdown", "Knockback"], PR: [{ Ou: [{ "Chicote": 2 }, "Extendible Limbs"] }, { "Apresamento": 2 }, { "Esportes": 2 }, "Jump"], PP: [{ "Bukijutsu": 3 }, { "Outros": 3 }], Sis: "Pega o oponente pela garganta com o chicote ou membro esticado; acerta oponente aéreo ou no chão (agachado ou em pé); qualquer dano causa KD; o alvo termina o turno em hex adjacente ao atacante, à escolha dele; alcance da arma usada (com Extendible Limbs, o alcance normal dela)" },
	"Battojutsu": { Tec: "Espada", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, PR: [{ "Espada": 3 }], PP: [{ "Kenjutsu": 3 }], Sis: "Revele a carta antes das velocidades; soma +2 Vel e +1 Dano a uma manobra básica ou especial de Espada; só com a espada embainhada (1º turno) ou após um turno apenas de movimento" },
	"Hirazuki": { Tec: "Espada", Vel: "Especial", Dano: "Especial", Mov: "Especial", PCFixo: 2, FdV: 1, PR: [{ "Espada": 3 }], PP: [{ "Kenjutsu": 3 }], Sis: "Revele a carta antes das velocidades, indicando o alvo; soma +1 Vel, +1 Dano e +1 Mov a uma manobra especial de Espada que não gaste FdV" },
	"Gatotsu": { Tec: "Espada", Vel: 2, Dano: 3, Mov: 2, FdV: 1, Vant: [], PR: [{ "Espada": 5 }, { "Esportes": 3 }, "Hirazuki", "Jump", "Zen No Mind"], PP: [{ "Kenjutsu": 5 }], Sis: "Revele a carta do Hirazuki antes das velocidades, indicando o alvo; anuncie a forma ao atacar. Ishiki (padrão, valores da tabela): investida em linha reta, pode atravessar o hex do alvo. Nishiki: +2/+3/+0, Aérea, esquiva de projétil como Jump, não afeta alvo no ar. Sanshiki: +1/+3/-2, Aérea, esquiva de projétil, interrompe e só acerta Aérea, KD. Zeroshiki: +3/+5/Dois" },
	"Dashing Blade": { Tec: "Espada/Lança/Machado/Faca/Garra", Vel: -1, Dano: 1, Mov: 2, FdV: 1, Vant: ["Move Depois"], PR: [{ "Arma Branca com Lâmina": 2 }, { "Esportes": 2 }], PP: [{ "Maculelê": 2 }, { "Ninjitsu": 2 }, { "Ninjitsu Espanhol": 2 }, { "Bukijutsu": 2 }, { "Outros": 3 }], Sis: "Linha reta; +1 de dano por hex percorrido antes de chegar ao hex do alvo; deve entrar no hex do alvo ou atravessá-lo para causar dano; pode completar o movimento após o dano" },
	"Dashing Blade Uppercut": { Tec: "Bastão/Lança/Espada/Machado/Faca/Garra/Mangual", Vel: -1, Dano: 3, Mov: 1, FdV: 1, Vant: ["Anti-Aérea"], PR: [{ "Arma Branca": 4 }, { "Esportes": 1 }, "Power Uppercut"], PP: [{ "Maculelê": 3 }, { "Sojutsu": 3 }, { "Kenjutsu": 3 }, { "Ninjitsu Espanhol": 3 }], Sis: "KD vs. Aérea" },
	"Weapon Defense": { Tec: "Bloqueio", Vel: 4, Abs: 2, Vant: ["Impede KD", "Absorção", "Mais Velocidade"], PR: [{ "Bloqueio": 2 }], PP: [{ "Aikidô": 1 }, { "Outros": 1 }], Sis: "Aparar (armado) ou Bloqueio (desarmado) com ABS+4 vs. a técnica de arma branca escolhida; sem bônus vs. outras armas; -2 vs. ataque desarmado ou à distância; Apresamento ignora a defesa; evita Knockdown; +2 de Velocidade no turno seguinte" },
	"Deflecting Weapon": { Tec: "Bastão/Lança/Espada/Machado/Faca/Mangual", Vel: 2, Dano: 0, Vant: ["Contra Ataque", "Absorção", "Mais Velocidade"], PR: [{ "Bloqueio": 3 }, { "Arma Branca Corpo-a-Corpo": 3 }, { Manobra: "Weapon Defense", Obs: "com a mesma arma" }], PP: [{ "Kenjutsu": 1 }, { "Sojutsu": 1 }, { "Bojutsu": 1 }, { "Medieval Europeu": 1 }, { "Kalaripayt": 1 }, { "Maculelê": 2 }, { "Ninjitsu Espanhol": 2 }], Sis: "Bônus de BLOCK apenas para arma escolhida; Após a ABS faça um contra-ataque (vs. qualquer ataque)" },
	"Scuba Slash": { Tec: "Faca", Vel: 2, Dano: 1, Mov: 0, Vant: ["Knockdown"], Desv: ["Condição Rara"], Sis: "Corte de faca; exige equipamento de mergulho. Dano contra Destreza do alvo em vez do Vigor. Se acertar, teste resistido de DES contra DES: se vencer, KD e o cilindro de propulsão ou outro equipamento de mergulho do alvo fica arruinado." },
	"Blood Bite": { Tec: "Apresamento", Vel: -2, Dano: -1, Mov: "Um", Vant: ["Ignora Bloqueio", "Cura"], Sis: "Mordida; ignora Bloqueio; recupera 1 de Saúde por ponto de dano causado. Exclusiva de Rijndael." },
	"Constriction Snake": { Tec: "Foco", Vel: -2, Dano: 1, Mov: -2, Chi: 1, Alc: "Foco", Vant: ["Sustentado", "Atordoa"], PR: [{ "Foco": 2 }, { "Apresamento": 2 }, "Telekinesis"], PP: [{ "Paranormal": 3 }, { "Kabaddi": 3 }, { "Silat": 3 }, { "Ler Drit": 3 }, { "Baraqah": 3 }, { "Soul Power": 3 }, { "Outros": 5 }], Sis: "linha de visão; Apresamento Sustentado à distância (energia Chi aperta o alvo como uma cobra constritora), mantido por um número de turnos igual ao Foco; a vítima precisa passar num teste de Vigor todo turno para não ficar Dizzy por asfixia; se a linha de visão for obstruída, a energia se dissipa; +1 DAN no 1º turno e -1 nos demais; Chi só no primeiro turno." },
};

const armas = {
	"Arco Curto": { Tec: "Arco", Vel: 2, Dano: 1, Mov: 0, Alc: "Força+Arco", Estr: 2, Durab: 4, Sis: "Alc Máx 9" },
	"Arco Longo": { Tec: "Arco", Vel: 1, Dano: 2, Mov: 0, Alc: "Força+Arco", Estr: 2, Durab: 4, Sis: "Alc Máx 12" },
	"Yumi": { Tec: "Arco", Vel: 0, Dano: 4, Mov: "Nenhum", Alc: "Força+Arco", Estr: 2, Durab: 4, Sis: "Alc Máx 15" },
	"Besta Leve": { Tec: "Besta", Vel: 0, Dano: 1, Mov: "Nenhum", Alc: 9, Estr: 4, Durab: 6, Sis: "Pode ser disparada com uma mão, mas deve ser recarregada com as duas." },
	"Besta Pesada": { Tec: "Besta", Vel: -1, Dano: 2, Mov: "Nenhum", Alc: 12, Estr: 4, Durab: 8, Sis: "Não pode ser disparada com uma mão só, muito menos recarregada." },
	"Arpão": { Tec: "Arremesso", Vel: -1, Dano: 2, Mov: "Nenhum", Alc: 5, Sis: "Kunai com corrente (Arpão). Se causar 3 de dano, o oponente entra em choque, é puxado até o lutador e fica atordoado (Dizzy) no turno seguinte. Não pode ser usada com manobras especiais." },
	"Arpão de Mergulho": { Tec: "Arremesso", Vel: -1, Dano: 3, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Funciona como uma lança, mas só pode ser disparado pela arma dos Homens-Rã." },
	"Adaga Psíquica": { Tec: "Faca", Vel: 1, Dano: 1, Mov: 0, Sis: "Exclusiva de Decapre." },
	"Bagh Nakh": { Tec: "Faca", Passiva: true, Vel: 1, Dano: 1, Mov: 0, Estr: 5, Durab: 6, Sis: "" },
	"Balisong": { Tec: "Faca", Vel: 2, Dano: 1, Mov: 0, Estr: 4, Durab: 6, Sis: "Empunhadura: Uma Mão." },
	"Faca Borboleta": { Tec: "Faca", Vel: 2, Dano: 1, Mov: 0, Estr: 4, Durab: 6, Sis: "Empunhadura: Uma Mão." },
	"Bastão Longo": { Tec: "Bastão", Vel: 0, Dano: 2, Mov: 1, Estr: 2, Durab: 8, Sis: "Duas Mãos" },
	"Bastão Improvisado": { Tec: "Bastão", Vel: -1, Dano: 1, Mov: -1, Estr: 2, Durab: 4, Sis: "" },
	"Clava": { Tec: "Bastão", Vel: 1, Dano: 0, Mov: 0, Estr: 3, Durab: 6, Sis: "Pedaço de madeira resistente. Perto do fogo, vira uma Tocha." },
	"Clava Grande": { Tec: "Bastão", Vel: -1, Dano: 3, Mov: 0, Estr: 3, Durab: 8, Sis: "Clava enorme e pesada, às vezes cravejada de espinhos. Empunhadura: Duas Mãos." },
	"Bastão": { Tec: "Bastão", Vel: 1, Dano: 1, Mov: 1, Estr: 2, Durab: 8, Sis: "" },
	"Bastão Curto": { Tec: "Bastão", Vel: 1, Dano: 0, Mov: 1, Estr: 3, Durab: 8, Sis: "" },
	"Bastão Curto Reforçado": { Tec: "Bastão", Vel: 1, Dano: 1, Mov: 1, Estr: 4, Durab: 8, Sis: "" },
	"Tetsu-bo Longo": { Tec: "Bastão", Vel: 0, Dano: 3, Mov: 1, Estr: 4, Durab: 8, Sis: "Duas Mãos" },
	"Tetsu-bo Curto": { Tec: "Bastão", Vel: 1, Dano: 1, Mov: 1, Estr: 4, Durab: 8, Sis: "" },
	"Bazuca": { Tec: "Armas de Fogo", Vel: -4, Dano: "Doze", Mov: "-", Sis: "A explosão do míssil atinge todos dentro de uma área de 5 hex de raio. Recarregar uma bazuca requer um turno inteiro." },
	"Bo": { Tec: "Bastão", Vel: 0, Dano: 2, Mov: 1, Estr: 2, Durab: 8, Sis: "Duas Mãos" },
	"Bokken": { Tec: "Espada", Vel: 1, Dano: 3, Mov: 0, Estr: 2, Durab: 4, Sis: "" },
	"Bumerangue": { Tec: "Soco/Bastão", Vel: 2, Dano: 1, Mov: "Nenhum", Estr: 4, Durab: 6, Sis: "Bumerangue de lâmina afiada usado de perto, na mão. Empunhadura: Uma Mão." },
	"Bumerangue Arremessado": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força+Arremesso", Sis: "Volta ao dono, exceto em falha crítica" },
	"Bumerangue Afiado": { Tec: "Faca", Vel: 2, Dano: 1, Mov: "Nenhum", Estr: 4, Durab: 6, Sis: "Bumerangue de lâmina cortante usado de perto, na mão. Dano por Corte. Empunhadura: Uma Mão." },
	"Bumerangue Afiado Arremessado": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força+Arremesso", Sis: "Dano por Corte. Volta ao dono, exceto em falha crítica" },
	"Iô-Iô": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força", Sis: "Volta ao dono" },
	"Cassetete": { Tec: "Bastão", Vel: 1, Dano: 0, Mov: 1, Estr: 3, Durab: 8, Sis: "" },
	"Canivete": { Tec: "Faca", Vel: 2, Dano: 2, Mov: 0, Estr: 3, Durab: 4, Sis: "Empunhadura: Uma Mão." },
	"Chakram": { Tec: "Arremesso", Vel: 1, Dano: 1, Mov: -3, Alc: "Força+Arremesso", Sis: "Precisa ser buscado após arremessado." },
	"Guarda-Chuva": { Tec: "Arremesso", Vel: 1, Dano: 1, Mov: -3, Alc: "Força+Arremesso", Sis: "Precisa ser buscado após arremessado." },
	"Chapéu-Lâmina": { Tec: "Chapéu", Vel: 0, Dano: 2, Mov: 0, Estr: 4, Durab: 4 },
	"Chapéu Arremessado": { Tec: "Arremesso", Vel: 0, Dano: 2, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Precisa ser buscado após arremessado." },
	"Carta de Baralho": { Tec: "Garra", Vel: 1, Dano: 1, Mov: 0, Sis: "Cartas de baralho afiadas. Empunhadura: Uma Mão." },
	"Carta Arremessada": { Tec: "Arremesso", Vel: 1, Dano: -2, Mov: 0, Alc: "Força+Arremesso", Sis: "1 hit por ponto em Arremesso" },
	"Cestus": { Tec: "Soco", Passiva: true, Vel: 0, Dano: 2, Mov: 0, Estr: 5, Durab: 6, BloqueioAbs: 1, Sis: "Deve ser usado com manobras de Soco. +1 ABS em Bloqueios." },
	"Chicote": { Tec: "Chicote", Vel: -1, Dano: 2, Mov: "Nenhum", Alc: 6, Estr: 3, Durab: 6 },
	"Escudo": { Tec: "Soco", Vel: 0, Dano: 0, Mov: -1, Escudo: true, Estr: 4, Durab: 10, Sis: "+3 ABS em Aparar, +2 ABS em manobras de Bloqueio. Empunhadura: Uma Mão." },
	"Escudo de Madeira": { Tec: "Soco", Vel: 0, Dano: 0, Mov: -1, Escudo: true, Estr: 4, Durab: 6, Sis: "+3 ABS em Aparar, +2 ABS em manobras de Bloqueio. Empunhadura: Uma Mão." },
	"Escudo de Couro": { Tec: "Soco", Vel: 0, Dano: 0, Mov: -1, Escudo: true, Estr: 4, Durab: 4, Sis: "+3 ABS em Aparar, +2 ABS em manobras de Bloqueio. Empunhadura: Uma Mão." },
	"Pingalim": { Tec: "Chicote", Vel: 0, Dano: 2, Mov: 0, Estr: 3, Durab: 4 },
	"Chicote de Aço": { Tec: "Chicote", Vel: -1, Dano: 3, Mov: "Nenhum", Alc: 3, Estr: 5, Durab: 6 },
	"Chicote Elétrico": { Tec: "Chicote", Vel: -1, Dano: 2, Mov: "Nenhum", Alc: 6, Sis: "Chicote com a ponta eletrificada; gastando 1 Chi, +1 de Dano (choque) no golpe." },
	"Cimitarra": { Tec: "Espada", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Variável" },
	"Corrente": { Tec: "Chicote", Vel: 0, Dano: 2, Mov: -2, Alc: 2, Estr: 5, Durab: 6 },
	"Pilar de Pedra": { Tec: "Machado", Vel: -2, Dano: 5, Mov: -2, Estr: 5, Durab: 10, Sis: "Pilar de pedra, como o de Wan Fu. Empunhadura: Duas Mãos." },
	"Bola de Ferro": { Tec: "Chicote", Vel: -2, Dano: 5, Mov: -2, Estr: 5, Durab: 10, Sis: "Bola de ferro de prisioneiro presa a uma corrente, como a de Chang Koehan. Empunhadura: Duas Mãos." },
	"Bola de Basquete": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força+Arremesso", Sis: "Projétil; volta à mão do dono, exceto em falha crítica ou se o oponente esquivar. Usada por Lucky Glauber." },
	"Escopeta": { Tec: "Armas de Fogo", Vel: 1, Dano: 2, Mov: "-", Sis: "2 Hits" },
	"Espada": { Tec: "Espada", Vel: -1, Dano: 4, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Variável" },
	"Gládio": { Tec: "Espada", Vel: 2, Dano: 2, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Espada Gancho": { Tec: "Espada", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "ver descrição" },
	"Espada Improvisada": { Tec: "Espada", Vel: -2, Dano: 3, Mov: -1, Estr: 3, Durab: 6, Sis: "" },
	"Espada Larga": { Tec: "Espada", Vel: -2, Dano: 4, Mov: -1, Estr: 4, Durab: 8, Sis: "Empunhadura: Duas Mãos." },
	"Faca": { Tec: "Faca", Vel: 2, Dano: 1, Mov: 0, Estr: 4, Durab: 6, Sis: "" },
	"Faca Arremessada": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força+Arremesso" },
	"Faca de Combate": { Tec: "Faca", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 6, Sis: "" },
	"Faca Improvisada": { Tec: "Faca", Vel: 2, Dano: 2, Mov: 0, Estr: 3, Durab: 6, Sis: "" },
	"Espada Borboleta": { Tec: "Espada", Vel: 0, Dano: 2, Mov: 0, Estr: 4, Durab: 6, Sis: "Empunhadura: Uma Mão." },
	"Ferramenta Grande": { Tec: "Bastão", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 10, Sis: "" },
	"Foice": { Tec: "Faca", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 6, Sis: "" },
	"Funda": { Tec: "Arremesso", Vel: -1, Dano: 0, Mov: "Nenhum", Alc: 5, Sis: "Lança pedras." },
	"Kama": { Tec: "Faca", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 6, Sis: "" },
	"Fuzil": { Tec: "Armas de Fogo", Vel: 0, Dano: 5, Mov: "-", Sis: "" },
	"Fuzil de Assalto": { Tec: "Armas de Fogo", Vel: 1, Dano: 6, Mov: "-", Sis: "" },
	"Garra": { Tec: "Garra", Passiva: true, Vel: 1, Dano: 1, Mov: 0, Estr: 5, Durab: 6, Sis: "Pode usar Apresamentos pois não restringe as mãos. Modificadores somam ao Tumbling Attack e outras manobras que aceitam garras." },
	"Katana": { Tec: "Espada", Vel: 1, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Variável" },
	"Katar": { Tec: "Faca", Vel: 2, Dano: 3, Mov: 0, Estr: 5, Durab: 6, Sis: "+1 ABS contra armas com lâmina ao bloquear." },
	"Krayfish Klaw": { Tec: "Soco", Passiva: true, Post: "neinhalt-sieger", Vel: -1, Dano: 2, Mov: 1, BloqueioAbs: 2, Sis: "Manopla mecânica exclusiva de Neinhalt Sieger. Deve ser usada com manobras de Soco. +2 ABS em Bloqueios." },
	"Kris": { Tec: "Faca", Vel: 2, Dano: 2, Mov: 0, Estr: 4, Durab: 8, Sis: "" },
	"Kunai Arremessada": { Tec: "Arremesso", Vel: 1, Dano: -1, Mov: -1, Alc: "Força+Arremesso", Sis: "1 Hit para cada 2 pontos em Arremesso (arredondado para baixo). Carrega cerca de 9, gastas após o arremesso. Nas manobras especiais, só uma kunai (manobra de um hit) ou o número de kunais que a manobra permite (2 hits, 3 hits etc.)." },
	"Kunai": { Tec: "Faca", Vel: 1, Dano: -1, Mov: -1, Estr: 4, Durab: 6 },
	"Kusari": { Tec: "Chicote", Vel: 0, Dano: 2, Mov: -1, Alc: 2, Estr: 5, Durab: 6, Sis: "Alcance: 2 hex" },
	"Kusarigama": { Tec: "Chicote", Vel: 0, Dano: 3, Mov: -2, Alc: 2, Estr: 5, Durab: 6, Sis: "Alcance: 2 hex" },
	"Lança": { Tec: "Lança", Vel: 0, Dano: 3, Mov: 1, Estr: 2, Durab: 8, Sis: "Empunhadura: Variável" },
	"Lança Arremessada": { Tec: "Arremesso", Vel: -1, Dano: 3, Mov: "Nenhum", Alc: "Força+Arremesso" },
	"Laser": { Tec: "Armas de Fogo", Vel: 2, Dano: "Cinco", Mov: "-", Sis: "Dano fixo agravado Agravado. Apresamento Sustentado (se causar dano), max 6 turnos" },
	"Leque": { Tec: "Leque", Vel: 0, Dano: 2, Mov: 0, Estr: 4, Durab: 4 },
	"Leque Arremessado": { Tec: "Arremesso", Vel: 0, Dano: 2, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Precisa ser buscado após arremessado." },
	"Leque de Aço": { Tec: "Leque", Vel: 0, Dano: 2, Mov: 1, Estr: 4, Durab: 4, Sis: "Armação de aço e pontas afiadas. Empunhadura: Uma Mão." },
	"Machadinha": { Tec: "Faca", Vel: 1, Dano: 2, Mov: 0, Estr: 4, Durab: 6, Sis: "" },
	"Machadinha Arremessada": { Tec: "Arremesso", Vel: 1, Dano: 2, Mov: 0, Alc: "Força+Arremesso", Sis: "Precisa ser buscada após arremessada." },
	"Machado Curto": { Tec: "Machado", Vel: 1, Dano: 2, Mov: 0, Estr: 4, Durab: 8, Sis: "" },
	"Paracelsus (Jealous Rage)": { Tec: "Machado", Vel: -1, Dano: 5, Mov: 0, Sis: "Machado de A.B.A no Jealous Rage (Artefato). Indestrutível. Empunhadura: Duas Mãos." },
	"Machado Grande": { Tec: "Machado", Vel: -1, Dano: 4, Mov: -1, Estr: 4, Durab: 10, Sis: "Empunhadura: Duas Mãos" },
	"Maça-Estrela": { Tec: "Chicote", Vel: -1, Dano: 2, Mov: "Nenhum", Alc: 2, Estr: 5, Durab: 10, Sis: "Alcance: 2 hex. A corrente estrangula como um Garrote no mesmo hex, usando também a outra mão." },
	"Martelo de Guerra": { Tec: "Machado", Vel: -1, Dano: 3, Mov: 0, Estr: 5, Durab: 10, Sis: "Empunhadura: Duas Mãos" },
	"Martelo Arremessado": { Tec: "Arremesso", Vel: -1, Dano: 4, Mov: "Nenhum", Alc: "Força" },
	"Naginata": { Tec: "Lança", Vel: 0, Dano: 4, Mov: 0, Estr: 3, Durab: 8, Sis: "Empunhadura: Duas Mãos" },
	"Naginata Arremessada": { Tec: "Arremesso", Vel: 0, Dano: 4, Mov: "Nenhum", Alc: "Força+Arremesso" },
	"Glaive": { Tec: "Lança", Vel: -1, Dano: 4, Mov: 0, Alc: 2, Estr: 3, Durab: 8, Sis: "Empunhadura: Duas Mãos" },
	"Alabarda": { Tec: "Lança", Vel: -1, Dano: 4, Mov: 0, Alc: 2, Estr: 3, Durab: 8, Sis: "Empunhadura: Duas Mãos" },
	"Navalha": { Tec: "Faca", Vel: 2, Dano: 2, Mov: 0, Estr: 3, Durab: 6, Sis: "" },
	"Ninjato": { Tec: "Espada", Vel: 1, Dano: 2, Mov: 1, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Kodachi": { Tec: "Espada", Vel: 1, Dano: 2, Mov: 1, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Espada Curta": { Tec: "Espada", Vel: 1, Dano: 2, Mov: 1, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Nunchaku": { Tec: "Mangual", Vel: 1, Dano: 2, Mov: 0, Estr: 4, Durab: 6, Sis: "Empunhadura: Uma Mão" },
	"Garrafa": { Tec: "Mangual", Vel: 1, Dano: 0, Mov: 0, Sis: "Empunhadura: Uma Mão. Cabaça presa a um cordão curto, como a de Chin Gentsai." },
	"Pata": { Tec: "Espada", Vel: -2, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "ver descrição" },
	"Molotov": { Tec: "Arremesso", Vel: 0, Dano: "Seis", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Raio de 3 hexes." },
	"Granada": { Tec: "Arremesso", Vel: 0, Dano: "Seis", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Raio de 3 hexes." },
	"Granada de Gelo": { Tec: "Arremesso", Vel: 0, Dano: "Seis", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Raio de 3 hexes. Igual Ice Blast." },
	"Flashbang": { Tec: "Arremesso", Vel: 0, Dano: "Nenhum", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Granada de luz (Estel Aguirre, Streets of Rage 4). Raio de 3 hexes. Não causa dano: quem estiver no raio fica Dizzy no turno seguinte se falhar num teste de Vigor (dif. 6). Uso único." },
	"Metsubishi": { Tec: "Arremesso", Vel: 0, Dano: "Nenhum", Mov: "Nenhum", Alc: "Um", Sis: "Pó/spray que cega. Alvo testa Vigor dif.8, se falhar fica Dizzy. Nos dois turnos seguintes, testa PER + Luta às Cegas para conseguir agir ou continua Dizzy." },
	"Tetsubishi": { Tec: "Arremesso", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Alc: "Um", Sis: "Estrepes jogados num hex adjacente: quem pisar perde 1 Saúde (sem teste) e mais 1 por turno até sentar ou deitar para removê-los. Depois de pisado, o hex fica livre." },
	"Estrepes": { Tec: "Arremesso", Vel: 2, Dano: "Nenhum", Mov: "Nenhum", Alc: "Um", Sis: "Estrepes jogados num hex adjacente: quem pisar perde 1 Saúde (sem teste) e mais 1 por turno até sentar ou deitar para removê-los. Depois de pisado, o hex fica livre." },
	"Spray de Pimenta": { Tec: "Arremesso", Vel: 0, Dano: "Nenhum", Mov: "Nenhum", Alc: "Um", Sis: "Pó/spray que cega. Alvo testa Vigor dif.8, se falhar fica Dizzy. Nos dois turnos seguintes, testa PER + Luta às Cegas para conseguir agir ou continua Dizzy." },
	"Bomba de Fumaça": { Tec: "Arremesso", Vel: 0, Dano: "Nenhum", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Raio de 3 hexes. Não causa dano: quem estiver no raio sofre os efeitos da Shrouded Moon contra os outros personagens, dentro e fora da área. Uso único." },
	"Frasco de Veneno": { Tec: "Arremesso", Vel: 0, Dano: 2, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Frasco que se quebra numa poça de veneno de 1 hex de raio. Como a Venom: quem for atingido perde 1 Saúde automática e tem -1 de Velocidade em cada um dos 2 turnos seguintes. Uso único." },
	"Frasco Elétrico": { Tec: "Arremesso", Vel: 0, Dano: 2, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Frasco que se quebra num choque de 1 hex de raio. Como a Flashbang: quem for atingido fica Dizzy no turno seguinte se falhar num teste de Vigor (dif. 6). Uso único." },
	"Pistola": { Tec: "Armas de Fogo", Vel: 2, Dano: 3, Mov: "-", Sis: "" },
	"Pistola de Choque": { Tec: "Armas de Fogo", Vel: 1, Dano: "Especial", Mov: "-", Alc: 5, Sis: "5 cargas. Dano 10 fixo. Sustentado Força 5. Ignora Bloqueio." },
	"Diapasão de Choque": { Tec: "Bastão", Vel: 1, Dano: "Especial", Mov: 0, Sis: "Exclusiva de Elick: diapasões ligados a um gerador caseiro. Corpo a corpo. 5 cargas. Dano 10 fixo. Sustentado Força 5. Ignora Bloqueio." },
	"Lança-Chamas": { Tec: "Armas de Fogo", Vel: -1, Dano: 3, Mov: "-", Alc: 3, Sis: "Jato de fogo em linha reta, como o Fire Strike: ocupa os 3 hexágonos durante o turno e o dano atinge qualquer um que esteja neles. Munição: 10. Recarregar o reservatório leva 1 minuto por munição." },
	"Pistola Pesada": { Tec: "Armas de Fogo", Vel: 2, Dano: 4, Mov: "-", Sis: "" },
	"Rapier": { Tec: "Espada", Vel: 2, Dano: 1, Mov: 1, Estr: 3, Durab: 6, Sis: "Empunhadura: Uma Mão." },
	"Sabre": { Tec: "Espada", Vel: 1, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "" },
	"Sabre de Esgrima": { Tec: "Espada", Vel: 1, Dano: 1, Mov: 1, Estr: 3, Durab: 6, BloqueioAbs: 1, Sis: "+1 ABS em Bloqueios." },
	"Sai": { Tec: "Faca", Vel: 1, Dano: 0, Mov: 0, Estr: 4, Durab: 8, Sis: "+1 ABS para Aparar e +2 para desarmar" },
	"Jitte": { Tec: "Bastão", Vel: 1, Dano: 0, Mov: 0, Estr: 2, Durab: 4, Sis: "+1 ABS para Aparar e +2 para desarmar" },
	"Sai Arremessada": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: 0, Alc: "Força+Arremesso" },
	"Shinai": { Tec: "Espada", Vel: 1, Dano: 3, Mov: 0, Estr: 2, Durab: 4, Sis: "" },
	"Shikomi-Zue": { Tec: "Bastão", Vel: 0, Dano: 1, Mov: 2, Estr: 2, Durab: 4, Sis: "Bengala com lâmina escondida; esta é a arma usada como bastão." },
	"Shikomi-Zue (Lâmina)": { Tec: "Lança", Vel: 1, Dano: 2, Mov: 1, Estr: 2, Durab: 4, Sis: "Bengala com a lâmina exposta." },
	"Shuriken": { Tec: "Arremesso", Vel: 2, Dano: -2, Mov: 0, Alc: "Força+Arremesso", Sis: "1 hit por ponto em Arremesso. Carrega de 12 a 18, gastas após o uso. Não pode ser usada com manobras especiais." },
	"Fukumibari": { Tec: "Arremesso", Vel: 2, Dano: -2, Mov: 0, Alc: "Vigor", Sis: "Agulha soprada, fácil de ocultar: atacante rola Destreza + Furtividade e vítima resiste com Percepção + Perspicácia, se falhar, não pode bloquear. Gasta após o uso. Não pode ser usada com manobras especiais." },
	"Shuko": { Tec: "Soco", Passiva: true, Vel: 0, Dano: 1, Mov: 0, Estr: 5, Durab: 6, Sis: "Deve ser usado com manobras de Soco." },
	"Soco Inglês": { Tec: "Soco", Passiva: true, Vel: 0, Dano: 1, Mov: 0, Estr: 5, Durab: 6, Sis: "Deve ser usado com manobras de Soco." },
	"Submetralhadora": { Tec: "Armas de Fogo", Vel: 2, Dano: "1/1", Mov: "-", Sis: "2 Hits" },
	"Tonfa": { Tec: "Bastão", Vel: 0, Dano: 1, Mov: 0, Estr: 3, Durab: 8, BloqueioAbs: 1, Sis: "+1 ABS ao bloquear." },
	"Bengala": { Tec: "Bastão", Vel: 0, Dano: 1, Mov: 0, Estr: 2, Durab: 4, Sis: "Empunhadura: Uma Mão." },
	"Tonfa de Ferro": { Tec: "Bastão", Vel: 0, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "" },
	"Wakizashi": { Tec: "Faca", Vel: 1, Dano: 2, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Garrote": { Tec: "Apresamento", Vel: -3, Dano: 4, Mov: "Nenhum", Sis: "Se o alvo do ataque é tomado de surpresa ou tomar mais de 5 dano no ataque inicial, ele é considerado em choque e não ABS nos ataques subsequentes ao Apresamento Sustentado!" },
	"Rede": { Tec: "Arremesso", Vel: -1, Dano: 0, Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Projétil, ignora Bloqueio, requer linha de visão. Não causa dano real, mas se tirar ao menos um sucesso no teste de dano, o oponente está Dizzy até que consiga um número de sucessos em teste de FOR igual ao dano causado, testando ao final de cada turno. Precisa ser buscada após arremessada. Não pode ser usada com manobras especiais." },
	"Wind Blade": { Tec: "Faca", Vel: 0, Dano: 2, Mov: 0 },
	//armas de Darkstalkers
	"Espingarda de Caça": { Tec: "Armas de Fogo", Vel: 1, Dano: 6, Mov: "-", Sis: "Rifle de caça de grosso calibre." },
	"Metralhadora Pequena": { Tec: "Armas de Fogo", Vel: 1, Dano: "4/4", Mov: "-", Sis: "Metralhadora de mão. 2 Hits (faz o teste de dano 2 vezes)." },
	"Metralhadora Grande": { Tec: "Armas de Fogo", Vel: -2, Dano: "4/4/4/4", Mov: "-", Sis: "4 Hits (faz o teste de dano 4 vezes). Empunhadura: Duas Mãos." },
	"Metralhadora Acoplada": { Tec: "Armas de Fogo", Vel: 1, Dano: "2/2/2/2", Mov: "-", Sis: "Metralhadora embutida no corpo (Fulgore). Precisa de um turno para armá-la. 4 Hits (faz o teste de dano 4 vezes)." },
	"Serra Elétrica": { Tec: "Serra Elétrica", Vel: -2, Dano: 5, Mov: -1, Estr: 4, Durab: 10, Sis: "Empunhadura: Duas Mãos." },
	"Engrenagens": { Tec: "Cibernético", Post: "ocha-maro", Vel: -2, Dano: 5, Mov: -1, Estr: 4, Durab: 10, Sis: "Engrenagens de ferro exclusivas de Ocha-Maro, parte do seu corpo mecânico; usadas também no lugar dos chutes." },
	"Tridente": { Tec: "Lança", Vel: 0, Dano: 2, Mov: 1, Alc: 2, Estr: 3, Durab: 8, Sis: "Empunhadura: Variável" },
	//armas de Cadillacs & Dinossauros
	"Espingarda": { Tec: "Armas de Fogo", Vel: 0, Dano: "4/4", Mov: "-", Sis: "Espingarda de dois canos. 2 Hits (faz o teste de dano 2 vezes). Distância: 18 hex + Destreza. Munição: 6." },
	"Uzi": { Tec: "Armas de Fogo", Vel: 2, Dano: 3, Mov: "-", Sis: "Metralhadora de mão automática, de disparo rápido. Distância: 48 hex + Destreza. Munição: 33." },
	"M-16": { Tec: "Armas de Fogo", Vel: 1, Dano: 4, Mov: "-", Sis: "Rifle de combate automático. Distância: 48 hex + Destreza. Munição: 43. Sem balas, pode ser usado como arma branca." },
	"Bomba de TNT": { Tec: "Arremesso", Vel: -6, Dano: "Nove", Mov: "Nenhum", Alc: "Força+Arremesso", Sis: "Banana de dinamite acesa: explode 1 turno depois de lançada. Raio de 6 hexes." },
	"Barril": { Tec: "Arremesso", Vel: 0, Dano: 2, Mov: "Nenhum", Sis: "Exige Força + Arremesso 8 para levantar; pode ser atirado a Força - 2 hexes. Empunhadura: Duas Mãos. Não pode ser usada com manobras especiais." },
	"Pedra": { Tec: "Arremesso", Vel: -2, Dano: 0, Mov: "Nenhum", Alc: "Força", Sis: "Projétil. Alcance e dano iguais à Força; só pode ser usada uma vez. Empunhadura: Uma Mão. Não pode ser usada com manobras especiais." },
	"Tocha": { Tec: "Bastão", Vel: 0, Dano: 1, Mov: 0, Estr: 2, Durab: 4, Sis: "Dano por fogo." },
	"Falcione": { Tec: "Espada", Vel: -1, Dano: 4, Mov: 0, Estr: 4, Durab: 8, Sis: "Espada de lâmina curva, extensa e afiada. Empunhadura: Uma Mão." },
	//armas de Guilty Gear
	"Furaiken": { Tec: "Espada", Vel: 2, Dano: 5, Mov: 0, Sis: "Espada mágica, o selo da eletricidade (Ky Kiske). Katana com +1 Velocidade e +2 Dano. Indestrutível. Empunhadura: Variável." },
	"Fuenken": { Tec: "Espada", Vel: 2, Dano: 5, Mov: 0, Sis: "Espada mágica, o selo do fogo (Sol Badguy). Katana com +1 Velocidade e +2 Dano. Virtualmente indestrutível. Empunhadura: Variável." },
	"Zanryutou": { Tec: "Espada", Vel: -1, Dano: 6, Mov: 0, Estr: 4, Durab: 10, Sis: "Espada gigantesca, maior que uma zanbatou (Kliff Undersn). Exige Força 5 e Espada 5. Empunhadura: Duas Mãos." },
	"Foice de Guerra": { Tec: "Lança", Vel: -1, Dano: 3, Mov: -1, Estr: 3, Durab: 8, Sis: "Empunhadura: Duas Mãos." },
	//armas de Samurai Shodown
	"Azagaia": { Tec: "Lança", Vel: 1, Dano: 2, Mov: 0, Estr: 2, Durab: 8, Sis: "Lança curta, arremessável. Empunhadura: Uma Mão." },
	"Azagaia Arremessada": { Tec: "Arremesso", Vel: 1, Dano: 2, Mov: 0, Alc: "Força+Arremesso", Sis: "Lança curta, arremessável. Empunhadura: Uma Mão." },
	"Baioneta": { Tec: "Lança", Vel: 0, Dano: 2, Mov: 0, Alc: 2, Estr: 4, Durab: 8, Sis: "Deve ser acoplada em um rifle. Alcance 2 hex. Empunhadura: Duas Mãos." },
	"Bisento": { Tec: "Lança", Vel: -1, Dano: 4, Mov: 0, Alc: 2, Estr: 3, Durab: 8, Sis: "Alcance 2 hex. Empunhadura: Duas Mãos." },
	"Jumonji Yari": { Tec: "Lança", Vel: 0, Dano: 2, Mov: 1, Alc: 2, Estr: 3, Durab: 8, Sis: "Alcance 2 hex. Empunhadura: Duas Mãos." },
	"Nagamaki": { Tec: "Lança", Vel: 0, Dano: 3, Mov: 1, Estr: 3, Durab: 8, Sis: "Empunhadura: Duas Mãos." },
	"Sodegarami": { Tec: "Lança", Vel: 0, Dano: 1, Mov: 1, Alc: 2, Estr: 3, Durab: 8, Sis: "Alcance 2 hex, imobiliza. Empunhadura: Duas Mãos." },
	"Sasumata": { Tec: "Lança", Vel: 0, Dano: 1, Mov: 1, Alc: 2, Estr: 3, Durab: 8, Sis: "Alcance 2 hex, imobiliza. Empunhadura: Duas Mãos." },
	"Nodachi": { Tec: "Espada", Vel: 0, Dano: 4, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Duas Mãos." },
	"Zanbatou": { Tec: "Espada", Vel: -2, Dano: 5, Mov: 0, Estr: 4, Durab: 10, Sis: "Alcance 2 hex, Força mínima 4. Empunhadura: Duas Mãos." },
	"Espada Serra": { Tec: "Espada", Vel: 0, Dano: 3, Mov: -1, Estr: 4, Durab: 10, Sis: "+1 dado para Desarmar. Empunhadura: Duas Mãos." },
	"Facão": { Tec: "Faca", Vel: -1, Dano: 3, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Faca Crescente": { Tec: "Faca", Vel: 2, Dano: 1, Mov: 0, Estr: 4, Durab: 6, Sis: "+1 ABS em Aparar. Empunhadura: Uma Mão." },
	"Kukri": { Tec: "Faca", Vel: 2, Dano: 2, Mov: 0, Estr: 4, Durab: 8, Sis: "Empunhadura: Uma Mão." },
	"Cutelo": { Tec: "Machado", Vel: 0, Dano: 2, Mov: 0, Estr: 4, Durab: 6, Sis: "Empunhadura: Uma Mão." },
	"Escudo Pesado": { Tec: "Soco", Vel: -1, Dano: 1, Mov: -1, Escudo: true, Estr: 4, Durab: 10, Sis: "+3 ABS em Aparar, +2 ABS em manobras de Bloqueio. Empunhadura: Uma Mão." },
	"Maça de Combate": { Tec: "Machado", Vel: 0, Dano: 3, Mov: 0, Estr: 5, Durab: 10, Sis: "Empunhadura: Variável." },
	"Marreta": { Tec: "Machado", Vel: -1, Dano: 4, Mov: 0, Estr: 5, Durab: 10, Sis: "Empunhadura: Duas Mãos." },
	"Martelo Comum": { Tec: "Machado", Vel: 0, Dano: 1, Mov: 0, Estr: 5, Durab: 10, Sis: "Empunhadura: Uma Mão." },
	"Macuahuitl": { Tec: "Bastão", Vel: 0, Dano: 3, Mov: -1, Estr: 3, Durab: 6, Sis: "Clava com lâminas de obsidiana. Empunhadura: Duas Mãos." },
	"Mangual": { Tec: "Mangual", Vel: 0, Dano: 3, Mov: -1, Estr: 4, Durab: 8, Sis: "Empunhadura: Variável." },
	"San Tien Kwan": { Tec: "Mangual", Vel: -1, Dano: 3, Mov: 1, Estr: 4, Durab: 8, Sis: "+1 ABS em Aparar. Empunhadura: Duas Mãos." },
	"Kawanaga": { Tec: "Chicote", Vel: 0, Dano: 2, Mov: -2, Alc: 4, Estr: 5, Durab: 6, Sis: "Alcance: 4 hex. Empunhadura: Duas Mãos." },
	"Martelo Meteoro": { Tec: "Chicote", Vel: 1, Dano: 3, Mov: -2, Alc: 4, Sis: "Alcance: 4 hex (mínimo 2). Empunhadura: Uma Mão." },
	"Boleadeira": { Tec: "Arremesso", Vel: -1, Dano: 0, Mov: -1, Alc: "Força+Arremesso+5", Sis: "Alc Máx 20. Projétil, ignora Bloqueio. Não causa dano real, mas se tirar ao menos um sucesso no teste de dano, o oponente está Dizzy até que consiga um número de sucessos em teste de FOR igual ao dano causado, testando ao final de cada turno. Enrola o alvo e permite apresar à distância, como a Rede. Empunhadura: Uma Mão. Precisa ser buscada após arremessada. Não pode ser usada com manobras especiais." },
	"Zarabatana": { Tec: "Arremesso", Vel: 0, Dano: 0, Mov: -1, Alc: "Força+Arremesso", Estr: 2, Durab: 4, Sis: "Fukiya: tubo de madeira que sopra dardos ou pelotas de barro envenenados. Arma furtiva. Empunhadura: Duas Mãos. Carrega até 10 dardos, perdidos após o uso." },
};

//Armaduras e escudos (post armaduras-e-escudos, regra opcional): vão no campo Armas da ficha, com as armas. Os escudos ficam em armas
//(Escudo: true) e as armaduras aqui. Os modificadores de Vel e Mov da armadura e do escudo são penalidades em TODAS as manobras do
//lutador (básicas, especiais, armas), e as penalidades de armaduras e escudos se somam (penalidadesEquipamento); a tabela mostra
//esses valores em vermelho. Abs: bônus de Absorção somado ao Vigor contra todos os ataques (mesmo sem se defender); AbsContra:
//bônus que só valem contra alguns ataques (Colete, Uniforme Tático). Com escudo, só as básicas MANOBRAS_ESCUDO (e Movimento),
//+2 ABS nas manobras de Bloqueio e nenhuma arma de duas mãos (erroEscudoDuasMaos)
const armaduras = {
	"Colete à Prova de Balas": { Vel: -1, Mov: 0, Abs: 0, AbsContra: { "Armas de Fogo, Garras e Facas": 1 }, Sis: "Colete de kevlar que protege o tronco." },
	"Uniforme Tático Completo": { Vel: -1, Mov: -1, Abs: 0, AbsContra: { "Armas de Fogo, Garras e Facas": 2, "Espadas, Machados e Lanças": 1 }, Sis: "Colete, capacete, botas e mais (SWAT e Forças Especiais)." },
	"Tatami": { Vel: -1, Mov: 0, Abs: 1, Sis: "Armadura leve de infantaria (ashigaru), de couro, fibras de bambu e tecidos dobrados; equivale ao couro simples ou com rebites." },
	"Armadura de Hannya": { Vel: 0, Mov: 0, Abs: 1, Sis: "Armadura do tipo Tatami de Bishamon, Artefato com Arma ou Armadura Mágica (+1 Vel, que anula o -1 Vel da Tatami), Indestrutível e Amaldiçoado." },
	"Kikko": { Vel: -1, Mov: -1, Abs: 2, Sis: "Armadura média (brigandina), de couro e tecido reforçados com pequenas peças duras; equivale à cota de malha leve." },
	"Karuta": { Vel: -1, Mov: -2, Abs: 3, Sis: "Armadura pesada (o-yoroi) de nobres e da cavalaria, com placas de metal; equivale à cota de malha pesada." },
	"Armadura Completa de Placas": { Vel: -2, Mov: -2, Abs: 4, Sis: "Placas metálicas articuladas sobre cota de malha e couro, de cavaleiros e nobres." },
};

//manobras básicas com escudo ("Escudo Strike", "Escudo Aparar"); Movimento continua como a básica desarmada e nenhuma outra básica usa o escudo
const MANOBRAS_ESCUDO = {
	"Strike": { Tec: "Soco", Vel: 0, Dano: 0, Mov: "Nenhum", Sis: "Básica com escudo" },
	"Aparar": { Tec: "Bloqueio", Vel: 4, Mov: "Nenhum", Vant: ["Impede KD", "Absorção", "Mais Velocidade"], Sis: "Básica com escudo. Interrupção. +2 Vel próx. turno. Impede KD." },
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

//links da coluna Especial no texto em inglês: uma passada só, para não trocar palavras dentro dos links já criados
const LINKS_SISTEMA_EN = [["Strength", "forca", "STR"], ["Dexterity", "destreza", "DEX"], ["Stamina", "vigor", "STA"], ["Charisma", "carisma", "CHA"],
	["Manipulation", "manipulacao", "MAN"], ["Perception", "percepcao", "PER"], ["Intelligence", "inteligencia", "INT"], ["Wits", "raciocinio", "WIT"],
	["Athletics", "esportes"], ["Focus", "foco"], ["KD", "knockdown"], ["Aerial", "manobra-aerea"], ["Crouching", "manobra-de-agachamento"],
	["Sustained Hold", "apresamento-sustentado"], ["Animal Hybrid Basic", "hibrido-animal#manobras-basicas"], ["Basic", "manobras-basicas"],
	["Soak", "absorcao"], ["Dizzy", "dizzy"], ["Projectile", "manobra-de-projetil"], ["Aggravated Damage", "dano-agravado"], ["Jump", "jump"],
	["Chi", "chi"], ["Line of Sight", "linha-de-visao"]];

function estilizaSistemaEn(sistema) {
	const usados = new Set();
	const re = new RegExp("\\b(" + LINKS_SISTEMA_EN.map(l => l[0]).join("|") + ")\\b", "gi");
	return sistema.replace(re, (texto) => {
		const link = LINKS_SISTEMA_EN.find(l => l[0].toLowerCase() === texto.toLowerCase());
		if (usados.has(link[0])) return texto;//só a primeira ocorrência de cada um, como em português
		usados.add(link[0]);
		return `<a href='/post/${link[1]}' target='_blank'>${link[2] || texto}</a>`;
	});
}

function estilizaSistema(sistema) {
	if (!sistema) return "";
	if (emIngles()) return estilizaSistemaEn(sistema);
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

//Artefatos (post artefato): cada item é um antecedente "Artefato (<nome do item>)" e as manobras que ele dá
//ficam no campo Artefatos da ficha, { "<nome do item>": "Manobra, Manobra" }. Manobra só do item (fora de ManobrasEspeciais)
//usa no lugar do Foco (ou da técnica da manobra, nos ataques de Chi de outra técnica) o maior entre o custo pago por ela no item
//e a técnica do lutador (npcComArtefato), e não conta no PC nem no XP;
//manobra que o lutador também aprendeu (está em ManobrasEspeciais) usa os valores dele, com +1 de dano enquanto porta o item.
function artefatosDoNpc(npc) {
	const itens = [];
	(npc.Antecedentes || []).forEach(an => {
		const m = /^Artefato(?:\s*\((.*)\))?$/.exec((an.Nome || "").trim());
		if (!m) return;
		const nome = (m[1] || "").trim();
		const lista = (npc.Artefatos && npc.Artefatos[nome]) || "";
		itens.push({ Nome: nome, Nivel: Number(an.Valor) || 0, Manobras: (lista + "").split(/[,;]/).map(normalizarNomeManobra).filter(Boolean) });
	});
	return itens;
}

//artefato que dá a manobra (ou undefined)
function artefatoDaManobra(npc, nome) {
	nome = normalizarNomeManobra(nome);
	return artefatosDoNpc(npc).find(i => i.Manobras.includes(nome));
}

//manobras aprendidas (ManobrasEspeciais)
function manobrasAprendidas(npc) {
	return (npc.ManobrasEspeciais || "").split(/[,;]/).map(m => m.trim()).filter(Boolean);
}

//manobras que só o Artefato dá (não estão em ManobrasEspeciais)
function manobrasSoDoArtefato(npc) {
	const aprendidas = manobrasAprendidas(npc).map(normalizarNomeManobra);
	const lista = [];
	artefatosDoNpc(npc).forEach(i => i.Manobras.forEach(m => { if (!aprendidas.includes(m) && !lista.includes(m)) lista.push(m); }));
	return lista;
}

//soma dos níveis de Artefato (cada ponto vale 1 PC, independente do efeito)
function nivelTotalArtefatos(npc) {
	return artefatosDoNpc(npc).reduce((total, i) => total + i.Nivel, 0);
}

//menor custo em Pontos de Poder de uma manobra (campo PP), o que a vantagem Manobra Especial paga por ela; undefined se não tiver PP
function menorCustoPP(nome) {
	const m = manobras[nome];
	const custos = ((m && m.PP) || []).flatMap(pp => Object.values(pp)).filter(c => typeof c === "number");
	return custos.length ? Math.min(...custos) : undefined;
}

//Pontos de Poder que o item pagou pela manobra: o menor custo dela; sem PP (ex.: Dark Spark), o que sobra do nível do item
//depois das outras manobras dele
function custoManobraNoArtefato(item, nome) {
	const custo = menorCustoPP(nome);
	if (custo !== undefined) return custo;
	const outras = item.Manobras.filter(m => m !== nome).reduce((t, m) => t + (menorCustoPP(m) || 0), 0);
	return Math.max(0, item.Nivel - outras);
}

//cópia do lutador para calcular uma manobra só do item (post artefato): no lugar do Foco (ou da técnica da manobra, se
//não for de Foco nem de arma) entra o MAIOR entre o custo pago pela manobra no item (custoManobraNoArtefato) e a técnica do próprio
//lutador (no Foco, o focoEfetivo, com Cibernético e Criatura Sobrenatural). Não é o nível total do item: item com várias
//manobras teria cada uma calculada com a soma dos custos de todas.
function npcComArtefato(npc, manobra, item) {
	const custo = custoManobraNoArtefato(item, normalizarNomeManobra(manobra.Nome || ""));
	const foco = Math.max(custo, focoEfetivo(npc));
	const copia = Object.assign({}, npc, { Foco: foco, "Cibernético": 0, "Criatura Sobrenatural": 0, Elemental: 0 });
	const tecnica = manobra.Tec;
	//Dark Spark tem fórmula própria: o 2º dano usa o custo no item (ou o Cibernético do lutador, se maior) e mantém Força + Apresamento no 1º
	if (manobra.Nome === "Dark Spark") copia.NivelArtefato = Math.max(custo, npc["Cibernético"] || 0);
	else if (tecnica && tecnica !== "Foco" && tecnica.indexOf("/") === -1 && typeof npc[tecnica] === "number") copia[tecnica] = Math.max(custo, npc[tecnica]);
	return copia;
}

//soma +1 a cada valor numérico do dano (ex.: "8/9" vira "9/10"); "-" e "Esp." ficam como estão
function somaDano(dano, bonus) {
	if (typeof dano === "number") return dano + bonus;
	return (dano + "").replace(/^(ABS)?(\d+)/, (m, abs, n) => (abs || "") + (parseInt(n) + bonus)).replace(/\/(\d+)/g, (m, n) => "/" + (parseInt(n) + bonus));
}

//manobra básica de Híbrido Animal (Claw, Bite, Horn, Tail Slash, Wing Slash, Tongue Slap/Hold/Disarm...)? Identificada pelo Sis.
//Criaturas Sobrenaturais de nível 3 ou mais têm acesso a elas (post criatura-sobrenatural), com o dano pelo antecedente Criatura Sobrenatural (ver prepareNpc)
function isBasicaHibrido(nomeManobra) {
	const m = manobras[nomeManobra];
	return !!m && String(m.Sis || "").startsWith("Básica de Híbrido Animal");
}

//valor de uma característica usada no alcance; Foco é substituído pelo Cibernético ou pela Criatura Sobrenatural, quando são maiores (focoEfetivo)
function valorAlcance(npc, nome) {
	nome = nome.trim();
	if (nome === "Foco") return focoEfetivo(npc);
	return parseInt(npc[nome]) || 0;
}

//manobra especial que usa uma arma de disparo ou de arremesso (técnica Arco, Besta ou Arremesso): devolve a arma usada, senão undefined.
//Com mais de uma técnica possível na manobra, vale a arma da regra normal de desempate (usoArmadoManobra nas mistas, buscarArma nas armadas)
const TECNICAS_ARMAS_DISTANCIA = ["Arco", "Arquearia", "Besta", "Arremesso"];

function armaDistanciaManobra(npc, manobra) {
	if (typeof manobra.Tec !== "string" || /^Básica/.test(manobra.Sis || "")) return undefined;//só manobras especiais; as básicas seguem as regras normais
	//só praticantes de Kyujutsu usam manobras especiais com armas de distância (post armas-brancas-de-combate-a-distancia)
	if (!/Kyujutsu/i.test(npc.Estilo || "")) return undefined;
	const tecnicas = manobra.Tec.split("/").map(t => t.trim());
	if (!tecnicas.some(t => TECNICAS_ARMAS_DISTANCIA.includes(t))) return undefined;

	let arma;
	if (tecnicas.some(t => TECNICAS_DESARMADAS.includes(t))) {
		const uso = usoArmadoManobra(npc, manobra);
		arma = uso && uso.arma;
	}
	else {
		arma = buscarArma(manobra.Tec, npc);
		if (!arma && tecnicas.length === 1) arma = ARMAS_ARRAY.find(a => a.Tec === manobra.Tec || a.Nome === manobra.Tec);//mesma arma de referência do dano
	}
	return arma && TECNICAS_ARMAS_DISTANCIA.includes(arma.Tec) ? arma : undefined;
}

//armas de distância que nunca podem ser usadas com manobras especiais (post armas-brancas-de-combate-a-distancia)
const ARMAS_DISTANCIA_SEM_ESPECIAIS = ["Shuriken", "Arpão", "Rede", "Boleadeira", "Barril", "Pedra"];

//motivo de a arma de distância usada pela manobra especial não valer, ou "" se vale: as de ARMAS_DISTANCIA_SEM_ESPECIAIS nunca valem,
//e armas de arremesso (exceto a Kunai) não servem a manobras de vários hits ("2 hits", "3 hits"); arcos, bestas e Kunai servem
function erroArmaDistanciaManobra(npc, manobra) {
	const arma = armaDistanciaManobra(npc, manobra);
	if (!arma) return "";
	const nome = arma.Nome || Object.keys(armas).find(k => armas[k] === arma) || arma.Tec;
	if (ARMAS_DISTANCIA_SEM_ESPECIAIS.includes(nome)) return L(`${nome} não pode ser usada com manobras especiais`, `${T(nome)} cannot be used with special maneuvers`);
	const varios = typeof manobra.Dano === "string" && manobra.Dano.indexOf("/") !== -1;
	if (varios && arma.Tec === "Arremesso" && !/^Kunai/.test(nome)) return L(`${nome} não pode ser usada com manobras de vários hits`, `${T(nome)} cannot be used with multiple hit maneuvers`);
	return "";
}

function calculaAlcance(npc, manobra) {
	if (manobra.Alc === null || manobra.Alc === undefined) return "";
	//manobra com Arco, Besta ou Arremesso: metade do alcance da arma, arredondado para baixo
	const armaDistancia = armaDistanciaManobra(npc, manobra);
	if (armaDistancia) {
		//o teto da arma também vale pela metade (já aplicado em calculaAlcanceArremesso antes de dividir)
		const alcanceArma = calculaAlcanceArremesso(npc, armaDistancia);
		if (typeof alcanceArma === "number" && !isNaN(alcanceArma)) return Math.floor(alcanceArma / 2);
	}
	if (valorFixoRegex.test(manobra.Alc)) return manobra.Alc;
	if (typeof manobra.Alc === "number") return manobra.Alc;
	if (manobra.Alc.indexOf("+") !== -1) {
		const split = manobra.Alc.split("+");
		return valorAlcance(npc, split[0]) + valorAlcance(npc, split[1]);
	}
	return valorAlcance(npc, manobra.Alc);
}

//teto de alcance da arma ("Alc Máx 12" no Sis); sem teto, Infinity
function tetoAlcanceArma(arma) {
	const m = /Alc Máx (\d+)/i.exec(arma.Sis || "");
	return m ? parseInt(m[1]) : Infinity;
}

//alcance da arma de disparo ou arremesso (soma das partes de Alc, ex.: "Força+Arremesso+5"), limitado ao teto da arma
function calculaAlcanceArremesso(npc, arma) {
	if (arma.Alc === null || arma.Alc === undefined) return "";
	if (valorFixoRegex.test(arma.Alc)) return arma.Alc;
	let alcance;
	if (typeof arma.Alc === "number") alcance = arma.Alc;
	else alcance = arma.Alc.split("+").reduce((total, parte) => {
		const p = parte.trim();
		return total + (/^\d+$/.test(p) ? parseInt(p) : parseInt(npc[p]));
	}, 0);
	return Math.min(alcance, tetoAlcanceArma(arma));
}

//técnicas de armas equivalentes (decisão do usuário em dez/2026): tanto faz ter uma ou outra, no dano das manobras e armas e
//nos pré-requisitos das manobras (ex.: Martelo 3 cumpre "Machado 3"); quem tem duas do mesmo grupo usa a maior
const tecnicasEquivalentes = [["Machado", "Martelo"], ["Bastão", "Mangual"], ["Arco", "Besta"], ["Chicote", "Corrente"], ["Faca", "Garra", "Leque"]];

function nomesTecnicaEquivalentes(nome) {
	return tecnicasEquivalentes.find(g => g.includes(nome)) || [nome];
}

//maior valor do lutador entre a técnica e as equivalentes (Novas Técnicas ou campo da ficha); sem nenhuma, vale 0
function valorTecnicaEquivalente(npc, nome) {
	return Math.max(0, ...nomesTecnicaEquivalentes(nome).map(n => Number(getCaracteristica(npc.NovasTecnicas || [], n) || npc[n]) || 0));
}

//valor da técnica usada por uma arma: técnica própria da ficha (ou equivalente) ou técnica básica (ex.: Soco); sem a técnica, vale 0
function tecnicaDaArma(npc, arma) {
	return valorTecnicaEquivalente(npc, arma.Tec || arma.Nome);
}

//Dark Spark aplica os modificadores do Garrote, se o lutador o portar
function modGarrote(npc, campo) {
	return npc.Armas && npc.Armas.indexOf("Garrote") !== -1 ? parseInt(armas["Garrote"][campo]) : 0;
}

//Tumbling Attack (Secrets of Shadoloo, citado para o uso de Vega): pode ser usado com armas leves com lâmina (Garra e Faca, inclusive as de
//técnica equivalente); os modificadores da arma (a de maior soma, entre as que o lutador porta) somam aos da manobra. Devolve { arma, nome, vel, dano, mov,
//danoJaSomado } ou undefined; danoJaSomado: o dano já usa a arma (técnica da arma maior ou igual à de Esportes, calculaDanoArma), então o Dano dela não soma de novo
function armaTumblingAttack(npc, manobra) {
	if (!manobra || manobra.Nome !== "Tumbling Attack" || !npc || !npc.Armas) return undefined;
	const uso = usoArmadoManobra(npc, manobra);
	let melhor;
	npc.Armas.forEach(n => {
		const nome = (n + "").trim();
		const arma = armas[nome];
		if (!arma || arma.Escudo || !["Garra", "Faca"].includes(arma.Tec)) return;
		if (uso && uso.arma !== arma) return;//usando outra arma na manobra (ex.: Espada): não soma a de lâmina leve
		const soma = (parseInt(arma.Vel) || 0) + (parseInt(arma.Dano) || 0) + (parseInt(arma.Mov) || 0);
		if (!melhor || soma > melhor.soma) melhor = { arma, nome, soma };
	});
	if (!melhor) return undefined;
	return {
		arma: melhor.arma, nome: melhor.nome,
		vel: parseInt(melhor.arma.Vel) || 0, dano: parseInt(melhor.arma.Dano) || 0, mov: parseInt(melhor.arma.Mov) || 0,
		danoJaSomado: !!uso
	};
}

//arma passiva de Soco (Soco Inglês, Shuko, Cestus...: campo Passiva das armas, técnica Soco) que o lutador porta: os modificadores dela somam às manobras de
//Soco, básicas (Jab, Strong, Fierce, Boxing Punches) e especiais. A de maior soma vale. Manobra mista (Soco ou arma branca) só recebe se for feita desarmada
//(usoArmadoManobra). Devolve { arma, nome, vel, dano, mov, danoJaSomado: false } ou undefined
function armaPassivaSoco(npc, manobra) {
	if (!manobra || !npc || !npc.Armas || typeof manobra.Tec !== "string") return undefined;
	const tecnicas = manobra.Tec.split("/").map(t => t.trim());
	if (!tecnicas.includes("Soco")) return undefined;
	if (tecnicas.length > 1) {
		if (usoArmadoManobra(npc, manobra)) return undefined;
	}
	let melhor;
	npc.Armas.forEach(n => {
		const nome = (n + "").trim();
		const arma = armas[nome];
		if (!arma || !arma.Passiva || arma.Tec !== "Soco") return;
		const soma = (parseInt(arma.Vel) || 0) + (parseInt(arma.Dano) || 0) + (parseInt(arma.Mov) || 0);
		if (!melhor || soma > melhor.soma) melhor = { arma, nome, soma };
	});
	if (!melhor) return undefined;
	return { arma: melhor.arma, nome: melhor.nome, vel: parseInt(melhor.arma.Vel) || 0, dano: parseInt(melhor.arma.Dano) || 0, mov: parseInt(melhor.arma.Mov) || 0, danoJaSomado: false };
}

//modificadores de arma que a tabela soma à manobra (e mostra em vermelho): Tumbling Attack com arma leve com lâmina ou manobra de Soco com arma passiva de Soco
function armaModificadoraManobra(npc, manobra) {
	return armaTumblingAttack(npc, manobra) || armaPassivaSoco(npc, manobra);
}

//soma o bônus a um dano numérico ou de vários hits ("1/1"); textos como "-", "Esp." e "ABS9" ficam como estão
function somaDanoHits(dano, bonus) {
	if (typeof dano === "number") return dano + bonus;
	if (typeof dano === "string" && /^-?\d+(\/-?\d+)+$/.test(dano)) return dano.split("/").map(d => parseInt(d) + bonus).join("/");
	return dano;
}

function calculaVelocidade(npc, manobra) {
	const tumbling = armaModificadoraManobra(npc, manobra);
	if (tumbling && typeof manobra.Vel === "number") return calculaVelocidadeBase(npc, manobra) + tumbling.vel;
	return calculaVelocidadeBase(npc, manobra);
}

function calculaVelocidadeBase(npc, manobra) {
	if (semModificador(manobra.Vel)) return "-";
	if (manobra.Nome === "Dark Spark") return npc.Destreza + parseInt(manobra.Vel) + modGarrote(npc, "Vel");
	if (manobra.Vel === null || manobra.Vel === undefined || manobra.Vel === "Especial" || manobra.Vel === "Esp.") return "Esp.";

	let modAtributo = 0;
	if (manobra.Tec === "Foco") {
		if (npc["Cibernético"] > 0)
			modAtributo = npc.Destreza > npc.Raciocinio ? npc.Destreza : npc.Raciocinio;
		else
			modAtributo = npc.Raciocinio;
	}
	else modAtributo = npc.Destreza;

	const modVel = parseInt(manobra.Vel);
	return modAtributo + modVel;
}

function calculaVelocidadeArmaFogo(npc, arma) {
	return npc.Raciocinio + parseInt(arma.Vel);
}

//Dano por extenso nas armas (explosivos: Granada "Seis", Bomba de TNT "Nove", Bazuca "Doze") é fixo: não soma Força nem técnica
const DANOS_FIXOS = { "Seis": 6, "Nove": 9, "Doze": 12 };

function calculaDanoArmaFogo(npc, arma) {
	if (arma.Dano === "Especial") return "Esp.";
	if (DANOS_FIXOS[arma.Dano]) return DANOS_FIXOS[arma.Dano];
	const modTecnica = tecnicaDaArma(npc, arma);

	//metralhadoras e outras armas de vários hits
	if (typeof arma.Dano === "string" && arma.Dano.indexOf("/") !== -1) {
		const modDanos = arma.Dano.split("/");
		return modDanos.map(d => modTecnica + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	return modTecnica + parseInt(arma.Dano);
}

function calculaVelocidadeArma(npc, arma, manobra) {
	return npc.Destreza + parseInt(manobra.Vel) + parseInt(arma.Vel);
}

function calculaVelocidadeArmaDistancia(npc, arma) {
	return npc.Destreza + parseInt(arma.Vel);
}

function calculaAlcanceArma(arma) {
	return parseInt(arma.Alc || 1);
}

//bônus de ABS da arma na Aparar, tirado do Sis ("+3 ABS em Aparar", "+1 ABS para Aparar"): Escudos, Sai, Faca Crescente...
function bonusAparar(arma) {
	const m = /\+(\d+) ABS (?:em|para) Aparar/i.exec(arma.Sis || "");
	return m ? parseInt(m[1]) : 0;
}

//Weapon Defense: qualquer lutador pode comprar (só Bloqueio 2); +4 contra a técnica de arma branca escolhida na compra, sem bônus contra
//as outras armas e -2 contra ataque desarmado ou à distância; contra Apresamento a defesa é ignorada. Armado, é o Aparar (Vigor + técnica da
//arma + bônus de Aparar da arma; o alvo é a técnica da maior arma dele: espadachim apara espadas com +4); desarmado, é o Bloqueio básico (Vigor + Bloqueio)
function absWeaponDefense(npc) {
	const distancia = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas", "Arco", "Arquearia", "Besta", "Arremesso"];
	let valores = (npc.Armas || []).map(n => ({ nome: (n + "").trim(), arma: armas[(n + "").trim()] }))
		.filter(a => a.arma && !a.arma.Escudo && !distancia.includes(a.arma.Tec))
		.map(a => {
			const tecnica = tecnicaDaArma(npc, a.arma);
			const abs = npc["Vigor"] + tecnica + bonusAparar(a.arma);
			return { nome: a.nome, tecnica, texto: `ABS${abs + 4} vs. ${a.arma.Tec}; ABS${abs} vs. outras armas; ABS${abs - 2} vs. desarmado` };
		});
	if (!valores.length) {
		const abs = npc["Vigor"] + npc["Bloqueio"];
		return `ABS${abs + 4} vs. arma escolhida; ABS${abs} vs. outras armas; ABS${abs - 2} vs. desarmado`;
	}
	//só a(s) arma(s) da maior técnica, a de proficiência do lutador (Whip: Chicote, não a Faca)
	const maior = Math.max(...valores.map(v => v.tecnica));
	valores = valores.filter(v => v.tecnica === maior);
	if (valores.length === 1) return valores[0].texto;
	return valores.map(v => `${v.nome}: ${v.texto}`).join("<br />");
}

function calculaDanoArma(npc, arma, manobra) {
	if (!arma || !manobra) return "-";
	const modTecnica = tecnicaDaArma(npc, arma);

	if (manobra.Nome === "Aparar") {
		return "ABS" + (npc["Vigor"] + tecnicaDaArma(npc, arma) + bonusAparar(arma));//Aparar absorve com Vigor + técnica da arma (sem Bloqueio)
	}

	if (manobra.Dano === undefined || arma.Dano === undefined || semModificador(manobra.Dano) || semModificador(arma.Dano)) return "-";
	if (DANOS_FIXOS[arma.Dano]) return DANOS_FIXOS[arma.Dano];

	//dano de manobras que dão vários hits
	if (typeof manobra.Dano === "string" && manobra.Dano.indexOf("/") !== -1) {
		const modDanos = manobra.Dano.split("/");
		return modDanos.map(d => npc.Forca + modTecnica + arma.Dano + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	return npc.Forca + modTecnica + arma.Dano + parseInt(manobra.Dano);
}

function calculaDanoArmaDistancia(npc, arma) {
	if (DANOS_FIXOS[arma.Dano]) return DANOS_FIXOS[arma.Dano];
	const modTecnica = tecnicaDaArma(npc, arma);
	return npc.Forca + modTecnica + arma.Dano;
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

	const equivalentes = nomesTecnicaEquivalentes(nomeTecnica);
	const armasPossiveis = ARMAS_ARRAY.filter(a => equivalentes.includes(a.Tec) || a.Nome === nomeTecnica);
	for (let i = 0; i < armasPossiveis.length; i++) {
		if (npc.Armas.find(a => a === armasPossiveis[i].Nome)) {
			return armasPossiveis[i];
		}
	}
}

//técnicas desarmadas: numa manobra que pode ser feita desarmada ou com arma branca (Tec com barra que inclui uma delas, ex.: Power Uppercut "Soco/Bastão/..."),
//o lutador usa a arma quando a técnica dela (ou uma equivalente) é maior ou igual à desarmada (no empate, a arma prevalece) e ele porta uma arma dessa técnica; senão usa a técnica desarmada
const TECNICAS_DESARMADAS = ["Soco", "Chute", "Apresamento", "Esportes", "Foco", "Bloqueio"];

//arma de duas mãos: empunhadura "Duas Mãos" no Sis; arma de técnica Lança é sempre de duas mãos, exceto a Azagaia/Lança Curta,
//de uma mão (decisão do usuário em dez/2026)
function armaDuasMaos(arma) {
	return (arma.Tec === "Lança" && arma.Nome !== "Azagaia" && arma !== armas["Azagaia"]) || /Duas Mãos/i.test(arma.Sis || "");
}

//{ tecnica, arma } da manobra mista (desarmada ou armada) para o lutador: tecnica é a técnica armada usada (ex.: "Faca"), mostrada na tabela ao lado do nome
//(ex.: "Power Uppercut (Faca)"); undefined se a manobra não for mista ou se o lutador a usar desarmado
function usoArmadoManobra(npc, manobra) {
	if (typeof manobra.Tec !== "string" || manobra.Tec.indexOf("/") === -1) return undefined;
	const tecnicas = manobra.Tec.split("/").map(t => t.trim());
	const desarmadas = tecnicas.filter(t => TECNICAS_DESARMADAS.includes(t));
	if (!desarmadas.length || !npc.Armas || !npc.Armas.length) return undefined;
	const maiorDesarmada = Math.max(...desarmadas.map(t => Number(npc[t]) || 0));
	let melhor;
	npc.Armas.forEach(nome => {
		const arma = armas[nome.trim()];
		if (!arma || arma.Escudo) return;
		if (manobra.UmaMao && armaDuasMaos(arma)) return;//manobra só com arma de uma mão (ex.: Monkey Grab Punch)
		const tecnica = tecnicas.find(t => !TECNICAS_DESARMADAS.includes(t) && (nomesTecnicaEquivalentes(t).includes(arma.Tec) || arma.Nome === t));
		if (!tecnica) return;
		const valor = tecnicaDaArma(npc, arma);
		if (valor >= maiorDesarmada && (!melhor || valor > melhor.valor)) melhor = { tecnica: arma.Tec || tecnica, arma, valor };
	});
	return melhor;
}

function calculaDano(npc, manobra) {
	const dano = calculaDanoBase(npc, manobra);
	const tumbling = armaModificadoraManobra(npc, manobra);
	if (tumbling && !tumbling.danoJaSomado) return somaDanoHits(dano, tumbling.dano);
	return dano;
}

function calculaDanoBase(npc, manobra) {

	if (manobra.Nome === "Bushin Musou Renge") {
		let maiorTecnica = npc["Soco"];
		if (npc["Chute"] > maiorTecnica) maiorTecnica = npc["Chute"];
		if (npc["Apresamento"] > maiorTecnica) maiorTecnica = npc["Apresamento"];
		const total = npc["Força"] + maiorTecnica + 4;
		return `${total}/${total}/${total}`;
	}

	if (manobra.Nome === "Baton Throw") {
		const arma = armas[npc.Armas[0]];
		return (npc["Força"] + npc["Apresamento"]) + 2 + arma.Dano;
	}

	if (manobra.Nome === "Air Baton Throw") {
		const arma = armas[npc.Armas[0]];
		return (npc["Força"] + npc["Apresamento"]) + 4 + arma.Dano;
	}

	//Triple Strike: dois hits de soco (ou da arma branca, se a técnica dela for maior ou igual ao Soco) e um chute com +1
	if (manobra.Nome === "Triple Strike") {
		const uso = usoArmadoManobra(npc, manobra);
		const danoSoco = uso ? npc["Força"] + uso.valor + uso.arma.Dano : npc["Força"] + npc["Soco"];
		return danoSoco + "/" + danoSoco + "/" + (npc["Força"] + npc["Chute"] + 1);
	}

	if (manobra.Nome === "Elemental Explosion")
		return (npc.Forca + npc.Esportes - 1) + "/" + (npc.Inteligencia + npc.Foco - 1);

	if (manobra.Nome === "Dark Spark")
		return (npc.Forca + npc.Apresamento + modGarrote(npc, "Dano")) + "/" + (npc.Inteligencia + (npc.NivelArtefato || npc["Cibernético"] || 0) + 3);

	if (manobra.Nome === "Elemental Rage")
		return npc.Inteligencia + npc.Apresamento + 3;

	if (manobra.Nome === "Tameshiwari")
		return (npc["Força"] + npc["Soco"]) * 2;

	//Cross Counter é Manobra de Bloqueio (ABS com Bloqueio -2) e depois contra-ataca com um soco
	if (manobra.Nome === "Cross Counter")
		return "ABS" + (npc["Vigor"] + npc["Bloqueio"] - 2) + " e " + (npc["Força"] + npc["Soco"] + parseInt(manobra.Dano));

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
		return npc.DuasArmas ? somaAbs(absWeaponDefense(npc), 1) : absWeaponDefense(npc);

	if (manobra.Nome === "Stone")
		return npc["Força"] + npc["Foco"];

	if (manobra.Nome === "Chi Push")
		return npc["Raciocínio"] + npc["Foco"] + 3;

	if (manobra.Dano === null || manobra.Dano === undefined || semModificador(manobra.Dano)) return "-";
	if (manobra.Dano === "Especial") return "Esp.";

	let modAtributo = 0;
	let modTecnica = undefined;
	if (manobra.Tec === "Foco" || manobra.Tec === "Cibernético" || manobra.Tec === "Cibernetico") {
		modAtributo = npc.Inteligencia;
		modTecnica = focoEfetivo(npc);
	}
	else modAtributo = npc.Forca;

	if (modTecnica === undefined)
		modTecnica = npc[manobra.Tec];

	//calculando dano de manobras com armas
	if (modTecnica === undefined) {
		if (manobra.Tec.indexOf("/") !== -1) {
			//manobra mista (desarmada ou com arma branca): arma se a técnica dela for maior ou igual à desarmada
			const tecnicasManobra = manobra.Tec.split("/").map(t => t.trim());
			if (tecnicasManobra.some(t => TECNICAS_DESARMADAS.includes(t))) {
				const uso = usoArmadoManobra(npc, manobra);
				if (uso) return calculaDanoArma(npc, uso.arma, manobra);
				//desarmado: a maior técnica desarmada, seguindo o cálculo normal (inclusive manobras de vários hits)
				modTecnica = Math.max(...tecnicasManobra.filter(t => TECNICAS_DESARMADAS.includes(t)).map(t => Number(npc[t]) || 0));
			}
			else {
				const arma = buscarArma(manobra.Tec, npc);
				if (arma) return calculaDanoArma(npc, arma, manobra);

				//técnicas alternativas sem arma (ex.: Bite com "Híbrido Animal/Mordida"): vale a maior que o personagem tiver
				const valores = manobra.Tec.split("/").map(t => npc[t.trim()]).filter(v => typeof v === "number");
				if (!valores.length) return "-";
				return modAtributo + Math.max(...valores) + parseInt(manobra.Dano);
			}
		}

		if (modTecnica === undefined) {
			const arma = ARMAS_ARRAY.find(a => a.Tec === manobra.Tec || a.Nome === manobra.Tec);
			if (!arma) return "-";

			return calculaDanoArma(npc, arma, manobra);
		}
	}

	//calculando dano de manobras de múltiplo impacto
	if (typeof manobra.Dano === "string" && manobra.Dano.indexOf("/") !== -1) {
		const modDanos = manobra.Dano.split("/");
		return modDanos.map(d => modAtributo + modTecnica + parseInt(d)).reduce((a, b) => a + "/" + b);
	}

	const modDano = parseInt(manobra.Dano);
	return modAtributo + modTecnica + modDano;
}

function calculaMovimentoArma(npc, arma, manobra) {
	if (manobra.Mov === null || manobra.Mov === undefined || semModificador(manobra.Mov) || arma.Mov === null || arma.Mov === undefined || semModificador(arma.Mov)) return "-";
	if (valorFixoRegex.test(manobra.Mov) || valorFixoRegex.test(arma.Mov)) return manobra.Mov;

	const modMov = parseInt(manobra.Mov);
	const movFinal = npc.Esportes + modMov + parseInt(arma.Mov);
	return movFinal > 0 ? movFinal : 0;
}

function calculaMovimentoArmaDistancia(npc, arma) {
	if (arma.Mov === null || arma.Mov === undefined || semModificador(arma.Mov)) return "-";
	const movFinal = npc.Esportes + parseInt(arma.Mov);
	return movFinal > 0 ? movFinal : 0;
}

//Mov "<Técnica>+N" ou "<Técnica>-N" (ex.: "Foco+2"): o movimento parte da técnica no lugar de Esportes
const baseMovRegex = /^(\p{L}+)\s*([+-]\s*\d+)$/u;

//valor de uma técnica usada no movimento; Cibernético, Elemental e Criatura Sobrenatural substituem o Foco quando são maiores
function valorMovimento(npc, nome) {
	const valor = valorAlcance(npc, nome);
	if (nome.trim() === "Foco") return Math.max(valor, npc["Elemental"] || 0);
	return valor;
}

function calculaMovimento(npc, manobra) {
	const mov = calculaMovimentoBase(npc, manobra);
	const tumbling = armaModificadoraManobra(npc, manobra);
	if (tumbling && typeof mov === "number") return Math.max(0, mov + tumbling.mov);
	return mov;
}

function calculaMovimentoBase(npc, manobra) {
	if (manobra.Mov === null || manobra.Mov === undefined || semModificador(manobra.Mov)) return "-";
	if (armaDistanciaManobra(npc, manobra)) return "-";//manobra com Arco, Besta ou Arremesso: movimento sempre Nenhum
	if (manobra.Mov === "Especial") return "Esp.";
	if (valorFixoRegex.test(manobra.Mov)) return manobra.Mov;
	if (typeof manobra.Mov === "string" && manobra.Mov.indexOf("/") !== -1)//ex.: "Um/-2"
		return manobra.Mov.split("/").map(mod => calculaMovimento(npc, { Mov: valorFixoRegex.test(mod) ? mod : parseInt(mod) })).join("/");

	const tecnica = /^\+(\p{L}+)$/u.exec(manobra.Mov);//ex.: "+Foco" (Esportes + Foco)
	if (tecnica && typeof npc[tecnica[1]] === "number")
		return npc.Esportes + valorMovimento(npc, tecnica[1]);

	const base = baseMovRegex.exec(manobra.Mov);//ex.: "Foco+2" (Foco no lugar de Esportes, + 2)
	if (base && typeof npc[base[1]] === "number") {
		const movBase = valorMovimento(npc, base[1]) + (parseInt(base[2].replace(/\s/g, "")) || 0);
		return movBase > 0 ? movBase : 0;
	}

	const modMov = parseInt(manobra.Mov);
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
//e os combos que usam qualquer uma delas. Manobras do Artefato não saem (o item as dá).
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
	//Criatura Sobrenatural 3+ vale como Híbrido Animal nas básicas (Bite, Claw...)
	if (chave === "Híbrido Animal") {
		const criatura = (npc.Antecedentes || []).find(a => (a.Nome || "").trim() === "Criatura Sobrenatural");
		if (criatura && Number(criatura.Valor) >= 3) return Number(criatura.Valor);
	}
	const campo = semAcentoBuff(chave).replace(/\s+/g, "");
	if (BUFF_TECNICAS.includes(campo) || BUFF_ATRIBUTOS.includes(campo) || typeof npc[campo] === "number") return Number(npc[campo]) || 0;
	const nova = (npc.NovasTecnicas || []).find(nt => nomesTecnicaEquivalentes(chave).includes(nt.Nome));
	if (nova) return valorTecnicaEquivalente(npc, chave);
	if (chave === "Arma Branca") return Math.max(0, ...(npc.NovasTecnicas || []).map(nt => Number(nt.Valor) || 0));
	//"Arma Branca Corpo-a-Corpo" (Weapon Defense): como "Arma Branca", sem as técnicas à distância (Arco, Besta, Arremesso, armas de fogo)
	if (chave === "Arma Branca Corpo-a-Corpo") return Math.max(0, ...(npc.NovasTecnicas || [])
		.filter(nt => !["Arco", "Besta", "Arremesso", "Arquearia", "Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"].includes(nt.Nome))
		.map(nt => Number(nt.Valor) || 0));
	//"Arma Branca de Uma Mão" (ex.: Monkey Grab Punch, Stomach Pump): a maior técnica entre as armas brancas de uma mão que o lutador porta;
	//Lança não vale, nem a Azagaia (quase todas as lanças são de duas mãos; decisão do usuário em dez/2026)
	if (chave === "Arma Branca de Uma Mão") return Math.max(0, ...(npc.Armas || []).map(n => armas[(n + "").trim()])
		.filter(a => a && !a.Escudo && !armaDuasMaos(a) && a.Tec !== "Lança" && !TECNICAS_DESARMADAS.includes(a.Tec)).map(a => tecnicaDaArma(npc, a)));
	//"Arma Branca com Lâmina" (ex.: Dashing Blade): a maior técnica de arma com lâmina (Espada, Faca, Lança, Machado e as equivalentes)
	if (chave === "Arma Branca com Lâmina") return Math.max(...["Espada", "Faca", "Lança", "Machado"].map(t => valorTecnicaEquivalente(npc, t)));
	//"Arma Branca de Corte ou Contusão" (Haymaker, Widowmaker): a maior técnica de arma que corta ou bate (sem as de perfuração e à distância)
	if (chave === "Arma Branca de Corte ou Contusão") return Math.max(...["Espada", "Faca", "Machado", "Bastão", "Chicote"].map(t => valorTecnicaEquivalente(npc, t)));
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
		return base === m[1] && (opcoes.includes("qualquer") || (n && (n[2].trim() === "Todos" || opcoes.includes(n[2].trim().toLowerCase()))));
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
//ManobrasEspeciais) que causam dano (Dano numérico ou multi-hit, como "1/1") e podem entrar em combo; pula combos que a ficha
//já tem e para quando acabam as manobras
function adicionaCombosBuff(npc, buff) {
	const existentes = (npc.Combos || "").split(/[,;]/).map(c => c.trim().toLowerCase()).filter(Boolean);
	const novos = [];
	for (const nome of manobrasAprendidas(npc)) {
		if (novos.length >= buff) break;
		const chave = chaveManobra(nome);
		const manobra = chave && manobras[chave];
		if (!manobra || manobra.Sis === "Básica") continue;
		const dano = manobra.Dano;
		if (!(typeof dano === "number" || /^-?\d+(\/-?\d+)+$/.test(String(dano)))) continue;
		if ((manobra.Desv || []).includes("Não entra em combo")) continue;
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
	const iniciais = (typeof chiFdVEstilos !== "undefined" && (chiFdVEstilos[String(npc.Estilo || "").trim()] || chiFdVEstilos[String(npc.Estilo || "").split("(")[0].trim()])) || { Chi: 0, FdV: 0 };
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
	const doArtefato = manobrasSoDoArtefato(npc).map(m => m.toLowerCase());
	const antes = manobrasAprendidas(original).map(m => m.toLowerCase()).concat(doArtefato);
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
				atuais = atuais.filter(a => a !== m.toLowerCase() || doArtefato.includes(a));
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
const antecedentesUnicos = ["Híbrido Animal", "Elemental", "Herança de Clã", "Cibernético", "Tarkatan", "Shokan", "Centaurian", "Paranormal", "Fúria Assassina", "Despertar", "Sub-Elemental", "Criatura Sobrenatural"];

function prepareNpc(npc) {
	//injetando atributos novos no objeto principal
	if (npc.NovasTecnicas) npc.NovasTecnicas.forEach((v, i, a) => npc[v.Nome] = v.Valor);
	//técnicas equivalentes (tecnicasEquivalentes): todas do grupo recebem a maior que o lutador tiver
	tecnicasEquivalentes.forEach(g => {
		const valor = Math.max(0, ...g.map(n => Number(npc[n]) || 0));
		if (valor > 0) g.forEach(n => npc[n] = valor);
	});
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
	if (npc["Herança do Clã"] > npc["Herança de Clã"]) npc["Herança de Clã"] = npc["Herança do Clã"];
	if (npc["Centaurean"] > npc["Centaurian"]) npc["Centaurian"] = npc["Centaurean"];
	//Vantagem Elemental (post artefato): campo ArtefatosElementais { "<nome do item>": "<elemento>" } da ficha; cada nível do
	//Artefato vale um nível de Elemental nas manobras (no PC o item continua valendo só 1 por ponto)
	Object.keys(npc.ArtefatosElementais || {}).forEach(nome => {
		const item = npc.Antecedentes.find(a => a.Nome === `Artefato (${nome})`);
		if (item) npc["Elemental"] = Math.max(Number(npc["Elemental"]) || 0, Number(item.Valor) || 0);
	});
	if (npc["Sub-Elemental"] > npc["Elemental"]) npc["Elemental"] = npc["Sub-Elemental"];

	//compensando antecedentes equivalentes
	if (npc["Tarkatan"]) npc["Híbrido Animal"] = npc["Tarkatan"];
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
	//Bloqueio e Movimento também exigem 1 ponto, em Bloqueio e em Esportes (post manobras-basicas)
	if (npc.Bloqueio > 0) basicas.push("Bloqueio");
	if (npc.Esportes > 0) basicas.push("Movimento");
	return basicas;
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
	return `<td class="especial-longa" title="${L("Clique para ver o texto completo", "Click to see the full text")}"><span class="especial-resumo">${resumo}</span><span class="especial-completo">${sistemaHtml}</span>${SETA_ESPECIAL}</td>`;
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
	const temTelekinesis = npc.ManobrasEspeciais.split(/[,;]/).concat(manobrasSoDoArtefato(npc)).some(m => normalizarNomeManobra(m) === "Telekinesis");
	if (!temTelekinesis) return "";

	telekinesis.Nome = "Telekinesis";
	const mental = Object.assign({}, npc, { Forca: npc.Inteligencia, "Força": npc.Inteligencia, Destreza: npc.Raciocinio });
	const armasDeFogo = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"];

	let html = "";
	npc.Armas.forEach((v) => {
		const arma = armas[v.trim()];
		if (!arma || armasDeFogo.includes(arma.Tec)) return;

		let dano;
		if (arma.Tec === "Arco" || arma.Tec === "Arquearia" || arma.Tec === "Besta")
			dano = mental.Destreza + tecnicaDaArma(npc, arma) + arma.Dano;
		else
			dano = calculaDanoArma(mental, arma, { Dano: 0 });

		html += `<tr><td>${T(v.trim())} ${GeraHtmlLink("Telekinesis")}</td>
			<td>${calculaVelocidade(npc, telekinesis)}</td>
			<td>${dano}</td>
			<td>${calculaMovimento(npc, telekinesis)}</td>
			<td>${npc.Foco}</td>
			<td>${telekinesis.Chi} Chi</td>
			${celulaEspecial(estilizaSistema(L("Projétil. A arma volta às mãos do dono ao final do turno, a menos que tenha uma falha crítica no teste de dano.", "Projectile. The weapon returns to the owner's hands at the end of the turn, unless there is a botch on the damage roll.") + (arma.Sis ? " " + TSis(arma.Sis) : "")))}</tr>`;
	});
	return html;
}

//Buffs e passivas (manobras que não consomem o turno: jogadas em conjunto com outra carta, como Toughskin e Psychokinetic Channeling,
//ou passivas, como Kippup e Breakfall) vão para a tabela própria (Buffs/Passivas, Custo, Efeito). Por padrão, são as manobras sem nenhum
//modificador numérico de Vel, Dano e Mov; o campo Buff (true/false) decide as exceções (Flight consome o turno: Buff: false)
function isBuffPassiva(manobra) {
	if (typeof manobra.Buff === "boolean") return manobra.Buff;
	const numerico = (v) => typeof v === "number" || /^\s*[+-]?\d/.test(v || "");
	return !numerico(manobra.Vel) && !numerico(manobra.Dano) && !numerico(manobra.Mov);
}

//Passiva para o PC (soma sempre, fora do limite de 10, sem as penalidades de dano e mesmo hex): as da tabela de Buffs/Passivas
//e as de PCPassiva: true, que continuam na tabela de manobras (Disengage, Grappling Defense)
function ehPassivaPC(manobra) {
	return !!manobra.PCPassiva || isBuffPassiva(manobra);
}

//quanto do PC soma sempre (fora do limite de 10): tudo nas passivas; com PCPassiva numérico (Grappling Defense: 2), só essa parte,
//e o resto disputa as 10 vagas
function parcelaPassivaPC(manobra, pc) {
	if (typeof manobra.PCPassiva === "number") return Math.min(manobra.PCPassiva, pc);
	return ehPassivaPC(manobra) ? pc : 0;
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

const MANOBRAS_COM_ARMAS = ["Jab", "Strong", "Fierce", "Berserk", "Aparar", "Desarmar"];

//nome da manobra com arma na tabela; no livro em inglês as de soco viram "Jab Strike", "Strong Strike" e "Fierce Strike"
function nomeManobraArma(nome) {
	const en = { "Jab": "Jab Strike", "Strong": "Strong Strike", "Fierce": "Fierce Strike", "Aparar": "Block", "Desarmar": "Disarm" };
	return L(nome, en[nome] || nome);
}

//Arcos e bestas também servem como armas brancas de combate corpo a corpo, usados como bastões improvisados:
//Vel -1, Dano +1, Mov -1, técnica Bastão (sem Bastão, a técnica vale 0 e o dano fica baixo). A tabela mostra,
//além da linha do disparo, as manobras básicas com arma ("Besta Pesada Jab"...) com esses modificadores
function armaCorpoACorpo() {
	return Object.assign({}, armas["Bastão Improvisado"], { Sis: L("Como bastão improvisado", "As an improvised staff") });
}

//Ficha com DuasArmas: true (luta com duas armas brancas corpo-a-corpo ao mesmo tempo; post armas-brancas, "Lutando com Duas Armas"):
//+1 ABS na defesa, em vermelho, na Aparar e na Weapon Defense; no Deflecting Weapon (a coluna Dano é do contra-ataque) vira aviso no Especial
function danoArmaNaTabela(npc, arma, manobra) {
	const dano = calculaDanoArma(npc, arma, manobra);
	return manobra.Nome === "Aparar" && npc.DuasArmas ? somaAbs(dano, 1) : dano;
}

function linhasManobrasComArma(npc, nomeArma, arma) {
	let html = "";
	MANOBRAS_COM_ARMAS.forEach((nomeManobra) => {
		const manobra = manobras[nomeManobra];
		manobra.Nome = nomeManobra;

		html += `<tr><td>${T(nomeArma)} ${nomeManobraArma(nomeManobra)}</td>
			<td>${calculaVelocidadeArma(npc, arma, manobra)}</td>
			<td>${danoArmaNaTabela(npc, arma, manobra)}</td>
			<td>${calculaMovimentoArma(npc, arma, manobra)}</td>
			<td>${nomeManobra === "Aparar" ? "" : calculaAlcanceArma(arma)}</td>
			<td>${manobra.FdV ? manobra.FdV + L(" FdV", " WP") : ""}</td>
			${celulaEspecial(estilizaSistema(TSis(manobra.Sis) + (arma.Sis ? ". " + TSis(arma.Sis) : "")))}</tr>`;
	});
	return html;
}

//linhas "Escudo Strike" e "Escudo Aparar" (MANOBRAS_ESCUDO): os modificadores de Vel e Mov do escudo não entram aqui, porque
//já vêm como penalidade de todas as manobras (aplicaPenalidadesTabela); o Dano do escudo entra no Strike e o bônus de Aparar no Aparar
function linhasManobrasComEscudo(npc, nomeEscudo, escudo) {
	let html = "";
	Object.keys(MANOBRAS_ESCUDO).forEach((nomeManobra) => {
		const manobra = MANOBRAS_ESCUDO[nomeManobra];
		const aparar = nomeManobra === "Aparar";
		const dano = aparar ? absVermelho("ABS" + (npc["Vigor"] + npc["Bloqueio"] + bonusAparar(escudo)))
			: npc["Força"] + npc["Soco"] + parseInt(escudo.Dano) + parseInt(manobra.Dano);
		html += `<tr><td><a href='/post/armaduras-e-escudos' target='_blank'>${T(nomeEscudo)}</a> ${nomeManobraArma(nomeManobra)}</td>
			<td>${npc.Destreza + parseInt(manobra.Vel)}</td>
			<td>${dano}</td>
			<td>-</td>
			<td>${aparar ? "" : calculaAlcanceArma(escudo)}</td>
			<td></td>
			${celulaEspecial(estilizaSistema(TSis(manobra.Sis) + (escudo.Sis ? ". " + TSis(escudo.Sis) : "")))}</tr>`;
	});
	return html;
}

function bonusBloqueioArmas(npc) {
	return Math.max(0, ...(npc.Armas || []).map(n => (armas[(n + "").trim()] || {}).BloqueioAbs || 0));
}

//escudo que não está sempre com o lutador (ex.: uma das formas da Arma Mutante de Asura) vai no campo ArmasAlternadas da ficha:
//fica só com as linhas próprias ("Escudo Strike"/"Escudo Aparar"), sem penalidades, sem +2 ABS nos Bloqueios e sem erro de duas mãos
function escudosDoNpc(npc) {
	const alternadas = npc.ArmasAlternadas || [];
	return (npc.Armas || []).map(n => (n + "").trim()).filter(n => armas[n] && armas[n].Escudo && !alternadas.includes(n));
}

function armadurasDoNpc(npc) {
	return (npc.Armas || []).map(n => (n + "").trim()).filter(n => armaduras[n]);
}

//soma das penalidades de Vel e Mov das armaduras e dos escudos do lutador (post armaduras-e-escudos)
function penalidadesEquipamento(npc) {
	const itens = armadurasDoNpc(npc).map(n => armaduras[n]).concat(escudosDoNpc(npc).map(n => armas[n]));
	return {
		vel: itens.reduce((t, i) => t + (parseInt(i.Vel) || 0), 0),
		mov: itens.reduce((t, i) => t + (parseInt(i.Mov) || 0), 0),
		abs: armadurasDoNpc(npc).reduce((t, n) => t + (armaduras[n].Abs || 0), 0)
	};
}

//arma de duas mãos não pode ser usada com escudo
function erroEscudoDuasMaos(npc) {
	if (!escudosDoNpc(npc).length) return "";
	const duasMaos = (npc.Armas || []).map(n => (n + "").trim()).filter(n => armas[n] && armaDuasMaos(armas[n]));
	return duasMaos.length ? `${duasMaos.map(T).join(", ")}: ${L("arma de duas mãos não pode ser usada com escudo!", "a two-handed weapon cannot be used with a shield!")}` : "";
}

//ABS com bônus de escudo, armadura ou arma: em vermelho, como a Vel e o Mov com penalidade
function absVermelho(texto) {
	return `<span style="color:red;" title="${L("Com o bônus de Absorção de armadura/escudo/arma", "With the Soak bonus from armor/shield/weapon")}">${texto}</span>`;
}

//soma o bônus nos valores de ABS de uma célula de Dano ("ABS9", "ABS13 ou 7", "ABS12 vs. Espada; ABS6 vs. outros", "ABS9 e 8")
//e deixa o texto em vermelho (a célula pode já estar em vermelho, com o bônus do escudo)
function somaAbs(texto, bonus) {
	const limpo = String(texto).replace(/<\/?span[^>]*>/g, "");
	if (!bonus || !/ABS\d/.test(limpo)) return texto;
	return absVermelho(limpo.replace(/ABS(\d+)(?: ou (\d+))?/g, (m, a, b) => "ABS" + (parseInt(a) + bonus) + (b !== undefined ? " ou " + (parseInt(b) + bonus) : "")));
}

function aplicaPenalidade(valor, mod, minimo, titulo = L("Com a penalidade de armadura/escudo", "With the armor/shield penalty")) {
	//valor já em vermelho (Tumbling Attack com arma): soma a penalidade ao número e mantém o vermelho
	const vermelho = /^<span style="color:red;"( title="[^"]*")>(-?\d+)<\/span>$/.exec(valor);
	if (vermelho) {
		const v = parseInt(vermelho[2]) + mod;
		return `<span style="color:red;"${vermelho[1]}>${minimo !== undefined && v < minimo ? minimo : v}</span>`;
	}
	let mudou = false;
	const novo = valor.split("/").map(p => {
		if (!/^\s*-?\d+\s*$/.test(p)) return p;
		mudou = true;
		const v = parseInt(p) + mod;
		return minimo !== undefined && v < minimo ? minimo : v;
	}).join("/");
	return mudou ? `<span style="color:red;" title="${titulo}">${novo}</span>` : valor;
}

//aplica nas linhas da tabela geral (7 colunas) as penalidades de Vel e Mov e o bônus de Absorção (Abs) das armaduras nas defesas;
//Vel e Mov com penalidade ficam em vermelho
function aplicaPenalidadesTabela(html, pen) {
	if (!pen.vel && !pen.mov && !pen.abs) return html;
	return html.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (linha, atributos, inner) => {
		const celulas = celulasDaLinha(inner);
		if (celulas.length !== 7) return linha;
		const ajusta = (i, fn) => {
			const m = /^(<td[^>]*>)([\s\S]*)(<\/td>)$/.exec(celulas[i]);
			if (m && m[2].trim()) celulas[i] = m[1] + fn(m[2].trim()) + m[3];
		};
		if (pen.vel) ajusta(1, v => aplicaPenalidade(v, pen.vel));
		if (pen.abs) ajusta(2, v => somaAbs(v, pen.abs));
		if (pen.mov) ajusta(3, v => aplicaPenalidade(v, pen.mov, 0));
		return `<tr${atributos}>${celulas.join("")}</tr>`;
	});
}

//aviso em vermelho, como o das armas passivas, do que a armadura já mudou na tabela geral
function avisoArmadura(a) {
	const partes = [];
	if (a.Abs) partes.push(L(`+${a.Abs} ABS já somado nas defesas`, `+${a.Abs} Soak already added to defenses`));
	const pen = [[a.Vel, "Vel"], [a.Mov, "Mov"]].filter(p => p[0]).map(p => `${p[0]} ${p[1]}`);
	if (pen.length) partes.push(L(`${pen.join(" e ")} já aplicado${pen.length > 1 ? "s" : ""} em vermelho nas manobras`, `${pen.join(" and ")} already applied in red to maneuvers`));
	return partes.join("; ") || L("Bônus situacionais não somados na tabela", "Situational bonuses not added in the table");
}

//linhas da tabela de Buffs/Passivas com os dados das armaduras e dos escudos do lutador
function linhasEquipamentoPassivas(npc) {
	const sinal = (n) => (n >= 0 ? "+" : "") + n;
	let html = "";
	armadurasDoNpc(npc).forEach(nome => {
		const a = armaduras[nome];
		const abs = [];
		if (a.Abs) abs.push(L(`+${a.Abs} ABS contra todos os ataques, mesmo sem se defender (VIG + ${a.Abs} = ABS${npc["Vigor"] + a.Abs})`, `+${a.Abs} Soak against all attacks, even without defending (STA + ${a.Abs} = Soak ${npc["Vigor"] + a.Abs})`));
		Object.keys(a.AbsContra || {}).forEach(contra => abs.push(L(`+${a.AbsContra[contra]} ABS contra ${contra}`, `+${a.AbsContra[contra]} Soak against ${T(contra)}`)));
		const efeito = L(`Armadura: ${abs.join("; ")}. ${sinal(a.Vel)} Vel e ${sinal(a.Mov)} Mov em todas as manobras. Os apresamentos sustentados podem ignorar a ABS da armadura. ${a.Sis}`,
			`Armor: ${abs.join("; ")}. ${sinal(a.Vel)} Speed and ${sinal(a.Mov)} Move on all maneuvers. Sustained Holds may ignore the armor's Soak. ${TSis(a.Sis)}`);
		html += `<tr class="equipamento"><td><a href='/post/armaduras-e-escudos' target='_blank'>${T(nome)}</a></td><td></td><td>${estilizaSistema(efeito)} <span class="aviso-tabela" style="color:red;">(${avisoArmadura(a)})</span></td></tr>\r\n`;
	});
	escudosDoNpc(npc).forEach(nome => {
		const e = armas[nome];
		const efeito = L(`Escudo: +${bonusAparar(e)} ABS em ${nome} Aparar e +2 ABS em manobras de Bloqueio. ${sinal(parseInt(e.Vel))} Vel e ${sinal(parseInt(e.Mov))} Mov em todas as manobras. Ocupa uma mão: sem armas ou golpes de duas mãos. Largá-lo é ação livre entre os turnos. Os apresamentos ignoram o escudo.`,
			`Shield: +${bonusAparar(e)} Soak on ${T(nome)} Block and +2 Soak on Block maneuvers. ${sinal(parseInt(e.Vel))} Speed and ${sinal(parseInt(e.Mov))} Move on all maneuvers. Occupies one hand: no two-handed weapons or blows. Dropping it is a free action between turns. Grabs ignore the shield.`);
		html += `<tr class="equipamento"><td><a href='/post/armaduras-e-escudos' target='_blank'>${T(nome)}</a></td><td></td><td>${estilizaSistema(efeito)} <span class="aviso-tabela" style="color:red;">(${L("ABS do escudo já somada e penalidades de Vel e Mov já aplicadas em vermelho na tabela", "Shield Soak already added and Speed and Move penalties already applied in red in the table")})</span></td></tr>\r\n`;
	});
	return html;
}

//linhas da tabela de Buffs/Passivas com as armas passivas do lutador (Garra, Soco Inglês, Shuko, Cestus, Bagh Nakh...: campo Passiva das armas), que
//só somam seus modificadores às manobras que as aceitam, sem consumir o turno
function linhasArmasPassivas(npc) {
	const sinal = (n) => (parseInt(n) >= 0 ? "+" : "") + parseInt(n);
	let html = "";
	const vistas = [];
	//arma passiva de Soco que soma nas manobras (só a de maior soma); as de outras técnicas já entram nas linhas da própria arma
	const emUso = armaPassivaSoco(npc, { Tec: "Soco" });
	(npc.Armas || []).map(n => (n + "").trim()).forEach(nome => {
		const a = armas[nome];
		if (!a || !a.Passiva || vistas.includes(nome)) return;
		vistas.push(nome);
		const efeito = L(`Arma passiva: ${sinal(a.Vel)} VEL, ${sinal(a.Dano)} DAN, ${sinal(a.Mov)} MOV nas manobras que usam a arma.`, `Passive weapon: ${sinal(a.Vel)} Speed, ${sinal(a.Dano)} Damage, ${sinal(a.Mov)} Move on maneuvers that use the weapon.`) + (a.Sis ? " " + TSis(a.Sis) : "");
		let aviso = L(`VEL, DAN e MOV já aplicados nas linhas de ${nome} na tabela`, `Speed, Damage and Move already applied to the ${T(nome)} rows in the table`);
		if (a.Tec === "Soco")
			aviso = emUso && emUso.nome === nome ? L("VEL, DAN e MOV já aplicados em vermelho nas manobras de Soco da tabela", "Speed, Damage and Move already applied in red to the Punch maneuvers in the table") : L(`Não somada: nas manobras de Soco vale ${emUso.nome}`, `Not added: Punch maneuvers use ${T(emUso.nome)}`);
		if (a.BloqueioAbs && a.BloqueioAbs === bonusBloqueioArmas(npc)) aviso += L(`; +${a.BloqueioAbs} ABS já somado nas manobras de Bloqueio`, `; +${a.BloqueioAbs} Soak already added to Block maneuvers`);
		html += `<tr class="equipamento"><td><a href='/post/${a.Post || "armas-brancas"}' target='_blank'>${T(nome)}</a></td><td></td><td>${estilizaSistema(efeito)} <span class="aviso-tabela" style="color:red;">(${aviso})</span></td></tr>\r\n`;
	});
	return html;
}

function custoManobra(manobra) {
	let custo = "";
	if (manobra.Chi > 0) custo += " " + manobra.Chi + " Chi<br />";
	if (manobra.FdV > 0) custo += " " + manobra.FdV + L(" FdV ", " WP ");
	return custo;
}

//Light Feet (post light-feet): +1 MOV passivo em todas as manobras, também em vermelho e sem mudar movimento fixo ou Nenhum;
//aplicado na tabela pronta, antes das penalidades de armadura/escudo, e soma com o Balance
function aplicaLightFeet(html) {
	return html.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (linha, atributos, inner) => {
		const celulas = celulasDaLinha(inner);
		if (celulas.length !== 7) return linha;
		const m = /^(<td[^>]*>)([\s\S]*)(<\/td>)$/.exec(celulas[3]);
		if (m && m[2].trim()) celulas[3] = m[1] + aplicaPenalidade(m[2].trim(), 1, 0, L("Com o +1 de Light Feet", "With the +1 from Light Feet")) + m[3];
		return `<tr${atributos}>${celulas.join("")}</tr>`;
	});
}

//Balance (post balance): +1 MOV nas manobras aéreas (Vant "Aérea"), em vermelho; movimento fixo (Um, Dois...) ou Nenhum não muda
//observação na tabela de Buffs/Passivas (só nela: as cartas não somam esses bônus)
const AVISOS_BONUS_APLICADO = {
	"Balance": ["Bônus já aplicado em vermelho na tabela", "Bonus already applied in red in the table"],
	"Light Feet": ["O +1 passivo já está aplicado em vermelho na tabela", "The passive +1 is already applied in red in the table"]
};

function temManobra(npc, nome) {
	return (npc.ManobrasEspeciais || "").split(/[,;]/).concat(manobrasSoDoArtefato(npc)).some(m => normalizarNomeManobra(m) === nome);
}

function aplicaBalance(mov, manobra) {
	if (typeof mov !== "number" || !(manobra.Vant || []).includes("Aérea")) return mov;
	return `<span style="color:red;" title="${L("Com o +1 de Balance", "With the +1 from Balance")}">${mov + 1}</span>`;
}

const TITULOS_EN = { "Manobra": "Maneuver", "Vel.": "Speed", "Dano": "Damage", "Mov.": "Move", "Alc.": "Range", "Custo": "Cost", "Especial": "Special" };

//valores escritos por extenso nas colunas Vel., Dano, Mov. e Alc. ("Um", "Nenhum", "ABS9 ou 7"...), sem mexer nas tags
function traduzValores(html) {
	const troca = texto => texto.replace(/ABS(?=\d)/g, "Soak ").replace(/ ou (?=\d)/g, " or ").replace(/ e (?=\d)/g, " and ").replace(/\boutros\b/g, "others")
		.replace(/vs\. ([A-Za-zÀ-ú ]+)/g, (t, nome) => "vs. " + T(nome))
		.replace(/\b(Um|Dois|Três|Quatro|Nenhum|Especial)\b|\bEsp\./g, t => ({ "Um": "One", "Dois": "Two", "Três": "Three", "Quatro": "Four", "Nenhum": "None", "Especial": "Special", "Esp.": "Spec." })[t]);
	return html.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (linha, atributos, inner) => {
		const celulas = celulasDaLinha(inner);
		if (celulas.length < 5) return linha;//Combos e erros
		for (let i = 1; i <= 3; i++) celulas[i] = celulas[i].replace(/>([^<]+)</g, (t, texto) => ">" + troca(texto) + "<");
		return `<tr${atributos}>${celulas.join("")}</tr>`;
	});
}

function carregarTabela(npc) {

	npc = prepareNpc(npc);

	//preenchendo manobras básicas
	const manobrasBasicas = getManobrasBasicas(npc);
	//escudo: +2 ABS nas manobras de Bloqueio (básica e especiais)
	//armas com bônus de ABS em Bloqueios (BloqueioAbs: Cestus, Tonfa...): vale a maior, somada à do escudo
	const bonusBloqueioEscudo = (escudosDoNpc(npc).length ? 2 : 0) + bonusBloqueioArmas(npc);

	let html = "";
	manobrasBasicas.forEach((v) => {
		const manobra = manobras[v.trim()];
		if (!manobra) {
			html += `<tr><td>${v.trim()}</td><td></td><td></td><td></td><td></td><td></td><td>${erroTabela(L("Manobra " + v.trim() + " não encontrada!", "Maneuver " + v.trim() + " not found!"))}</td></tr>`;
			return;
		}
		manobra.Nome = v.trim();

		const modArma = armaModificadoraManobra(npc, manobra);
		const celulaArma = (valor, mod) => modArma && mod ? `<span style="color:red;" title="${L("Com os modificadores de", "With the modifiers of")} ${T(modArma.nome)}">${valor}</span>` : valor;
		html += `<tr><td>${T(v.trim())}</td>
			<td>${celulaArma(calculaVelocidade(npc, manobra), modArma && modArma.vel)}</td>
			<td>${manobra.Tec === "Bloqueio" ? somaAbs(calculaDano(npc, manobra), bonusBloqueioEscudo) : celulaArma(calculaDano(npc, manobra), modArma && modArma.dano)}</td>
			<td>${celulaArma(calculaMovimento(npc, manobra), modArma && modArma.mov)}</td>
			<td></td>
			<td></td>
			${celulaEspecial(estilizaSistema(TSis(manobra.Sis)))}</tr>`;
	})
	//as básicas de Híbrido Animal (montadas com as especiais) entram aqui, logo depois das básicas comuns
	const fimBasicas = html.length;
	let htmlHibridas = "";

	if (npc.Armas != null && npc.Armas != undefined) {
		npc.Armas.forEach((v) => {
			if (armaduras[v.trim()]) return;//armaduras: só na tabela de Buffs/Passivas e nas penalidades
			const arma = armas[v.trim()];
			if (arma && arma.Passiva && arma.Tec === "Soco") return;//arma passiva de Soco: soma nas manobras de Soco e fica na tabela de Buffs/Passivas
			if (!arma) {
				html += `<tr><td>${v.trim()}</td><td></td><td></td><td></td><td></td><td></td><td>${erroTabela(L("Arma " + v.trim() + " não encontrada!", "Weapon " + v.trim() + " not found!"))}</td></tr>`;
				return;
			}
			if (arma.Escudo) {
				html += linhasManobrasComEscudo(npc, v.trim(), arma);
				return;
			}

			const armasDeFogo = ["Armas de Fogo", "Pistola", "Metralhadora", "Fuzil", "Rifle", "Armas Pesadas"];
			if (armasDeFogo.includes(arma.Tec)) {
				html += `<tr><td><a href='/post/armas-de-fogo'>${T(v.trim())}</a></td>
					<td>${calculaVelocidadeArmaFogo(npc, arma)}</td>
					<td>${calculaDanoArmaFogo(npc, arma)}</td>
					<td>-</td>
					<td>${arma.Alc || "-"}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(TSis(arma.Sis)))}</tr>`;
			}
			else if (arma.Tec === "Arco" || arma.Tec === "Arquearia") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${T(v.trim())} Shot</a></td>
					<td>${calculaVelocidadeArmaFogo(npc, arma)}</td>
					<td>${npc.Destreza + npc["Arco"] + arma.Dano}</td>
					<td>${calculaMovimentoArmaDistancia(npc, arma)}</td>
					<td>${calculaAlcanceArremesso(npc, arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(TSis(arma.Sis)))}</tr>`;
				html += linhasManobrasComArma(npc, v.trim(), armaCorpoACorpo());
			}
			else if (arma.Tec === "Besta") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${T(v.trim())} Shot</a></td>
					<td>${calculaVelocidadeArmaFogo(npc, arma)}</td>
					<td>${npc.Destreza + npc["Besta"] + arma.Dano}</td>
					<td>-</td>
					<td>${arma.Alc}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(TSis(arma.Sis)))}</tr>`;
				html += linhasManobrasComArma(npc, v.trim(), armaCorpoACorpo());
			}
			else if (arma.Tec === "Arremesso") {
				html += `<tr><td><a href='/post/armas-brancas-de-combate-a-distancia'>${T(v.trim())}</a></td>
					<td>${calculaVelocidadeArmaDistancia(npc, arma)}</td>
					<td>${calculaDanoArmaDistancia(npc, arma)}</td>
					<td>${calculaMovimentoArmaDistancia(npc, arma)}</td>
					<td>${calculaAlcanceArremesso(npc, arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(TSis(arma.Sis)))}</tr>`;
			}
			else if (arma.Tec === "Apresamento") {
				html += `<tr><td><a href='/post/armas-brancas'>${T(v.trim())}</a></td>
					<td>${calculaVelocidadeArma(npc, arma, { Vel: 0 })}</td>
					<td>${calculaDanoArma(npc, arma, { Dano: 0 })}</td>
					<td>${calculaMovimentoArma(npc, arma, { Mov: 0 })}</td>
					<td>${calculaAlcanceArma(arma)}</td>
					<td></td>
					${celulaEspecial(estilizaSistema(TSis(arma.Sis)))}</tr>`;
			}
			else html += linhasManobrasComArma(npc, v.trim(), arma);
		})

		html += linhasTelekinesisArmas(npc);
	}

	let htmlBuffs = "";
	const soDoArtefato = manobrasSoDoArtefato(npc);
	const balance = temManobra(npc, "Balance");
	if (npc.ManobrasEspeciais || soDoArtefato.length) {
		npc.ManobrasEspeciais = npc.ManobrasEspeciais || "";
		//especiais em ordem alfabética (depois das básicas e das armas, que mantêm a ordem fixa)
		const especiais = npc.ManobrasEspeciais.split(/[,;]/).filter(v => v.trim()).concat(soDoArtefato)
			.map(v => ({ texto: v.trim(), nome: normalizarNomeManobra(v) }))
			.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }));

		let manobrasNormalizadas = "";
		especiais.forEach(({ texto, nome }) => {
			const aprendida = !soDoArtefato.includes(nome);
			if (aprendida) manobrasNormalizadas += nome + ";";
			const manobra = manobras[nome];
			const item = artefatoDaManobra(npc, nome);
			//manobra mista usada com arma branca: técnica da arma entre parênteses (ex.: "Power Uppercut (Faca)")
			const usoArmado = manobra && !item ? usoArmadoManobra(npc, manobra) : undefined;
			const celulaNome = `<td>${GeraHtmlLink(texto)}${usoArmado ? " (" + T(usoArmado.tecnica) + ")" : ""}${item ? " <small>(" + GeraHtmlLink("Artefato") + (item.Nome ? ": " + T(item.Nome) : "") + ")</small>" : ""}</td>`;

			if (manobra == null || manobra == undefined) {
				html += `<tr>${celulaNome}<td></td><td></td><td></td><td></td><td></td><td>${erroTabela(L("Manobra " + nome + " não encontrada!", "Maneuver " + nome + " not found!"))}</td></tr>\r\n`;
				return;
			}
			manobra.Nome = nome;

			if (isBuffPassiva(manobra)) {
				htmlBuffs += `<tr>${celulaNome}<td>${custoManobra(manobra)}</td><td>${estilizaSistema(TSis(manobra.Sis))}${AVISOS_BONUS_APLICADO[nome] ? ` <span class="aviso-tabela" style="color:red;">(${L(...AVISOS_BONUS_APLICADO[nome])})</span>` : ""}</td></tr>\r\n`;
				return;
			}

			//manobra só do item: nível do item no lugar do Foco; aprendida e também do item: +1 de dano com o item
			const calc = item && !aprendida ? npcComArtefato(npc, manobra, item) : npc;
			let dano = calculaDano(calc, manobra);
			if (item && aprendida) dano = somaDano(dano, 1);
			if (manobra.Tec === "Bloqueio") dano = somaAbs(dano, bonusBloqueioEscudo);
			//Tumbling Attack com arma leve com lâmina (Garra, Faca) ou manobra de Soco com arma passiva de Soco: células que a arma modifica em vermelho
			const tumbling = armaModificadoraManobra(calc, manobra);
			const celulaArma = (valor, mod) => tumbling && mod ? `<span style="color:red;" title="${L("Com os modificadores de", "With the modifiers of")} ${T(tumbling.nome)}">${valor}</span>` : valor;
			let mov = calculaMovimento(calc, manobra);
		if (tumbling) mov = celulaArma(mov, tumbling.mov);
		if (balance) mov = aplicaBalance(mov, manobra);
		const linha = `<tr>${celulaNome}
				<td>${tumbling ? celulaArma(calculaVelocidade(calc, manobra), tumbling.vel) : calculaVelocidade(calc, manobra)}</td>
				<td>${tumbling ? celulaArma(dano, tumbling.dano) : dano}</td>
				<td>${mov}</td>
				<td>${calculaAlcance(calc, manobra)}</td>
				<td>${custoManobra(manobra)}</td>
				${celulaEspecial(estilizaSistema(TSis(manobra.Sis)) + (npc.DuasArmas && nome === "Deflecting Weapon" ? ` <span style="color:red;">(${L("+1 ABS na defesa por usar duas armas", "+1 Soak on defense for using two weapons")})</span>` : "") + (erroArmaDistanciaManobra(calc, manobra) ? " " + erroTabela(erroArmaDistanciaManobra(calc, manobra)) : ""))}</tr>\r\n`;
			if (isBasicaHibrido(nome)) htmlHibridas += linha;
			else html += linha;
		})
		npc.ManobrasEspeciais = manobrasNormalizadas;
	}
	html = html.substring(0, fimBasicas) + htmlHibridas + html.substring(fimBasicas);

	//armaduras e escudos (post armaduras-e-escudos): penalidades em todas as manobras e dados na tabela de Buffs/Passivas
	if (temManobra(npc, "Light Feet")) html = aplicaLightFeet(html);
	html = aplicaPenalidadesTabela(html, penalidadesEquipamento(npc));
	htmlBuffs = linhasEquipamentoPassivas(npc) + linhasArmasPassivas(npc) + htmlBuffs;

	const erroDuasMaos = erroEscudoDuasMaos(npc);
	if (erroDuasMaos) html += `<tr><td colspan='7'>${erroTabela(erroDuasMaos)}</td></tr>\r\n`;

	if (npc.Combos) {
		html += `<tr style="font-weight:bold;background-color:Black;color:white;"><td colspan='7'>Combos:</td></tr>
			<tr><td colspan='7'>${traduzCombos(npc.Combos).replaceAll(/[;,]/g, ";<br />")}</td></tr>`;
	}

	const cabecalho = 'style="font-weight:bold;background-color:Black;color:white;"';
	const geral = removeColunasVazias(html, ["Manobra", "Vel.", "Dano", "Mov.", "Alc.", "Custo", "Especial"]);
	const titulos = geral.titulos.map((t, i) => i === 0 ? `<td width="25%">${L(t, TITULOS_EN[t])}</td>` : `<td>${L(t, TITULOS_EN[t])}</td>`).join("");
	if (emIngles()) geral.html = traduzValores(geral.html);
	let tabelas = `<table id="tbCalculada" border=1><thead><tr ${cabecalho}>${titulos}</tr></thead><tbody>${geral.html}</tbody></table>`;
	if (htmlBuffs) {
		//Custo dos buffs/passivas também sai quando nenhum deles tem custo
		const semCusto = [...htmlBuffs.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].every(m => celulaVazia(celulasDaLinha(m[1])[1] || ""));
		if (semCusto) htmlBuffs = htmlBuffs.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (l, a, inner) => `<tr${a}>${celulasDaLinha(inner).filter((c, i) => i !== 1).join("")}</tr>`);
		tabelas += `<table id="tbBuffs" border=1><thead><tr ${cabecalho}><td width="25%">${L("Buffs/Passivas", "Buffs/Passives")}</td>${semCusto ? "" : `<td>${L("Custo", "Cost")}</td>`}<td>${L("Efeito", "Effect")}</td></tr></thead><tbody>${htmlBuffs}</tbody></table>`;
	}
	return tabelas;
}

//Cartas de Combate (format=cards): uma por linha da tabela de manobras e uma por manobra da tabela de Buffs/Passivas.
//Os valores vêm prontos de carregarTabela (armas, armaduras e bônus já aplicados)
function carregarCartas(npc) {
	const tabelas = document.createElement("div");
	tabelas.innerHTML = carregarTabela(npc);

	const cartas = [];
	const titulos = [...tabelas.querySelectorAll("#tbCalculada thead td")].map(td => td.textContent.trim());
	tabelas.querySelectorAll("#tbCalculada tbody tr").forEach(tr => {
		//linhas de Combos e de erro ocupam a tabela toda: não viram carta
		if (tr.cells.length !== titulos.length) return;
		const celulas = {};
		//as chaves ficam em português também quando os títulos estão em inglês
		titulos.forEach((t, i) => celulas[Object.keys(TITULOS_EN).find(pt => TITULOS_EN[pt] === t) || t] = tr.cells[i]);
		cartas.push(montaCarta(npc, celulas["Manobra"], celulas));
	});
	tabelas.querySelectorAll("#tbBuffs tbody tr").forEach(tr => {
		const nome = tr.cells[0];
		//armaduras, escudos e armas passivas não são manobras
		if (tr.classList.contains("equipamento") || !manobras[normalizarNomeManobra(nome.textContent.replace(/\(.*$/, ""))]) return;
		cartas.push(montaCarta(npc, nome, { "Custo": tr.cells.length === 3 ? tr.cells[1] : undefined, "Especial": tr.cells[tr.cells.length - 1] }));
	});

	//uma folha A4 a cada 12 cartas: as seguintes começam mais abaixo, em outra folha
	let folhas = "";
	for (let i = 0; i < cartas.length; i += 12)
		folhas += `<div class="cartas">${cartas.slice(i, i + 12).join("")}</div>`;

	//A4 em retrato, 12 cartas por folha (só nesta página: a impressão da ficha não muda)
	setTimeout(ajustarCartas);//depois que as cartas entrarem na página
	return `<style>@page { size: A4 portrait; margin: 5mm; }</style>${folhas}`;
}

//o Especial enche o resto da carta; o que não couber é cortado na última palavra inteira, com "…"
function ajustarCartas() {
	document.querySelectorAll(".carta-especial").forEach(especial => {
		if (especial.scrollHeight <= especial.clientHeight) return;
		const sistema = especial.querySelector(".carta-sistema");
		const palavras = sistema.textContent.split(/\s+/);
		while (palavras.length && especial.scrollHeight > especial.clientHeight) {
			palavras.pop();
			sistema.textContent = palavras.join(" ") + "…";
		}
	});
}

//campo Personagem das cartas: só o primeiro nome. Ficam inteiros os nomes que começam com inicial, título ou nome genérico, os apelidos
//de duas palavras, os nomes chineses e coreanos (sobrenome antes) e os capangas
const NOME_INTEIRO_INICIO = /^([A-Z]\.|Master|Soldier|Special|Agent|Captain|White|Elite|The|High|Evil|Police|Mr\.|Ms\.|Dr\.|Doutor|Mestre|Senhor|Agente|Soldado|Robô|Lady|Lord|Major|Capitão|Captain|Chief|Princess|Monge|Sheik|El|O|A|Dark|Evil|Neo|Shadow|True|Devil|Demon|Cyber|Zero|Doll|Ninja|Samurai|Shinobi|Genin|Chunin|Jonin|Ronin|Yakuza|Líder|Bi|Kuai|Chin|Kim|Li|Liu|Huang|Chen|Kang|Kwon|Baek|Choi|Chang|Cheng)\s/;
const NOMES_INTEIROS = ["Aka Zahn", "Alto Sacerdote", "Armor King", "Assassino Profissional", "Big Ben", "Black Elmer", "Black Orchid", "Blue Mary",
	"Bo Rai Cho", "Braço Direito", "Carta Branca", "Chainman Eddie", "Cham Cham", "Chun Li", "Ciborgue Monitor", "Condor Heads", "Cracker Jack",
	"Criatura de Visões", "Crinsom Viper", "Cycloid Beta", "Cycloid Gamma", "Cão de Caça", "DJ K-Washi", "Damn D.", "Dee Jay", "Doctrine Dark",
	"Drunk Master", "Duck King", "Duo Lon", "Edi E.", "Eternal Champion", "Fantasma Samurai", "Fat Jack", "Fei Long", "Feng Wei", "Ferra e Torr",
	"Ghost Kick", "Guerreiro Ashigaru", "Gun Jack", "Heavy D", "Heavy Metal", "Holly Wood", "Hon Fu", "Hsu Hao", "Hwa Jai", "Jhun Hoon",
	"Jogador de Hockey", "Killer Bee", "Koobo e Baabo", "Kotal Kahn", "Kraken Gigante", "Kung Jin", "Kung Lao", "Kwa So", "Lau Chan",
	"Lee Chaolan", "Lee Dao Long", "Lee Diendou", "Lee Pai Long", "Lei Wulong", "Leão Branco", "Long Way", "Lotus Master", "Lótus Blossom",
	"Mack the Knife", "Mad Miles", "Mandarin de Kowloon", "Martial Artist", "Masked Warrior", "Master Raven", "Max Thunder", "May Lee",
	"Monkey Boy", "Muscle Power", "No Face", "Oboro Bishamon", "Oyama Brothers", "Pai Chan", "Poison Kiss", "Quan Chi", "Quinze x Kiet",
	"Raiden / Big Bear", "Rainbow Mika", "Red Snake", "Rosa Radioativa", "Saucer Blade", "Selvagem Mrigankalês", "Shan Lung", "Shang Tsung",
	"Shao Kahn", "Shen Woo", "Shoujo Tora", "Shun Di", "Sol Badguy", "Son Gokuu", "Soul Bee", "Southside Jim", "Tam Tam", "Tick e Tock",
	"Tiranossauro Rex", "Tung Fu Rue", "Urquidez Brothers", "Urso Polar", "Wan Fu", "Wang Jinrei", "Wang Koh San", "Won Won", "Wong Who",
	"Wu In-sik", "Xiang Wei", "Y. Signal", "Yang Lee", "Yáng Zhèng-lì"];

function primeiroNome(nome) {
	//detalhe entre parênteses no fim (ex.: "Akuma (Gouki)") não vai para a carta
	const limpo = (nome || "").replace(/\s+\([^)]*\)$/, "").trim();
	if (NOMES_INTEIROS.includes(limpo) || NOME_INTEIRO_INICIO.test(limpo)) return limpo;
	return limpo.split(/\s+/)[0];
}

//bolinhas de Velocidade, Dano e Movimento: o valor preenchido, em fileiras de 10 (linhas = mínimo de fileiras da carta);
//o que não é número (8/8/8, Um, ABS12...) sai escrito
function bolinhasCarta(celula, linhas) {
	const texto = celula ? celula.textContent.trim() : "";
	const vermelho = celula && celula.querySelector('span[style*="red"]') ? " modificado" : "";
	if (texto && texto !== "-" && !/^\d+$/.test(texto)) return `<span class="valor-carta${vermelho}">${texto}</span>`;

	const valor = parseInt(texto) || 0;
	const total = Math.max(linhas, Math.ceil(valor / 10)) * 10;
	let bolinhas = "";
	for (let i = 0; i < total; i++) bolinhas += `<i${i < valor ? ' class="cheia"' : ""}></i>`;
	return `<span class="bolinhas${vermelho}" title="${valor}">${bolinhas}</span>`;
}

function montaCarta(npc, celulaNome, celulas) {
	const especial = celulas["Especial"];
	//a carta leva o texto completo (a tabela só mostra o resumo); avisos sobre a tabela ficam de fora
	const completo = especial && (especial.querySelector(".especial-completo") || especial).cloneNode(true);
	if (completo) completo.querySelectorAll("span").forEach(aviso => { if (aviso.classList.contains("aviso-tabela") || aviso.textContent.includes("na tabela")) aviso.remove(); });
	const sistema = completo ? completo.innerHTML.trim() : "";
	const alcance = celulas["Alc."] ? celulas["Alc."].textContent.trim() : "";
	const custo = celulas["Custo"] ? celulas["Custo"].textContent.trim().replace(/\s+/g, " ").replace(/Chi (?=\d)/, "Chi, ") : "";
	const extras = [alcance && alcance !== "-" ? L("Alc ", "Range ") + alcance : "", custo].filter(Boolean).join(" | ");

	return `<div class="carta">
		<div class="carta-titulo">${L("Carta de Combate", "Combat Card")}</div>
		<div class="carta-campo">${L("Personagem", "Character")}: <span>${primeiroNome(T(npc.Nome))}</span></div>
		<div class="carta-campo">${L("Manobra", "Maneuver")}: <span>${celulaNome.textContent.trim()}</span></div>
		<div class="carta-valor"><label>${L("Velocidade", "Speed")}:</label>${bolinhasCarta(celulas["Vel."], 1)}</div>
		<div class="carta-valor"><label>${L("Dano", "Damage")}:</label>${bolinhasCarta(celulas["Dano"], 2)}</div>
		<div class="carta-valor"><label>${L("Movimento", "Move")}:</label>${bolinhasCarta(celulas["Mov."], 1)}</div>
		<div class="carta-especial"><b>${L("Especial", "Special")}:</b> ${extras ? extras + "<br />" : ""}<span class="carta-sistema">${sistema}</span></div>
	</div>`;
}

function numeroPorExtenso(valor) {
	const extenso = { "um": 1, "dois": 2, "três": 3, "quatro": 4, "cinco": 5, "seis": 6 };
	const texto = (valor + "").toLowerCase();
	return extenso[texto] || parseInt(texto);
}

//PC (Pontos de Combate) mede a eficiência de uma manobra em combate (não é custo).
//Valores das Vantagens e Desvantagens: cada uma vale +1/-1 ("Invulnerável", "Controle" e "Cura" valem 3), exceto "Área" (acertar vários alvos só ajuda
//contra capangas fracos), "Aérea" e "Agachamento" (só a postura da manobra), que valem 0, e "Ignora Vigor" e "Anula Ataque", que valem 2;
//a Desvantagem "Condição Rara" (só funciona numa situação rara: interromper uma Aérea do oponente, alvo em KD/Dizzy,
//turno após bloquear interrompendo, exigir Sustentado antes ou equipamento) vale -3.
//Dano: manobra que causa dano (Dano numérico) soma +3 (BONUS_DANO) por hit (-3 vale 0, -2 vale 1, 0 vale 3...), para golpes não ficarem abaixo de manobras sem dano;
//sem dano (Dano omitido, "", "-" ou "Nenhum") vale -2; "Especial" vale +1.
//Multi-hit: todos os hits contam (soma dos modificadores, com +3 em cada); hit limitado (ex.: só se o alvo estiver a alcance) leva "Ataque Condicional" e a quantidade de hits soma um bônus (vale o maior):
//hits fixos (Dano "x/y") +1 por hit extra; Impacto Técnico (hits = técnica) +4 e o dano conta 4 hits;
//Impacto Dinâmico (hits = hex do movimento, ver pcMovimento) o movimento; Apresamento Sustentado (hits possíveis = Apresamento) +2.
const BONUS_HITS = { "Impacto Técnico": 0, "Impacto Dinâmico": 0, "Sustentado": 2 };//essas vantagens não somam o +1 comum; só o Sustentado tem bônus

function valorModificador(valor) {//"Especial", "", "Nenhum" e "-" valem 0
	const numero = parseInt(valor);
	return isNaN(numero) ? 0 : numero;
}

function valorVantagem(vantagem) {//"Aérea", "Agachamento" e "Área" não dão PC ("Esquiva de Projétil" continua valendo +1)
	if (vantagem === "Aérea" || vantagem === "Agachamento" || vantagem === "Área") return 0;
	if (vantagem === "Invulnerável" || vantagem === "Controle" || vantagem === "Cura") return 3;//"Cura" só nas que curam o próprio lutador
	if (vantagem === "Ignora Vigor" || vantagem === "Anula Ataque" || vantagem === "Enfraquece Perm") return 2;
	if (vantagem === "Dano Passivo") return 2;//causa dano sem gastar o turno (Maka Wara, Elemental Skin de Fogo)
	return 1;
}

function valorDesvantagem(desvantagem) {//"Condição Rara" (ex.: só interrompendo uma Aérea do oponente), "Turno Seguinte" (efeito só no turno seguinte) e "Sem Dano Real" valem 3
	return ["Condição Rara", "Turno Seguinte", "Sem Dano Real"].includes(desvantagem) ? 3 : 1;
}

//Movimento: vale os hex que a manobra anda, supondo Esportes 3 (MOV_ESPORTES) ou o pré-requisito dela, se maior: sem movimento (Nenhum, "Especial", "", "-" ou omitido) = 0;
//fixos valem o número (Um = 1, Dois = 2, Três = 3); modificador numérico = modificador + 3, no mínimo 0
//(-2 vale 1, como Um; -3 ou menos valem 0, como Nenhum)
const MOV_ESPORTES = 3;
function pcMovimento(modMov, npc, esportes = MOV_ESPORTES, requisitos = []) {
	//técnica citada no Mov ("+Foco", "Foco+2"): também 3 ou o pré-requisito dela, o que for maior
	const nivel = tecnica => Math.max(MOV_ESPORTES, requisitoMinimo(requisitos, tecnica));
	if (modMov === undefined || modMov === null) return 0;
	const texto = (modMov + "").trim();
	const minusculo = texto.toLowerCase();
	if (["", "-", "nenhum"].includes(minusculo)) return 0;
	if (minusculo === "especial") return 0;
	const fixos = { "um": 1, "dois": 2, "três": 3 };
	if (fixos[minusculo] !== undefined) return fixos[minusculo];
	if (texto.indexOf("/") !== -1) return pcMovimento(texto.split("/")[0], npc, esportes, requisitos);//ex.: "Dois/Um" usa o 1º movimento
	const soma = /^\+(\p{L}+)$/u.exec(texto);
	if (soma) return esportes + nivel(soma[1]);//ex.: "+Foco" (Esportes + Foco) supõe a técnica em 3, como um modificador +3 (o PC da manobra não usa a ficha)
	const base = baseMovRegex.exec(texto);//ex.: "Foco+2" vale como modificador +2 (a técnica no lugar de Esportes)
	if (base) return Math.max(0, (parseInt(base[2].replace(/\s/g, "")) || 0) + nivel(base[1]));
	return Math.max(0, valorModificador(texto) + esportes);
}

//Alcance: mesmo hex (0, padrão do Apresamento) = -1; adjacente (1, padrão) = 0; fixo = o número de hex - 1; atributo ou
//técnica (ou antecedente) = 3 ou o pré-requisito dele, o que for maior; atributo + técnica = a soma das duas partes (mínimo 6)
function pcAlcance(manobra) {
	const ALCANCE_MAXIMO = 10;//teto do PC de alcance
	//o Alcance só conta quando a manobra causa dano (Dano numérico, positivo ou negativo); senão é desconsiderado
	//(vale como omitido); o DanoPC, quando existe, também conta como dano
	const temDano = !isNaN(parseInt(manobra.DanoPC !== undefined ? manobra.DanoPC : manobra.Dano));
	const alcance = temDano ? manobra.Alc : undefined;
	if (alcance === undefined || alcance === null || alcance === "")
		return /apresamento/i.test(manobra.Tec) && !ehPassivaPC(manobra) ? -1 : 0;//buff/passiva não perde PC pelo mesmo hex
	const numero = numeroPorExtenso(alcance);
	if (!isNaN(numero)) return numero <= 0 ? -1 : Math.min(ALCANCE_MAXIMO, numero - 1);
	return Math.min(ALCANCE_MAXIMO, (alcance + "").split("+").reduce((total, parte) => total + Math.max(3, requisitoMinimo(manobra.PR, parte)), 0));
}

//técnica usada no dano do PC: o menor pré-requisito das técnicas do Tec, se maior que 3
function tecnicaDoPC(manobra) {
	const partes = (manobra.Tec + "").split("/");
	const niveis = (manobra.PR || []).flatMap(r => r.Ou || [r]).flat().flatMap(r => partes.map(p => r[p]).filter(v => typeof v === "number"));
	return Math.max(3, niveis.length ? Math.min(...niveis) : 0);
}

//menor nível de um atributo/técnica que os pré-requisitos exigem (0 = não exigido; entre alternativas, a menor)
function requisitoMinimo(requisitos, nome) {
	const alvo = semAcentoBuff(nome.trim());
	return Math.max(0, ...(requisitos || []).map(r => {
		if (r.Ou) return Math.min(...r.Ou.map(alternativa => requisitoMinimo(Array.isArray(alternativa) ? alternativa : [alternativa], nome)));
		const chave = Object.keys(r).find(k => semAcentoBuff(k) === alvo);
		return chave ? Number(r[chave]) || 0 : 0;
	}));
}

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
	if (/(dano|dano conta) (somente|só) para atordoar|dano só para atordoar/.test(s)) d.push("Sem Dano Real");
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
	return { Vant: [...new Set(v)], Desv: [...new Set(desv)] };
}

//Hits citados só no texto ("dois testes", "três hits"...), para manobras sem os campos novos e com Dano de um valor só
function inferirHits(sistema) {
	const s = (sistema || "").toLowerCase();
	if (/\b(3|três) (testes|vezes|hits)\b/.test(s)) return 3;
	if (/\b(2|dois) (testes|hits)\b|duas vezes/.test(s)) return 2;
	return 1;
}

//PC de cada item da ficha (campo Armas; decisões do usuário em 2026-12-25): Vel + Dano + Mov, mínimo 1.
//Dano: "Nenhum" e "-" valem 0; por extenso ("Seis", "Doze") ou "Especial" valem 1; multi-hit ("4/4") soma os hits.
//Vel e Mov: "Nenhum", "-" e "Especial" valem 0. Armadura e escudo somam o ABS no lugar do Dano (armadura: Abs; escudo: o ABS
//de Aparar, tirado do Sis, bonusAparar); AbsContra, que só vale contra alguns ataques, não conta
function danoArmaPC(valor) {
	if (typeof valor === "number") return valor;
	return (valor + "").split("/").reduce((t, parte) => {
		const p = parte.trim().toLowerCase();
		if (p === "especial" || /^(um|dois|tres|três|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)$/.test(p)) return t + 1;
		return t + valorModificador(p);
	}, 0);
}

function calculaPCArma(arma) {
	const absOuDano = arma.Escudo ? bonusAparar(arma) : danoArmaPC(arma.Dano);
	return Math.max(1, valorModificador(arma.Vel) + absOuDano + valorModificador(arma.Mov));
}

function calculaPCArmadura(armadura) {
	return Math.max(1, valorModificador(armadura.Vel) + (Number(armadura.Abs) || 0) + valorModificador(armadura.Mov));
}

//soma o PC de cada arma, escudo e armadura da ficha (npc.Armas); o que não existe em `armas` nem em `armaduras` não conta
function pcArmasFicha(npc) {
	return (npc.Armas || []).reduce((t, nome) => {
		const n = (nome + "").trim();
		if (armas[n]) return t + calculaPCArma(armas[n]);
		if (armaduras[n]) return t + calculaPCArmadura(armaduras[n]);
		return t;
	}, 0);
}

function getPCManobra(nome, npc) {
	const manobra = manobras[nome];
	if (!manobra) return 1;//no mínimo cada manobra vale 1 PC
	return calculaPCManobra(manobra, npc);
}

function calculaPCManobra(manobra, npc) {
	const temCampos = manobra.Vant !== undefined || manobra.Desv !== undefined;
	const inferido = temCampos ? null : inferirVantagens(manobra.Sis);
	//nomes repetidos contam uma vez só (ex.: duas restrições de "Ataque Condicional" valem -1)
	const vantagens = [...new Set(temCampos ? (manobra.Vant || []) : inferido.Vant)];
	const desvantagens = [...new Set(temCampos ? (manobra.Desv || []) : inferido.Desv)];
	const especial = (manobra.Vel + "" + manobra.Dano + manobra.Mov).toLowerCase() === "especialespecialespecial";
	//PCFixo: valor final definido à mão (o custo, as vantagens e as desvantagens não somam nem descontam)
	if (manobra.PCFixo !== undefined) return manobra.PCFixo;
	if (manobra.PC === 0) return 0;//manobra que não é usada em combate (ex.: Telepathy) não vale nada
	if (especial && manobra.PC === undefined && manobra.DanoPC === undefined) return 1;//manobra "Especial" sem PC definido vale 1

	let base;
	let hitsEsquiva = 1;//hits que o alvo pode esquivar (desvantagem Pode ser Esquivada)
	if (manobra.PC !== undefined)
		base = manobra.PC;//valor definido à mão, no lugar dos modificadores (ex.: Rekka Ken +3 VEL = 3)
	else {
		//DanoPC: dano que o Dano não mostra (hits nos turnos seguintes, ex.: Acid Puke "4/2/0"; fórmula própria, ex.: Tameshiwari), só para o PC
		const modDanoPC = manobra.DanoPC !== undefined ? manobra.DanoPC : manobra.Dano;
		const danos = (modDanoPC + "").split("/").map(valorModificador);
		let hits = danos.length;
		if (!temCampos && hits === 1 && manobra.Dano !== undefined && !semModificador(manobra.Dano))
			hits = inferirHits(manobra.Sis);
		//MovPC: hex andados que o Mov "Especial" não mostra (teleportes: Inteligência 3 + Foco 5, os mínimos = 8), só para o PC
		//movimento (e hits do Impacto Dinâmico): Esportes 3 ou o pré-requisito da manobra, o que for maior
		const esportes = Math.max(MOV_ESPORTES, requisitoMinimo(manobra.PR, "Esportes"));
		const movimento = manobra.MovPC !== undefined ? manobra.MovPC : pcMovimento(manobra.Mov, npc, esportes, manobra.PR);
		//no Impacto Dinâmico com dois movimentos (ex.: Daikyou Burning, "Um/-2": entra no hex e arrasta a vítima), os hits vêm do 2º
		const movHits = (manobra.Mov + "").indexOf("/") !== -1 ? pcMovimento((manobra.Mov + "").split("/").pop(), npc, esportes, manobra.PR) : movimento;
		//no Impacto Dinâmico o dano conta um hit por hex do movimento (mínimo 1), como nas manobras de hits fixos
		if (vantagens.includes("Impacto Dinâmico") && danos.length === 1 && !isNaN(parseInt(manobra.Dano)))
			hits = Math.max(1, movHits);
		//dano por hit = técnica (3 ou o pré-requisito dela, se maior) + modificador, no mínimo 1 (todo hit rola ao menos 1 dado);
		//Força e Inteligência não entram, pois são anuladas pelo Vigor da vítima
		const tecnica = tecnicaDoPC(manobra);
		//no Impacto Técnico os hits são a própria técnica
		if (vantagens.includes("Impacto Técnico") && danos.length === 1 && !isNaN(parseInt(manobra.Dano)))
			hits = Math.max(1, hits, tecnica - (manobra.MenosHits || 0));//MenosHits: hits abaixo da técnica (ex.: Sonic Barrage, Foco - 1)
		//sem bônus por hit (o dano já soma cada um); só o Sustentado, que conta o dano uma vez, ganha o bônus dele
		const bonusHits = Math.max(0, ...vantagens.map(v => v === "Sustentado" ? BONUS_HITS[v] : 0));
		//sem dano vale 0; "Especial" 1 (hits citados só no texto repetem o modificador do Dano)
		let dano;
		if (!isNaN(parseInt(modDanoPC)))
			dano = (danos.length === hits ? danos : Array(hits).fill(danos[0])).reduce((a, d) => a + Math.max(1, tecnica + d), 0);
		else if (modDanoPC === undefined || modDanoPC === null || semModificador(modDanoPC)) dano = 0;
		else dano = 1;
		//Velocidade = Destreza (ou Raciocínio) 3 + modificador; "Especial" ou omitida vale 0
		const velocidade = isNaN(parseInt(manobra.Vel)) ? 0 : 3 + parseInt(manobra.Vel);
		base = velocidade + dano + bonusHits + movimento;
		//o DanoPC lista o dano dos turnos seguintes (ex.: Acid Puke), que não são hits a mais para esquivar
		hitsEsquiva = manobra.DanoPC !== undefined ? (manobra.Dano + "").split("/").length : hits;
	}

	let total = base;
	//Knockdown, Atordoa (2 PC), Knockback, Move Depois e Anti-Aérea (1 PC) são um grupo: pontua só a de maior valor
	const afastamento = { "Knockdown": 2, "Atordoa": 2, "Knockback": 1, "Move Depois": 1, "Anti-Aérea": 1 };
	total += vantagens.filter(v => BONUS_HITS[v] === undefined && afastamento[v] === undefined).reduce((a, v) => a + valorVantagem(v), 0);
	total += Math.max(0, ...vantagens.map(v => afastamento[v] || 0));
	total -= desvantagens.reduce((a, d) => a + (d === "Pode ser Esquivada" ? hitsEsquiva : valorDesvantagem(d)), 0);
	//apresamentos ignoram bloqueio (quem tem a vantagem "Ignora Bloqueio" ou "Absorção" já somou esse ponto)
	if (/apresamento/i.test(manobra.Tec) && !ehPassivaPC(manobra) && !vantagens.includes("Ignora Bloqueio") && !vantagens.includes("Absorção"))
		total += 1;
	//manobra de bloqueio com "Absorção": no lugar do +1 da vantagem, vale 1 PC por ponto de Bloqueio do pré-requisito (o ABS mínimo)
	if (vantagens.includes("Absorção") && ehBloqueio(manobra))
		total += bloqueioMinimo(manobra) - 1;
	total += pcAlcance(manobra);
	//Abs: ABS que a defesa dá além do bloqueio normal (ex.: Punch Defense, +4 vs. soco e -2 vs. o resto = 2)
	total += manobra.Abs || 0;
	//gastos em Chi e FdV reduzem a eficiência: -2 por ponto
	const custo = parseInt(manobra.Chi || 0) + parseInt(manobra.FdV || 0);
	total -= custo * 2;

	return total >= 1 ? total : 1;//no mínimo cada manobra vale 1 PC
}

//manobra de bloqueio: técnica Bloqueio, a Aparar ou a que exige Bloqueio (Deflecting Punch/Weapon)
function ehBloqueio(manobra) {
	return !!manobra.Defesa || /bloqueio/i.test(manobra.Tec) || (manobra.PR || []).some(r => r.Bloqueio !== undefined);
}

//Bloqueio exigido pela manobra (entre alternativas, o menor); sem pré-requisito (Bloqueio básico e Aparar), 1
function bloqueioMinimo(manobra) {
	const niveis = (manobra.PR || []).flatMap(r => r.Ou || [r]).map(r => r.Bloqueio).filter(v => v !== undefined);
	return niveis.length ? Math.min(...niveis) : 1;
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
		//como nas desarmadas, as básicas com arma exigem 1 ponto na técnica da arma (arco no corpo a corpo: Bastão)
		const temTecnica = a => tecnicaDaArma(npc, a) > 0;
		//escudo: só as básicas com escudo (MANOBRAS_ESCUDO)
		const basicasComArma = (a) => (a.Escudo ? Object.keys(MANOBRAS_ESCUDO) : MANOBRAS_COM_ARMAS).map(nomeBasica => {
			const basica = a.Escudo ? MANOBRAS_ESCUDO[nomeBasica] : manobras[nomeBasica];
			const semMov = basica.Mov === undefined || semModificador(basica.Mov) || semModificador(a.Mov);
			return {
				Tec: a.Tec,
				Vel: valorModificador(basica.Vel) + valorModificador(a.Vel),
				Dano: basica.Dano === undefined ? undefined : valorModificador(basica.Dano) + valorModificador(a.Dano),
				Mov: semMov ? undefined : valorModificador(basica.Mov) + valorModificador(a.Mov),
				Alc: a.Alc,
				//modificadores da básica sem os da arma: o PC da arma já entra uma vez (pcArmasFicha), então no PC da ficha
				//as básicas com arma valem só o que a básica vale (PCBasico, em calcPC)
				Base: { Vel: valorModificador(basica.Vel), Dano: basica.Dano === undefined ? undefined : valorModificador(basica.Dano), Mov: basica.Mov === undefined || semModificador(basica.Mov) ? undefined : valorModificador(basica.Mov), Escudo: !!a.Escudo },
				FdV: basica.FdV,
				Vant: basica.Vant || [], Desv: [],
				Defesa: nomeBasica === "Aparar",//bloqueio feito com arma: não perde PC por não causar dano
				//Aparar: bônus de Aparar da arma e +1 de quem luta com duas armas
				Abs: nomeBasica === "Aparar" ? bonusAparar(a) + (npc.DuasArmas ? 1 : 0) : 0
			};
		});
		let lista;
		if (semManobrasBasicas.includes(arma.Tec)) {
			lista = [{ Tec: arma.Tec, Vel: arma.Vel, Dano: DANOS_FIXOS[arma.Dano] || arma.Dano, Mov: arma.Mov, Alc: arma.Alc }];
			//arcos e bestas também valem como bastão improvisado no corpo a corpo
			if (["Arco", "Arquearia", "Besta"].includes(arma.Tec) && temTecnica(armaCorpoACorpo())) lista = lista.concat(basicasComArma(armaCorpoACorpo()));
		}
		else
			lista = temTecnica(arma) ? basicasComArma(arma) : [];
		lista.forEach(m => { if (m.Vant === undefined) { m.Vant = []; m.Desv = []; } });
		const pc = lista.reduce((total, m) => total + calculaPCManobra(m, npc), 0);
		if (pc > melhorPC) { melhor = lista; melhorPC = pc; }
	});
	return melhor;
}