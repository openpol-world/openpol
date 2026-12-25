// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Generates the SVGs of the symbol: node gerar.mjs
import fs from 'node:fs';
import { simbolo, assinatura, nome } from './simbolo.js';
const url = f => new URL(f, import.meta.url);
fs.mkdirSync(url('svg/'), { recursive: true });
const grava = (f, s) => fs.writeFileSync(url('svg/' + f), s + '\n');
grava('simbolo-noite.svg', simbolo('nucleo')); grava('simbolo-claro.svg', simbolo('nucleo', '#1d4db0', '#0f1931')); grava('simbolo-uma-cor.svg', simbolo('nucleo', 'currentColor', 'currentColor'));
grava('com-nome-noite.svg', assinatura()); grava('com-nome-claro.svg', assinatura('#1d4db0', '#0f1931')); grava('nome.svg', nome('currentColor'));
