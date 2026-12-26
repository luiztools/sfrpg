// Fortalece fichas até o PC chegar ao piso da faixa do Posto (skill elevar-posto-sfrpg), a lógica inversa do reduzir.js
// da skill rebaixar-posto-sfrpg. Uso, a partir de tools/:
//   node .claude/skills/elevar-posto-sfrpg/scripts/elevar.js <Posto> v2/<pasta>/<ficha>.js ... [--min N] [--combo] [--gravar]
// Só muda técnicas, Chi, FdV e Saúde, sempre dentro dos tetos do Posto (Chi + FdV <= 2 x Posto, Saúde <= 11 + Posto, até 20,
// técnicas até 5, Chi e FdV até 10); com --combo, por último, acrescenta o combo "Bloqueio para <manobra de maior PC que causa
// dano>" (+1 PC, +2 com Dizzy; só se a ficha tem Bloqueio). Nunca mexe em manobras, armas, atributos nem antecedentes.
// Ordem dos aumentos (inversa dos cortes): técnica principal até 5, outras técnicas até 4, Chi/FdV até 5, Saúde, Chi/FdV até
// o teto, técnicas até 5 e, por último, o Foco. Para ao chegar ao piso, escolhendo o aumento que menos passa dele.
// Só simula sem --gravar. Só a versão padrão da ficha.
const vm=require("vm"),fs=require("fs");
const xpl=require("../../posto-sfrpg/scripts/xplivre");
const base=fs.readFileSync("manobras.js","utf8")+";"+fs.readFileSync("scripts.js","utf8");
const MEDIAS=eval("("+/const MEDIAS = (\{.*?\});/.exec(fs.readFileSync(".claude/skills/posto-sfrpg/scripts/calcular.js","utf8"))[1]+")");
const pisoDe=p=>p<=1?0:Math.floor((MEDIAS[p-1]+MEDIAS[p])/2)+1;
const TEC=["Soco","Chute","Apresamento","Bloqueio","Esportes","Foco"];
function carregar(src){const loc={href:"http://x/_character.php",search:""};const c={window:{location:loc},location:loc,document:{addEventListener(){},getElementById(){return null}},console:{log(){},warn(){},error(){}}};vm.createContext(c);vm.runInContext(base+";"+src.replace(/^\uFEFF/,"")+";this.n=npc",c);return c}
const tecs=n=>[...TEC.map(t=>[t,n[t]||0]),...(n.NovasTecnicas||[]).map(t=>[t.Nome,t.Valor])];
const setT=(n,nome,v)=>{const x=(n.NovasTecnicas||[]).find(t=>t.Nome===nome);if(x)x.Valor=v;else n[nome]=v};
const getT=(n,nome)=>Object.fromEntries(tecs(n))[nome];
const pcOf=(c,n)=>{c.alvo=JSON.parse(JSON.stringify(n));return vm.runInContext("calcPC(alvo).PC",c)};
const args=process.argv.slice(2),gravar=args.includes("--gravar"),combo=args.includes("--combo"),P=+args[0];
const mi=args.indexOf("--min"),piso=mi>=0?+args[mi+1]:pisoDe(P),files=args.slice(1).filter(a=>a.endsWith(".js"));
const tetoSaude=Math.min(11+P,20),tetoCF=2*P;
for(const f of files){
  const src=fs.readFileSync(f,"utf8"),c=carregar(src),n=JSON.parse(JSON.stringify(c.n)),orig=JSON.parse(JSON.stringify(n));
  let pc=pcOf(c,n);
  if(pc>=piso){console.log(`${f} ${n.Nome} PC ${pc} já está no piso (${piso})`);continue}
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
    c.alvo=JSON.parse(JSON.stringify(n));
    const nomes=vm.runInContext(`(()=>{const p=prepareNpc(alvo);return (alvo.ManobrasEspeciais||'').split(/[,;]/).map(s=>s.trim()).filter(Boolean).map(nm=>{const k=chaveManobra(nm),m=manobras[k]||{};return {nm,pc:getPCManobra(k,p),dano:m.Dano}}).filter(m=>m.dano!==undefined&&!/nenhum/i.test(String(m.dano))&&String(m.dano)!=='0')})()`,c);
    nomes.sort((a,b)=>b.pc-a.pc);
    if(!nomes.length)return;
    const antes=n.Combos;comboTxt=`Bloqueio para ${nomes[0].nm}`;n.Combos=(antes?antes+", ":"")+comboTxt;pc=pcOf(c,n);
    if(pc<piso){n.Combos=(antes?antes+", ":"")+comboTxt+" (Dizzy)";comboTxt+=" (Dizzy)";pc=pcOf(c,n)}
  };
  let comboTxt="";
  if(piso-pc<=2)aplicaCombo();
  for(const e of estagios){
    if(pc>=piso)break;
    while(pc<piso){
      const cand=[];
      for(const [t,v] of tecs(n))if(e.f("T",t)&&v<e.lim)cand.push({k:"T",t,v});
      if(e.f("Chi")&&n.Chi<e.lim&&n.Chi+n.ForcaVontade<tetoCF)cand.push({k:"Chi",v:n.Chi});
      if(e.f("FdV")&&n.ForcaVontade<e.lim&&n.Chi+n.ForcaVontade<tetoCF)cand.push({k:"FdV",v:n.ForcaVontade});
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
  const mud=[];for(const [t,v] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o!==v)mud.push(`${t} ${o}→${v}`)}
  if(n.Chi!==orig.Chi)mud.push(`Chi ${orig.Chi}→${n.Chi}`);if(n.ForcaVontade!==orig.ForcaVontade)mud.push(`FdV ${orig.ForcaVontade}→${n.ForcaVontade}`);if(n.Saude!==orig.Saude)mud.push(`Saúde ${orig.Saude}→${n.Saude}`);if(comboTxt)mud.push(`combo "${comboTxt}"`);
  console.log(`${f} ${n.Nome} [${n.Estilo}] PC ${orig.PC}→${pc} (piso ${piso}) ${pc<piso?"!! NÃO CHEGOU":"ok"} | ${mud.join(", ")}`);
  for(const l of xpl.relatorio(c,orig,n))console.log("  "+l);
  if(gravar){
    let s=src;const rep=(re,novo)=>{if(!re.test(s))throw new Error(f+" campo não achado "+re);s=s.replace(re,novo)};
    for(const [t,v] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o===v)continue;
      if((n.NovasTecnicas||[]).some(x=>x.Nome===t))rep(new RegExp(`(newCaracteristica\\("${t}", )${o}\\)`),`$1${v})`);else rep(new RegExp(`(\\n\\s+${t}: )${o}(,)`),`$1${v}$2`)}
    if(n.Chi!==orig.Chi)rep(new RegExp(`(\\n\\s+Chi: )${orig.Chi}(,)`),`$1${n.Chi}$2`);
    if(n.ForcaVontade!==orig.ForcaVontade)rep(new RegExp(`(\\n\\s+ForcaVontade: )${orig.ForcaVontade}(,)`),`$1${n.ForcaVontade}$2`);
    if(n.Saude!==orig.Saude)rep(new RegExp(`(\\n\\s+Saude: )${orig.Saude}(,)`),`$1${n.Saude}$2`);
    if(comboTxt)rep(/(\n\s+Combos: ")([^"]*)(")/,(m,a,b,d)=>a+(b?b+", ":"")+comboTxt+d);
    fs.writeFileSync(f,s);
  }
}
