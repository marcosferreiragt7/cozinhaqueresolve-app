const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  new vm.Script(match[1]);
}
for (const match of html.matchAll(/(?:src|href)="((?:assets|shared)\/[^\"]+)"/g)) {
  if (!fs.existsSync(path.resolve(__dirname, match[1]))) throw new Error('Arquivo ausente: ' + match[1]);
}
for (const match of html.matchAll(/url\((shared\/[^)]+)\)/g)) {
  if (!fs.existsSync(path.resolve(__dirname, match[1]))) throw new Error('Fonte ausente: ' + match[1]);
}
for (const fragment of html.matchAll(/href="#([^\"]+)"/g)) {
  if (!html.includes('id="' + fragment[1] + '"')) throw new Error('Destino ausente: ' + fragment[1]);
}
console.log('OK: sintaxe JavaScript, arquivos locais e destinos dos links.');
