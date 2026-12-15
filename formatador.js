'use strict';
// Autor: José Luiz de Sá Neto — ADVPL Guia Básico
// Formatador: refaz a indentação de um fonte ADVPL/TLPP.
//   - corpo da função 1 nível para dentro; Return final na coluna 0 (estilo da apostila)
//   - If/ElseIf/Else/EndIf, While/EndDo, For/Next, Do Case/Case/OtherWise/EndCase,
//     Begin Sequence/Recover/End Sequence, Begin Transaction, Class/EndClass
//   - linha continuada com ";" ganha 1 nível extra
//   - BeginSQL ... EndSQL: o SQL fica 1 nível para dentro, mantendo o alinhamento relativo entre as linhas
//   - comentários de bloco (/* */, Protheus.doc) e #Include/#Define não são tocados
// Devolve edições [{ inicio, fim, texto }] (só troca espaço do começo e apaga espaço do fim da linha).
const { mascarar } = require('./mascara');

const RE = {
    funcao: /^(?:(?:User|Static|Main)\s+)?Function\s+\w+|^(?:WS)?Method\s+\w+.*\bClass\b|^WSMethod\s+\w+\b[^(]*\bWSService\s+\w+/i,
    classe: /^(Class|WSRESTFUL|WSSERVICE|WSSTRUCT)\s+\w+/i,
    fimClasse: /^(EndClass|End[ \t]*WSRESTFUL|End[ \t]*WSSERVICE|End[ \t]*WSSTRUCT)\b/i,
    doCase: /^Do\s+Case\b/i,
    caso: /^(Case|OtherWise)\b/i,
    fimCase: /^EndCase\b/i,
    abre: /^(If|While|Do\s+While|For|Begin\s+Sequence|Begin\s+Transaction|BeginTran\b|Try)\b/i,
    meio: /^(Else|ElseIf|Recover|Catch|Finally)\b/i,
    fecha: /^(EndIf|EndDo|EndWhile|Next|End\s*Sequence|End\s*Transaction|EndTran\b|EndTry|End(\s+(If|Do|While|Case|Try))?)\b/i,
    retorno: /^Return\b/i,
    sqlIni: /^BeginSQL\b/i,
    sqlFim: /^EndSQL\b/i,
    diretiva: /^#/,
};

// "If(lX, 1, 2)" sozinho na linha é a função If() (como o IIf), não o comando If
function ifEmLinha(t) {
    const m = /^If\s*\(/i.exec(t);
    if (!m) { return false; }
    let prof = 0; let virgulas = 0;
    for (let i = m[0].length - 1; i < t.length; i++) {
        if (t[i] === '(') { prof++; } else if (t[i] === ')') { prof--; if (prof === 0) { return virgulas >= 2 && !t.slice(i + 1).trim(); } }
        else if (t[i] === ',' && prof === 1) { virgulas++; }
    }
    return false;
}

/**
 * opcoes: { indentacao: '    ' | '\t', corpoDaFuncao: true, returnNaColunaZero: true, linhaIni, linhaFim }
 */
function indentar(texto, opcoes = {}) {
    const un = opcoes.indentacao || '    ';
    const corpo = opcoes.corpoDaFuncao !== false;
    const retZero = opcoes.returnNaColunaZero !== false;
    const orig = texto.split('\n');
    const mask = mascarar(texto).split('\n');
    const novos = new Array(orig.length).fill(null);     // null = não mexer

    const ehCodigo = (i) => mask[i] !== undefined && mask[i].trim() !== '';
    const ehComentarioLinha = (i) => /^\s*(\/\/|&&)/.test(orig[i]);
    const proximoCodigo = (i) => { for (let k = i + 1; k < orig.length; k++) { if (ehCodigo(k)) { return k; } } return -1; };

    let nivel = 0;
    let pilha = [];
    let continua = false;
    let sql = null;      // { nivel, minRecuo }
    let dentroFuncao = false;

    for (let i = 0; i < orig.length; i++) {
        const t = mask[i].trim();
        const recuoOrig = /^[ \t]*/.exec(orig[i].replace(/\r$/, ''))[0];
        const conteudo = orig[i].replace(/\r$/, '').trim();
        const coloca = (n) => { novos[i] = conteudo ? un.repeat(Math.max(0, n)) + conteudo : ''; };

        // ----- SQL (a máscara apaga quase tudo dentro do BeginSQL)
        if (sql) {
            if (RE.sqlFim.test(conteudo)) { coloca(sql.nivel); sql = null; continue; }
            if (!conteudo) { novos[i] = ''; continue; }
            const extra = Math.max(0, recuoOrig.replace(/\t/g, '    ').length - sql.minRecuo);
            novos[i] = un.repeat(sql.nivel + 1) + ' '.repeat(extra) + conteudo;
            continue;
        }
        if (RE.sqlIni.test(conteudo)) {           // a máscara apaga a própria linha do BeginSQL
            coloca(nivel);
            let min = Infinity;
            for (let k = i + 1; k < orig.length && !RE.sqlFim.test(orig[k].trim()); k++) {
                if (orig[k].trim()) { min = Math.min(min, /^[ \t]*/.exec(orig[k])[0].replace(/\t/g, '    ').length); }
            }
            sql = { nivel, minRecuo: min === Infinity ? 0 : min };
            continue;
        }

        if (!conteudo) { novos[i] = ''; continue; }
        if (!ehCodigo(i)) {                      // só comentário
            if (ehComentarioLinha(i)) { coloca(nivel); }   // // comentário: acompanha o código
            continue;                                     // /* bloco */ e Protheus.doc: não mexe
        }
        if (RE.diretiva.test(t)) { continue; }

        if (continua) {                           // linha continuada com ";"
            // alinhamento feito à mão (mais fundo que o mínimo) é mantido
            const larg = (s) => s.replace(/\t/g, '    ').length;
            if (larg(recuoOrig) >= larg(un) * (nivel + 1)) { novos[i] = recuoOrig + conteudo; } else { coloca(nivel + 1); }
            continua = t.endsWith(';');
            continue;
        }
        continua = t.endsWith(';');

        if (RE.funcao.test(t)) {
            pilha = []; dentroFuncao = true;
            coloca(0);
            nivel = corpo ? 1 : 0;
        } else if (RE.classe.test(t) && !RE.funcao.test(t)) {
            pilha = []; dentroFuncao = false;
            coloca(0); nivel = 1;
            pilha.push({ tipo: 'classe', nivel: 0 });
        } else if (RE.fimClasse.test(t)) {
            pilha = []; coloca(0); nivel = 0;
        } else if (RE.doCase.test(t)) {
            coloca(nivel);
            pilha.push({ tipo: 'case', nivel });
            nivel += 1;
        } else if (RE.caso.test(t) && pilha.length && pilha[pilha.length - 1].tipo === 'case') {
            const topo = pilha[pilha.length - 1];
            coloca(topo.nivel + 1);
            nivel = topo.nivel + 2;
        } else if (RE.fimCase.test(t)) {
            const topo = pilha.pop() || { nivel: Math.max(0, nivel - 2) };
            coloca(topo.nivel); nivel = topo.nivel;
        } else if (RE.meio.test(t)) {
            const topo = pilha[pilha.length - 1] || { nivel: Math.max(0, nivel - 1) };
            coloca(topo.nivel); nivel = topo.nivel + 1;
        } else if (RE.fecha.test(t)) {
            const topo = pilha.pop() || { nivel: Math.max(0, nivel - 1) };
            coloca(topo.nivel); nivel = topo.nivel;
        } else if (RE.abre.test(t) && !ifEmLinha(t)) {
            coloca(nivel);
            pilha.push({ tipo: 'bloco', nivel });
            nivel += 1;
        } else if (RE.retorno.test(t) && dentroFuncao && !pilha.length && retZero && corpo) {
            // Return final da função na coluna 0; um Return no meio continua alinhado com o corpo
            const prox = proximoCodigo(i);
            const ultimo = prox === -1 || RE.funcao.test(mask[prox].trim()) || RE.classe.test(mask[prox].trim());
            coloca(ultimo ? 0 : nivel);
        } else {
            coloca(nivel);
        }
    }

    // transforma em edições (só as linhas que mudaram, dentro do intervalo pedido)
    const edits = [];
    let pos = 0;
    const ini = opcoes.linhaIni || 0;
    const fim = opcoes.linhaFim === undefined ? orig.length - 1 : opcoes.linhaFim;
    for (let i = 0; i < orig.length; i++) {
        const linha = orig[i].replace(/\r$/, '');
        if (i >= ini && i <= fim && novos[i] !== null && novos[i] !== linha) {
            edits.push({ inicio: pos, fim: pos + linha.length, texto: novos[i] });
        }
        pos += orig[i].length + 1;
    }
    return edits;
}

module.exports = { indentar };
