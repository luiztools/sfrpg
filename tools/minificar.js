// Minifica manobras.js, manobras-meta.js e scripts.js em <nome>-AAAAMMDDhhmm.min.js (horário de São Paulo)
// e aponta para eles v2/_framework.html, gerador.html e personagem.html (v2/_maneuvers.php acha o mais recente sozinho).
// O timestamp no nome substitui o cache-buster ?date=. Arquivo cuja minificação não mudou mantém o nome antigo;
// as versões minificadas anteriores são apagadas da pasta (no servidor, wp_ftp_minificados do wp.sh sobe as novas e apaga as antigas).
//
// Uso (na pasta tools/): node minificar.js
//
// Só mangle (-m), sem compress: o compress troca true por !0 e quebra a leitura do objeto em v2/_maneuvers.php.
// O BOM do UTF-8 é mantido no arquivo minificado, como nos originais.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const dir = __dirname;
const arquivos = ["manobras", "manobras-meta", "scripts"];
const paginas = ["v2/_framework.html", "gerador.html", "personagem.html"];
const BOM = "﻿";

const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
}).formatToParts(new Date()).map(x => [x.type, x.value]));
const ts = `${p.year}${p.month}${p.day}${p.hour}${p.minute}`;

const minificados = {};
for (const nome of arquivos) {
    const re = new RegExp(`^${nome}-(\\d{12})\\.min\\.js$`);
    const antigos = fs.readdirSync(dir).filter(f => re.test(f)).sort();
    const min = BOM + execFileSync("npx", ["--yes", "terser@5", `${nome}.js`, "-m"], { cwd: dir, encoding: "utf8" });
    const ultimo = antigos[antigos.length - 1];
    let destino;
    if (ultimo && fs.readFileSync(path.join(dir, ultimo), "utf8") === min) {
        destino = ultimo;
        console.log(`${nome}.js sem mudanças: ${destino}`);
    } else {
        destino = `${nome}-${ts}.min.js`;
        fs.writeFileSync(path.join(dir, destino), min, "utf8");
        console.log(`${nome}.js -> ${destino}`);
    }
    for (const f of antigos) if (f !== destino) { fs.unlinkSync(path.join(dir, f)); console.log(`  apagado ${f}`); }
    minificados[nome] = destino;
}

for (const pagina of paginas) {
    const arq = path.join(dir, pagina);
    const antes = fs.readFileSync(arq, "utf8");
    let html = antes;
    for (const nome of arquivos) {
        const re = new RegExp(`(["/])${nome}(?:-\\d{12}\\.min)?\\.js(?:\\?date=\\d+)?"`, "g");
        html = html.replace(re, `$1${minificados[nome]}"`);
    }
    if (html !== antes) { fs.writeFileSync(arq, html, "utf8"); console.log(`${pagina} atualizado`); }
}
