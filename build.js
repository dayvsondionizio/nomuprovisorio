// Gera o site da Vercel a partir da página em clientes/.
// A página é escrita como fragmento; aqui ela ganha o documento completo
// e vai para public/index.html (raiz do endereço).
const fs = require("fs");
const path = require("path");

const PAGINA = "nomu-98.html";

const out = path.join(__dirname, "public");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const head =
  '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  '<meta name="robots" content="noindex,nofollow">' +
  "<style>:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}" +
  "body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>\n";

const frag = fs.readFileSync(path.join(__dirname, "clientes", PAGINA), "utf8");
fs.writeFileSync(path.join(out, "index.html"), head + frag + "\n</body></html>\n");
fs.writeFileSync(path.join(out, "robots.txt"), "User-agent: *\nDisallow: /\n");
console.log(`clientes/${PAGINA} -> /`);
