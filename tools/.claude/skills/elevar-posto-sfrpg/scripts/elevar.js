// Fortalece fichas até o PC chegar ao piso da faixa do Posto (skill elevar-posto-sfrpg), a lógica inversa do reduzir.js
// da skill rebaixar-posto-sfrpg. Uso, a partir de tools/:
//   node .claude/skills/elevar-posto-sfrpg/scripts/elevar.js <Posto> v2/<pasta>/<ficha>.js ... [--min N] [--combo] [--gravar]
// Só muda técnicas, Chi, FdV e Saúde, sempre dentro dos tetos do Posto (Chi + FdV <= 2 x Posto, Saúde <= 11 + Posto, até 20,
// técnicas até 5, Chi e FdV até 10); com --combo, por último, acrescenta o combo "Bloqueio para <manobra de maior PC que causa
// dano>" (+1 PC, +2 com Dizzy; só se a ficha tem Bloqueio). Nunca mexe em manobras, armas, atributos nem antecedentes.
// Ordem dos aumentos (inversa dos cortes): técnica principal até 5, outras técnicas até 4, Chi/FdV até 5, Saúde, Chi/FdV até
// o teto, técnicas até 5 e, por último, o Foco. Para ao chegar ao piso, escolhendo o aumento que menos passa dele.
// Só simula sem --gravar. Versão padrão ou, com "<ficha>.js?age=<age>", a versão indicada (edita só a função dela; se herdar de outra, acrescenta/troca linhas "personagem.Campo = N;").
const vm=require("vm"),fs=require("fs");
const xpl=require("../../posto-sfrpg/scripts/xplivre");
const base=fs.readFileSync("manobras.js","utf8")+";"+fs.readFileSync("scripts.js","utf8");
const PISOS=eval("("+/const PISOS = (\{.*?\});/.exec(fs.readFileSync(".claude/skills/posto-sfrpg/scripts/calcular.js","utf8"))[1]+")");
const pisoDe=p=>p<=1?0:PISOS[p];
const TEC=["Soco","Chute","Apresamento","Bloqueio","Esportes","Foco"];
function carregar(src,age){const q=age?"?age="+age:"";const loc={href:"http://x/_character.php"+q,search:q};const c={window:{location:loc},location:loc,document:{addEventListener(){},getElementById(){return null}},console:{log(){},warn(){},error(){}}};vm.createContext(c);vm.runInContext(base+";"+src.replace(/^\uFEFF/,"")+";this.n=npc",c);return c}
const tecs=n=>[...TEC.map(t=>[t,n[t]||0]),...(n.NovasTecnicas||[]).map(t=>[t.Nome,t.Valor])];
const setT=(n,nome,v)=>{const x=(n.NovasTecnicas||[]).find(t=>t.Nome===nome);if(x)x.Valor=v;else n[nome]=v};
const getT=(n,nome)=>Object.fromEntries(tecs(n))[nome];
const pcOf=(c,n)=>{c.alvo=JSON.parse(JSON.stringify(n));return vm.runInContext("calcPC(alvo).PC",c)};
const args=process.argv.slice(2),gravar=args.includes("--gravar"),combo=args.includes("--combo"),P=+args[0];
const mi=args.indexOf("--min"),piso=mi>=0?+args[mi+1]:pisoDe(P),files=args.slice(1).filter(a=>/\.js(\?age=.+)?$/.test(a));
const sm=args.indexOf("--saude-max"),tetoSaude=sm>=0?+args[sm+1]:Math.min(11+P,20),tetoCF=2*P;//--saude-max N: teto de Saúde (SF1 e Alpha: 18)
const ev=args.indexOf("--evitar"),evitarArg=ev>=0?args[ev+1].split(","):[];
//--attr [N]: último recurso, para personagem canonicamente forte: sobe Força, Destreza e Vigor (até 5) no máximo N pontos cada (padrão 2)
const at=args.indexOf("--attr"),attrMax=at>=0?(+args[at+1]>0?+args[at+1]:2):0,ATTR=["Forca","Destreza","Vigor"];
const md=args.indexOf("--max-delta"),maxDelta=md>=0?+args[md+1]:0;//não eleva ficha cujo ganho de PC passa disso: o Posto é que está alto demais para o personagem
//Versões (age): "<ficha>.js?age=<age>" edita só a função da versão (o objeto literal dela ou, quando a versão herda de outra,
//as linhas "personagem.Campo = N;" dela, acrescentando a linha se não houver), sem mexer nas versões anteriores
const {funcaoDaVersao}=require("../../posto-sfrpg/scripts/versao");
for(const f0 of files){
  const [f,ageArg]=f0.split("?age="),age=ageArg&&ageArg!=="-"?ageArg:"";
  const src=fs.readFileSync(f,"utf8"),c=carregar(src,age),n=JSON.parse(JSON.stringify(c.n)),orig=JSON.parse(JSON.stringify(n));
  let pc=pcOf(c,n);
  if(pc>=piso){console.log(`${f0} ${n.Nome} PC ${pc} já está no piso (${piso})`);continue}
  //Coerência com o estilo (decisão do usuário em 2026-12-26, lore): não sobe a técnica que o estilo não usa nem o Foco de quem não tem
  //energia (Foco original até 1), e não leva o Chi de quem tem até 2 além de 3
  const est=n.Estilo||"",bloq=new Set(evitarArg);
  if(/^Boxe/.test(est)){bloq.add("Chute");bloq.add("Apresamento")}
  if(/^(Tae Kwon Dô|Capoeira)/.test(est)){bloq.add("Soco");bloq.add("Apresamento")}
  if(/^Sumô/.test(est))bloq.add("Chute");
  for(const t of ["Soco","Chute","Apresamento"])if(!(orig[t]>0))bloq.add(t);//técnica em 0: o personagem não luta assim
  //Chi e FdV só sobem (até o teto do Posto) se alguma manobra da ficha gasta Chi ou FdV; o Foco só sobe se alguma manobra que exige
  //Foco causa dano (decisão do usuário em 2026-12-26)
  c.alvo=JSON.parse(JSON.stringify(n));
  const uso=vm.runInContext(`(()=>{let chi=0,fdv=0,focoDano=false;(alvo.ManobrasEspeciais||'').split(/[,;]/).map(s=>s.trim()).filter(Boolean).forEach(nm=>{const m=manobras[chaveManobra(nm)];if(!m)return;if(m.Chi>0)chi++;if(m.FdV>0)fdv++;const exigeFoco=[].concat(m.PR||[]).some(r=>(r.Ou||[r]).some(x=>x.Foco!==undefined));const dano=m.Dano!==undefined&&!/nenhum/i.test(String(m.Dano))&&String(m.Dano)!=='0'&&!/^especial$/i.test(String(m.Dano));if(exigeFoco&&dano)focoDano=true});return {chi,fdv,focoDano}})()`,c);
  if(!uso.chi)bloq.add("Chi");if(!uso.fdv)bloq.add("FdV");if(!uso.focoDano)bloq.add("Foco");
  const chiMax=10;
  const armaTec=(n.NovasTecnicas||[]).map(t=>t.Nome);
  const principal=armaTec.length?armaTec.reduce((a,b)=>getT(n,a)>=getT(n,b)?a:b):null;
  const focoLivre=!/Soul Power|Kabaddi/.test(n.Estilo)&&!(n.Antecedentes||[]).some(a=>/Cibern|Elemental|Criatura/.test(a.Nome));
  const apply=(x,cd)=>{if(cd.k==="T")setT(x,cd.t,getT(x,cd.t)+1);else if(cd.k==="Chi")x.Chi++;else if(cd.k==="FdV")x.ForcaVontade++;else x.Saude++};
  const estagios=[
    {nome:"principal",f:(k,t)=>k==="T"&&t===principal,lim:5},
    {nome:"técnicas 4",f:(k,t)=>k==="T"&&t!==principal&&t!=="Foco",lim:4},
    {nome:"Chi/FdV 5",f:k=>k==="Chi"||k==="FdV",lim:5},
    {nome:"Saúde",f:k=>k==="S",lim:tetoSaude},
    {nome:"Chi/FdV teto",f:k=>k==="Chi"||k==="FdV",lim:10},
    {nome:"técnicas 5",f:(k,t)=>k==="T"&&t!=="Foco",lim:5},
    {nome:"Foco",f:(k,t)=>k==="T"&&t==="Foco"&&focoLivre,lim:5}];
  // com --combo e faltando até 2 PC, o combo "Bloqueio para <manobra>" fecha a conta sem mexer em técnica, Chi, FdV nem Saúde
  const aplicaCombo=()=>{
    if(!combo||(n.Bloqueio||0)<1)return;
    if((n.Combos||'').split(/[,;]/).filter(x=>x.trim()).length>=4)return;//teto: 4 combos por ficha (o máximo dos 16 lutadores oficiais da SF2, ex.: Ryu e Dhalsim), decisão do usuário em 2026-12-26
    c.alvo=JSON.parse(JSON.stringify(n));
    const nomes=vm.runInContext(`(()=>{const p=prepareNpc(alvo);return (alvo.ManobrasEspeciais||'').split(/[,;]/).map(s=>s.trim()).filter(Boolean).map(nm=>{const k=chaveManobra(nm),m=manobras[k]||{};return {nm,pc:getPCManobra(k,p),dano:m.Dano}}).filter(m=>m.dano!==undefined&&!/nenhum/i.test(String(m.dano))&&String(m.dano)!=='0')})()`,c);
    nomes.sort((a,b)=>b.pc-a.pc);
    if(!nomes.length)return;
    const antes=n.Combos||"",lista=antes.split(/[,;]/).map(x=>x.trim()),bc=`Bloqueio para ${nomes[0].nm}`;
    if(lista.includes(bc)||lista.includes(bc+" (Dizzy)"))return;//combo igual já existe (herdado de outra versão): não repete
    comboTxt=bc;n.Combos=(antes?antes+", ":"")+comboTxt;pc=pcOf(c,n);
    if(pc<piso){n.Combos=(antes?antes+", ":"")+comboTxt+" (Dizzy)";comboTxt+=" (Dizzy)";pc=pcOf(c,n)}
  };
  let comboTxt="";
  if(piso-pc<=2)aplicaCombo();
  for(const e of estagios){
    if(pc>=piso)break;
    while(pc<piso){
      const cand=[];
      for(const [t,v] of tecs(n))if(e.f("T",t)&&v<e.lim&&!bloq.has(t))cand.push({k:"T",t,v});
      if(e.f("Chi")&&!bloq.has("Chi")&&n.Chi<Math.min(e.lim,chiMax)&&n.Chi+n.ForcaVontade<tetoCF)cand.push({k:"Chi",v:n.Chi});
      if(e.f("FdV")&&!bloq.has("FdV")&&n.ForcaVontade<e.lim&&n.Chi+n.ForcaVontade<tetoCF)cand.push({k:"FdV",v:n.ForcaVontade});
      if(e.f("S")&&n.Saude<e.lim)cand.push({k:"S",v:n.Saude});
      const falta=piso-pc;let melhor=null;
      for(const cd of cand){const x=JSON.parse(JSON.stringify(n));apply(x,cd);const np=pcOf(c,x),g=np-pc;if(g<=0)continue;
        // prefere o maior ganho que não passa do piso; senão o menor ganho; empate: o de menor valor atual (equilibra)
        const sc=(g<=falta?0:1000+g)+(g<=falta?-g*10:0)+cd.v;if(!melhor||sc<melhor.sc)melhor={cd,np,sc}}
      if(!melhor)break;apply(n,melhor.cd);pc=melhor.np;
    }
    if(pc>=piso)break;
  }
  if(pc<piso&&!comboTxt)aplicaCombo();
  while(attrMax&&pc<piso){
    let melhor=null;const falta=piso-pc;
    for(const a of ATTR){if((n[a]||0)>=5||n[a]-orig[a]>=attrMax)continue;const x=JSON.parse(JSON.stringify(n));x[a]++;const np=pcOf(c,x),g=np-pc;if(g<=0)continue;
      const sc=(g<=falta?0:1000+g)+(g<=falta?-g*10:0)+n[a];if(!melhor||sc<melhor.sc)melhor={a,np,sc}}
    if(!melhor)break;n[melhor.a]++;pc=melhor.np;
  }
  if(maxDelta&&pc-orig.PC>maxDelta){console.log(`${f0} ${n.Nome} [${n.Estilo}] PC ${orig.PC}→${pc} (piso ${piso}) !! GANHO +${pc-orig.PC} > ${maxDelta}: Posto alto demais para a ficha`);continue}
  const mud=[];for(const [t,v] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o!==v)mud.push(`${t} ${o}→${v}`)}
  if(n.Chi!==orig.Chi)mud.push(`Chi ${orig.Chi}→${n.Chi}`);if(n.ForcaVontade!==orig.ForcaVontade)mud.push(`FdV ${orig.ForcaVontade}→${n.ForcaVontade}`);for(const a of ATTR)if(n[a]!==orig[a])mud.push(`${a} ${orig[a]}→${n[a]}`);if(n.Saude!==orig.Saude)mud.push(`Saúde ${orig.Saude}→${n.Saude}`);if(comboTxt)mud.push(`combo "${comboTxt}"`);
  console.log(`${f0} ${n.Nome} [${n.Estilo}] PC ${orig.PC}→${pc} (piso ${piso}) ${pc<piso?"!! NÃO CHEGOU":"ok"} | ${mud.join(", ")}`);
  for(const l of xpl.relatorio(c,orig,n))console.log("  "+l);
  if(gravar){
    const fn=funcaoDaVersao(src,age);let corpo=src.slice(fn.ini,fn.fim);
    const retorno=/return (\w+);\s*\}\s*$/.exec(corpo),v=retorno?retorno[1]:"personagem";
    const herda=!/\n\s+Forca: \d/.test(corpo);//sem objeto literal próprio: a versão parte de outra função
    const set=(campo,velho,novoV)=>{
      const lit=new RegExp(`(\\n\\s+${campo}: )${velho}(,)`),asg=new RegExp(`(\\n\\s+${v}\\.${campo} = )${velho}(;)`);
      if(!herda&&lit.test(corpo))corpo=corpo.replace(lit,`$1${novoV}$2`);
      else if(asg.test(corpo))corpo=corpo.replace(asg,`$1${novoV}$2`);
      else{const linha=`\n    ${v}.${campo} = ${novoV};`,pos=corpo.search(new RegExp(`\\n\\s+${v}\\.Posto = `));
        if(pos>=0)corpo=corpo.slice(0,pos)+linha+corpo.slice(pos);else if(retorno){const r=corpo.lastIndexOf("\n    return ");corpo=corpo.slice(0,r)+linha+corpo.slice(r)}else throw new Error(f0+" sem onde inserir "+campo)}};
    for(const [t,val] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o===val)continue;
      if((n.NovasTecnicas||[]).some(x=>x.Nome===t)){const re=new RegExp(`(newCaracteristica\\("${t}", )${o}\\)`);if(!herda&&re.test(corpo))corpo=corpo.replace(re,`$1${val})`);else{const r=corpo.lastIndexOf("\n    return ");corpo=corpo.slice(0,r)+`\n    ${v}.NovasTecnicas.find(t => t.Nome === "${t}").Valor = ${val};`+corpo.slice(r)}}
      else set(t,o,val)}
    if(n.Chi!==orig.Chi)set("Chi",orig.Chi,n.Chi);
    if(n.ForcaVontade!==orig.ForcaVontade)set("ForcaVontade",orig.ForcaVontade,n.ForcaVontade);
    for(const a of ATTR)if(n[a]!==orig[a])set(a,orig[a],n[a]);
    if(n.Saude!==orig.Saude)set("Saude",orig.Saude,n.Saude);
    if(comboTxt){const re=/(\n\s+Combos: ")([^"]*)(")/;if(!herda&&re.test(corpo))corpo=corpo.replace(re,(m,a,b,d)=>a+(b?b+", ":"")+comboTxt+d);
      else{const ln=`\n    ${v}.Combos = (${v}.Combos ? ${v}.Combos + ", " : "") + "${comboTxt}";`,pos=corpo.search(new RegExp(`\\n\\s+${v}\\.Posto = `));const r=corpo.lastIndexOf("\n    return ");corpo=pos>=0?corpo.slice(0,pos)+ln+corpo.slice(pos):corpo.slice(0,r)+ln+corpo.slice(r)}}
    fs.writeFileSync(f,src.slice(0,fn.ini)+corpo+src.slice(fn.fim));
  }
}
