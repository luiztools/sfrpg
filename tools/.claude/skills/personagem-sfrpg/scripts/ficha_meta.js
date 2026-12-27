const fs=require('fs'),vm=require('vm');
const nomes=JSON.parse(fs.readFileSync(0,'utf8'));const base=process.argv[2];
const P=require('../../posto-sfrpg/scripts/protegidas.js');
//oficial = ficha de personagem dos livros da White Wolf (mesma lista das fichas protegidas, posto-sfrpg/scripts/protegidas.js)
const oficial=n=>{const [pasta,arq]=n.split('?')[0].split('/');return pasta==='sf'?P.SF2_16.includes(arq):pasta==='rpg'&&[...P.OFICIAIS_RPG,...P.FIXAS_SF1,...P.FIXAS_SF2].includes(arq);};
const out={};
for(const n of nomes){
  try{
    const [arq,age]=n.split('?age='); //"sf/ryu" ou "sf/ryu?age=sfa"
    const code=fs.readFileSync(`${base}/${arq}.js`,'utf8').replace(/^\uFEFF/,'');
    const ctx=vm.createContext({getParameterByName:p=>p==='age'&&age||null,newCaracteristica:(Nome,Valor)=>({Nome,Valor}),calcPC:x=>x,calcXP:x=>x,console});
    const r=vm.runInContext(code+"\n;(typeof npc!=='undefined'?npc:null)",ctx);
    const c=Array.isArray(r)?r[0]:r;
    out[n]=c?{Nome:c.Nome,Estilo:c.Estilo,Posto:c.Posto,Divisao:c.Divisao,Todos:[].concat(r).map(x=>({Nome:x.Nome||'',Estilo:x.Estilo,Posto:x.Posto,Divisao:x.Divisao||''})),Ofc:oficial(n)}:null;
  }catch(e){out[n]={erro:String(e).slice(0,80)}}
}
console.log(JSON.stringify(out));
