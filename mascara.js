'use strict';
// Autor: José Luiz de Sá Neto
// Máscara usada pelo formatador: troca o conteúdo de strings e comentários por espaços
// (mantendo o tamanho e as quebras de linha). Copiada do ADVPL Guia completo (hungara.js).

const DIRETIVA = /^[ \t]*#[ \t]*(include|define|undef|ifdef|ifndef|if|else|elif|endif|xtranslate|translate|xcommand|command|pragma|error|line)\b/i;

function mascarar(texto) {
    const s = texto.split('');
    let i = 0;
    let bloco = false;
    let sql = false;
    let inicioLinha = true;
    while (i < s.length) {
        const ch = s[i];
        if (inicioLinha) {
            inicioLinha = false;
            const resto = texto.slice(i, texto.indexOf('\n', i) === -1 ? texto.length : texto.indexOf('\n', i));
            if (!bloco && /^\s*BeginSQL\b/i.test(resto)) { sql = true; }
            else if (sql && /^\s*EndSQL\b/i.test(resto)) { sql = false; i += resto.length; continue; }
            if (sql) {      // linha de SQL: apaga tudo menos o miolo dos %Exp:...%
                const manter = new Set();
                const re = /%Exp:([^%\n]*)%/gi;
                let m;
                while ((m = re.exec(resto))) {
                    const ini = m.index + 5;
                    for (let k = 0; k < m[1].length; k++) { manter.add(ini + k); }
                }
                for (let k = 0; k < resto.length; k++) { if (!manter.has(k)) { s[i + k] = ' '; } }
                i += resto.length;
                continue;
            }
            // * no começo da linha também é comentário (estilo Clipper), a não ser que a linha
            // anterior termine com ; (aí é continuação de uma conta: nA ;\n * nB)
            const asterisco = /^[ \t]*\*/.exec(resto);
            if (!bloco && asterisco && !/;[ \t]*\r?\n?$/.test(texto.slice(Math.max(0, texto.lastIndexOf('\n', i - 2)), i))) {
                for (let k = asterisco[0].length - 1; k < resto.length; k++) { if (s[i + k] !== '\r') { s[i + k] = ' '; } }
                i += resto.length;
                continue;
            }
            // "# comentário" (costume de Python): apaga o resto da linha, mas mantém o # para o aviso
            const hash = /^[ \t]*#/.exec(resto);
            if (!bloco && hash && !DIRETIVA.test(resto)) {
                for (let k = hash[0].length; k < resto.length; k++) { s[i + k] = ' '; }
                i += resto.length;
                continue;
            }
        }
        if (ch === '\n') { inicioLinha = true; i++; continue; }
        if (bloco) {
            if (ch === '*' && s[i + 1] === '/') { s[i] = s[i + 1] = ' '; i += 2; bloco = false; continue; }
            s[i] = ' '; i++; continue;
        }
        if (ch === '/' && s[i + 1] === '*') { bloco = true; s[i] = s[i + 1] = ' '; i += 2; continue; }
        if ((ch === '/' && s[i + 1] === '/') || (ch === '&' && s[i + 1] === '&')) {
            while (i < s.length && s[i] !== '\n') { s[i] = ' '; i++; }
            continue;
        }
        // [texto] também é string, quando o [ não vem logo depois de um nome, ) ou ] (aí é índice: aX[1])
        if (ch === '[') {
            let j = i - 1;
            while (j >= 0 && (s[j] === ' ' || s[j] === '\t')) { j--; }
            const antes = j >= 0 && s[j] !== '\n' ? s[j] : '';
            const indice = /[\w)\]}]/.test(antes) && !/(^|[^\w])return$/i.test(texto.slice(Math.max(0, j - 7), j + 1));
            const fecha = texto.indexOf(']', i);
            const nl = texto.indexOf('\n', i);
            if (!indice && fecha !== -1 && (nl === -1 || fecha < nl)) {
                for (let k = i + 1; k < fecha; k++) { s[k] = ' '; }
                i = fecha + 1;
                continue;
            }
        }
        if (ch === '"' || ch === "'") {
            s[i] = ' '; i++;
            while (i < s.length && s[i] !== ch && s[i] !== '\n') { s[i] = ' '; i++; }
            if (s[i] === ch) { s[i] = ' '; i++; }
            continue;
        }
        i++;
    }
    return s.join('');
}


module.exports = { mascarar };
