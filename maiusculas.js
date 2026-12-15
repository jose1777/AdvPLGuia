'use strict';
// Autor: José Luiz de Sá Neto — ADVPL Guia Básico
// Arrumar maiúsculas: deixa palavras-chave, operadores, diretivas e funções conhecidas no padrão.
//   if / ENDIF / return      -> If / EndIf / Return
//   .t. / .and.              -> .T. / .And.
//   #include                 -> #Include
//   msginfo( / ALLTRIM(      -> MsgInfo( / AllTrim(      (só quando é chamada de função, com "(")
// Não mexe em textos entre aspas, comentários, SQL do BeginSQL, campos (SA1->A1_NOME) nem métodos (oObj:Metodo).
// Devolve edições [{ inicio, fim, texto }], como o formatador.
const { mascarar } = require('./mascara');

const PALAVRAS = [
    'If', 'Else', 'ElseIf', 'EndIf', 'While', 'EndDo', 'For', 'To', 'Step', 'Next', 'Do', 'Case', 'OtherWise', 'EndCase',
    'Local', 'Private', 'Public', 'Static', 'Default', 'Return', 'Function', 'User', 'Exit', 'Loop', 'Begin', 'Sequence',
    'Recover', 'End', 'Transaction', 'Nil', 'Self', 'Class', 'EndClass', 'Method', 'Constructor', 'From',
].reduce((o, p) => { o[p.toLowerCase()] = p; return o; }, Object.create(null));
const OPERADORES = { '.t.': '.T.', '.f.': '.F.', '.and.': '.And.', '.or.': '.Or.', '.not.': '.Not.' };
const DIRETIVAS = { include: 'Include', define: 'Define', ifdef: 'IfDef', ifndef: 'IfNDef', endif: 'EndIf', else: 'Else' };

// nomes das funções nativas mais usadas, com a grafia do TDN (AllTrim, MsgInfo, cValToChar...)
const FUNCOES = require('./funcoes.json').reduce((o, f) => { o[f.nome.toLowerCase()] = f.nome; return o; }, Object.create(null));

function maiusculas(texto) {
    const mask = mascarar(texto);
    const edits = [];
    const re = /\.(?:t|f|and|or|not)\.|^[ \t]*#[ \t]*[A-Za-z]+|(?<![\w.])[A-Za-z_]\w*/gim;
    let m;
    while ((m = re.exec(mask))) {
        const s = m[0];
        let novo = null;
        let ini = m.index;
        if (s.startsWith('.')) {                                  // .t. .and. ...
            novo = OPERADORES[s.toLowerCase()];
        } else if (s.includes('#')) {                             // #include #define ...
            const w = /[A-Za-z]+$/.exec(s)[0];
            ini = m.index + s.length - w.length;
            novo = DIRETIVAS[w.toLowerCase()] || null;
            if (novo && novo !== w) { edits.push({ inicio: ini, fim: ini + w.length, texto: novo }); }
            continue;
        } else {
            const antes = mask.slice(Math.max(0, m.index - 2), m.index);
            if (antes.endsWith('->') || antes.endsWith(':')) { continue; }     // campo de tabela / método
            const low = s.toLowerCase();
            const ehChamada = /^\s*\(/.test(mask.slice(m.index + s.length));
            novo = (ehChamada && FUNCOES[low]) || PALAVRAS[low] || null;
        }
        if (novo && novo !== s) { edits.push({ inicio: ini, fim: ini + s.length, texto: novo }); }
    }
    return edits;
}

module.exports = { maiusculas };
