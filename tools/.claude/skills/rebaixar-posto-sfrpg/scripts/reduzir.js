// Enfraquece as fichas até o PC caber na faixa do Posto alvo (skill rebaixar-posto-sfrpg). Uso, a partir de tools/:
//   node .claude/skills/rebaixar-posto-sfrpg/scripts/reduzir.js <Posto alvo> v2/<pasta>/<ficha>.js ... [--max N] [--gravar]
// Só muda técnicas, Chi, FdV e Saúde (nunca manobras, combos, armas ou atributos), sem descumprir pré-requisitos, sem
// baixar Chi/FdV abaixo do custo das manobras e do inicial do estilo, e sem baixar a técnica principal antes das outras.
// --piso Esportes=3,Bloqueio=2 impede a técnica de passar abaixo do valor (decisão do usuário, ex.: Gaoh Esportes 3).
// --piso também aceita Chi e FdV (ex.: --piso Chi=5,FdV=5).
// --manter Chi,FdV,Saude mantém esses campos como estão (decisão do usuário; pode passar do teto do Posto). Sem --gravar só simula. --max N troca o teto de PC da faixa (ex.: herói de Posto 10 no piso: --max 351).
// Ordem dos cortes (dos que menos descaracterizam aos que mais): técnicas acima de 3, Chi/FdV acima de 5, Saúde até 9 + Posto,
// técnicas acima de 2, Chi/FdV acima de 3, e por fim tudo até o mínimo (a técnica principal por último). Quem luta com arma (técnica de arma na ficha) pode ficar com Bloqueio 2 já no primeiro corte: a manobra Aparar usa a técnica da arma
// no lugar do Bloqueio (decisão do usuário em 2026-12-25). Só a versão padrão da ficha.
const vm=require("vm"),fs=require("fs");
const xpl=require("../../posto-sfrpg/scripts/xplivre");
const base=fs.readFileSync("manobras.js","utf8")+";"+fs.readFileSync("scripts.js","utf8");
const MEDIAS=eval("("+/const MEDIAS = (\{.*?\});/.exec(fs.readFileSync(".claude/skills/posto-sfrpg/scripts/calcular.js","utf8"))[1]+")");
const faixa=p=>[Math.floor((MEDIAS[p-1]+MEDIAS[p])/2)+1,Math.floor((MEDIAS[p]+MEDIAS[p+1])/2)];
const TEC=["Soco","Chute","Apresamento","Bloqueio","Esportes","Foco"];
function carregar(src){const loc={href:"http://x/_character.php",search:""};const c={window:{location:loc},location:loc,document:{addEventListener(){},getElementById(){return null}},console:{log(){},warn(){},error(){}}};vm.createContext(c);vm.runInContext(base+";"+src.replace(/^\uFEFF/,"")+";this.n=npc",c);return c}
const lista=s=>(s||"").split(/[,;]/).map(m=>m.trim()).filter(Boolean);
const todas=n=>[...lista(n.ManobrasEspeciais),...Object.values(n.Artefatos||{}).flatMap(lista)];
function desc(c,npc){c.alvo=JSON.parse(JSON.stringify(npc));c.nomes=todas(npc);return vm.runInContext(`(()=>{const p=prepareNpc(alvo);p.Foco=focoEfetivo(p);const tem=nomes.map(n=>n.toLowerCase());return nomes.flatMap(n=>{const m=manobras[chaveManobra(n)];return [].concat((m&&m.PR)||[]).filter(r=>!cumprePreRequisito(p,tem,r)).map(r=>n+" "+JSON.stringify(r))})})()`,c)}
const tecs=n=>[...TEC.map(t=>[t,n[t]||0]),...(n.NovasTecnicas||[]).map(t=>[t.Nome,t.Valor])];
const setT=(n,nome,v)=>{const x=(n.NovasTecnicas||[]).find(t=>t.Nome===nome);if(x)x.Valor=v;else n[nome]=v};
const getT=(n,nome)=>Object.fromEntries(tecs(n))[nome];
const pcOf=(c,n)=>{c.alvo=JSON.parse(JSON.stringify(n));return vm.runInContext("calcPC(alvo).PC",c)};
function custos(c,npc){c.nomes=todas(npc);return vm.runInContext(`nomes.reduce((r,n)=>{const m=manobras[chaveManobra(n)]||{};r.Chi=Math.max(r.Chi,parseInt(m.Chi)||0);r.FdV=Math.max(r.FdV,parseInt(m.FdV)||0);return r},{Chi:0,FdV:0})`,c)}
const args=process.argv.slice(2),gravar=args.includes("--gravar"),P=+args[0],files=args.slice(1).filter(a=>a.endsWith(".js"));
const pf=args.indexOf("--piso");const pisos=pf>=0?Object.fromEntries(args[pf+1].split(",").map(x=>x.split("="))):{};const mt=args.indexOf("--manter");const manter=mt>=0?args[mt+1].split(","):[];const mi=args.indexOf("--max");const fmaxArg=mi>=0?+args[mi+1]:null;const faixaP=P>=10?[349,999]:faixa(P);const fmin=faixaP[0],fmax=fmaxArg||faixaP[1];
for(const f of files){
  let src=fs.readFileSync(f,"utf8");const c=carregar(src),n=JSON.parse(JSON.stringify(c.n));const orig=JSON.parse(JSON.stringify(n));
  const hoje=desc(c,n),custo=custos(c,n);c.alvo=n;
  const est=vm.runInContext("chiFdVEstilos[alvo.Estilo]||chiFdVEstilos[alvo.Estilo.replace(/\\s*\\(.*\\)$/,'')]",c)||{Chi:0,FdV:0};
  const minChi=Math.max(custo.Chi,est.Chi),minFdV=Math.max(custo.FdV,est.FdV);
  const minT={};for(const [t,v] of tecs(n)){let m=v;while(m>0){const x=JSON.parse(JSON.stringify(n));setT(x,t,m-1);if(desc(c,x).some(e=>!hoje.includes(e)))break;m--}minT[t]=m}
  const armaTec=(n.NovasTecnicas||[]).map(t=>t.Nome);const principal=armaTec.length?armaTec.reduce((a,b)=>getT(n,a)>=getT(n,b)?a:b):null;
  const focoLivre=!/Soul Power|Kabaddi/.test(n.Estilo)&&!(n.Antecedentes||[]).some(a=>/Cibern|Elemental|Criatura/.test(a.Nome));
  const teto=Math.min(11+P,20),minSaude=9+P;
  const log=[];const red=(k,desde,ate)=>log.push(`${k} ${desde}→${ate}`);
  if(n.Saude>teto){red("Saude",n.Saude,teto);n.Saude=teto}
  while(!manter.includes("Chi")&&!manter.includes("FdV")&&n.Chi+n.ForcaVontade>2*P){const a=n.Chi-minChi,b=n.ForcaVontade-minFdV;if(a<=0&&b<=0)break;if(a>=b){n.Chi--}else n.ForcaVontade--}
  if(n.Chi!==orig.Chi)red("Chi",orig.Chi,n.Chi);if(n.ForcaVontade!==orig.ForcaVontade)red("ForcaVontade",orig.ForcaVontade,n.ForcaVontade);
  if(focoLivre&&n.Foco>minT.Foco){red("Foco",n.Foco,minT.Foco);n.Foco=minT.Foco}
  let pc=pcOf(c,n);
  const antes={};for(const [t,v] of tecs(n))antes[t]=v;
  const apply=(x,cd)=>{if(cd.k==="T")setT(x,cd.t,getT(x,cd.t)-1);else if(cd.k==="Chi")x.Chi--;else if(cd.k==="FdV")x.ForcaVontade--;else x.Saude--};
  const estagios=[{t:3,cf:0,s:99},{t:3,cf:5,s:99},{t:3,cf:5,s:minSaude},{t:2,cf:5,s:minSaude},{t:2,cf:3,s:minSaude},{t:0,cf:0,s:minSaude,princ:false},{t:0,cf:0,s:minSaude,princ:true}];
  for(const e of estagios){
    while(pc>fmax){
      const cand=[];
      for(const [t,v] of tecs(n)){if(t===principal&&!e.princ)continue;const fl=Math.max(minT[t],t==="Bloqueio"&&principal?Math.min(e.t,2):e.t,+(pisos[t]||0));if(v>fl)cand.push({k:"T",t,slack:v-fl})}
      if(e.cf){const fc=Math.max(minChi,e.cf,+(pisos.Chi||0)),ff=Math.max(minFdV,e.cf,+(pisos.FdV||0));if(!manter.includes("Chi")&&n.Chi>fc)cand.push({k:"Chi",slack:n.Chi-fc});if(!manter.includes("FdV")&&n.ForcaVontade>ff)cand.push({k:"FdV",slack:n.ForcaVontade-ff})}
      else if(e.t===0){const fc=Math.max(minChi,+(pisos.Chi||0)),ff=Math.max(minFdV,+(pisos.FdV||0));if(!manter.includes("Chi")&&n.Chi>fc)cand.push({k:"Chi",slack:n.Chi-fc});if(!manter.includes("FdV")&&n.ForcaVontade>ff)cand.push({k:"FdV",slack:n.ForcaVontade-ff})}
      if(!manter.includes("Saude")&&e.s<99&&n.Saude>e.s)cand.push({k:"S",slack:n.Saude-e.s});
      let melhor=null;
      for(const cd of cand){const x=JSON.parse(JSON.stringify(n));apply(x,cd);const np=pcOf(c,x);if(np<pc&&np>=fmin&&(!melhor||cd.slack>melhor.cd.slack))melhor={cd,np}}
      if(!melhor)for(const cd of cand){const x=JSON.parse(JSON.stringify(n));apply(x,cd);const np=pcOf(c,x);if(np<pc&&(!melhor||cd.slack>melhor.cd.slack))melhor={cd,np}}
      if(!melhor)break;apply(n,melhor.cd);pc=melhor.np;
    }
    if(pc<=fmax)break;
  }
  const mud=[];
  for(const [t,v] of tecs(n))if(v!==antes[t]||(t==="Foco"&&v!==orig.Foco))mud.push(`${t} ${t==="Foco"?orig.Foco:(tecs(orig).find(x=>x[0]===t)||[])[1]}→${v}`);
  const mud2=[];for(const [t,v] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o!==v)mud2.push(`${t} ${o}→${v}`)}
  if(n.Chi!==orig.Chi)mud2.push(`Chi ${orig.Chi}→${n.Chi}`);if(n.ForcaVontade!==orig.ForcaVontade)mud2.push(`FdV ${orig.ForcaVontade}→${n.ForcaVontade}`);if(n.Saude!==orig.Saude)mud2.push(`Saúde ${orig.Saude}→${n.Saude}`);
  console.log(`${f} ${n.Nome} [${n.Estilo}] PC ${orig.PC}→${pc} (faixa ${fmin}-${fmax}) ${pc>fmax?"!! NÃO CHEGOU":"ok"} | ${mud2.join(", ")}`);
  for(const l of xpl.relatorio(c,orig,n))console.log("  "+l);
  if(gravar){
    let s=src;const rep=(re,novo)=>{if(!re.test(s))throw new Error(f+" campo não achado "+re);s=s.replace(re,novo)};
    for(const [t,v] of tecs(n)){const o=(tecs(orig).find(x=>x[0]===t)||[])[1];if(o===v)continue;
      if((n.NovasTecnicas||[]).some(x=>x.Nome===t))rep(new RegExp(`(newCaracteristica\\("${t}", )${o}\\)`),`$1${v})`);else rep(new RegExp(`(\\n\\s+${t}: )${o}(,)`),`$1${v}$2`)}
    if(n.Chi!==orig.Chi)rep(new RegExp(`(\\n\\s+Chi: )${orig.Chi}(,)`),`$1${n.Chi}$2`);
    if(n.ForcaVontade!==orig.ForcaVontade)rep(new RegExp(`(\\n\\s+ForcaVontade: )${orig.ForcaVontade}(,)`),`$1${n.ForcaVontade}$2`);
    if(n.Saude!==orig.Saude)rep(new RegExp(`(\\n\\s+Saude: )${orig.Saude}(,)`),`$1${n.Saude}$2`);
    fs.writeFileSync(f,s);
  }
}
