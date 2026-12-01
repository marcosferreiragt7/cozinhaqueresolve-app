// Publica somente os arquivos da página; documentos editoriais ficam no GitHub.
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, 'dist');
fs.mkdirSync(output, { recursive: true });
for (const file of ['index.html', 'assets', 'shared', 'oferta-config.js', 'oferta.js', 'funil-config.js', 'upgrade', 'obrigado']) {
  fs.cpSync(path.join(__dirname, file), path.join(output, file), { recursive: true });
}
console.log('Página Almoços Fitness preparada em dist.');
