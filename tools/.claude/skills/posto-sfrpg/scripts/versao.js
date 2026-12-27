// Edição de uma versão (age) de uma ficha de v2/: troca, no objeto literal da função da versão ou, se ela herda de outra,
// nas linhas "personagem.Campo = N;", os campos que mudaram (técnicas, Chi, FdV, Saúde e combo), sem mexer nas outras versões.
// Usado por elevar.js e reduzir.js ("<ficha>.js?age=<age>").
function funcaoDaVersao(src,age){
  const k=src.lastIndexOf("let npc"),k2=src.lastIndexOf("const npc"),disp=src.slice(k>=0?k:k2>=0?k2:0);let nome=null;
  if(age){for(const m of disp.matchAll(/(?:if|else if)\s*\(([^\n]*?)\)\s*\{?\s*npc\s*=\s*(\w+)\(/g))if(m[1].includes("'"+age+"'")&&!nome)nome=m[2]}
  else{const m=/else\s*\{?\s*npc\s*=\s*(\w+)\(/.exec(disp)||/^let npc;\s*npc\s*=\s*(\w+)\(/.exec(disp)||/^let npc\s*=\s*(\w+)\(/.exec(disp)||[...disp.matchAll(/npc\s*=\s*(?!calcPC)(\w+)\(/g)].pop()||/calcPC\((\w+)\(\)\)/.exec(disp);if(m)nome=m[1]}
  if(!nome)throw new Error("função da versão não achada ("+(age||"padrão")+")");
  const ini=src.indexOf("function "+nome+"(");if(ini<0)throw new Error("função "+nome+" não achada");
  const prox=src.slice(ini+10).search(/\nfunction |\nlet npc/);
  return {ini,fim:prox<0?src.length:ini+10+prox,nome};
}

function reescrever(f0,src,age,n,orig,tecs,comboTxt){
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
    if(n.Saude!==orig.Saude)set("Saude",orig.Saude,n.Saude);
    if(comboTxt){const re=/(\n\s+Combos: ")([^"]*)(")/;if(!herda&&re.test(corpo))corpo=corpo.replace(re,(m,a,b,d)=>a+(b?b+", ":"")+comboTxt+d);
      else{const ln=`\n    ${v}.Combos = (${v}.Combos ? ${v}.Combos + ", " : "") + "${comboTxt}";`,pos=corpo.search(new RegExp(`\\n\\s+${v}\\.Posto = `));const r=corpo.lastIndexOf("\n    return ");corpo=pos>=0?corpo.slice(0,pos)+ln+corpo.slice(pos):corpo.slice(0,r)+ln+corpo.slice(r)}}
    return src.slice(0,fn.ini)+corpo+src.slice(fn.fim);
}
module.exports={funcaoDaVersao,reescrever};
