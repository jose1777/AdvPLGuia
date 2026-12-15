'use strict';
// ADVPL Guia Básico — versão 1.0.0
// Autor: José Luiz de Sá Neto
// Menu lateral com três ações:
//   1. Indentar o fonte          (formatador.js)
//   2. Arrumar maiúsculas        (maiusculas.js: if -> If, endif -> EndIf, msginfo( -> MsgInfo()
//   3. Pesquisar função no TDN   (lista com as funções + o que a pessoa digitar; abre o TDN no navegador)
// No clique direito do código: "Pesquisar no TDN" com a palavra selecionada ou embaixo do cursor.
// Os snippets (PRW, if, for, whileeof, reclockinc...) ficam em snippets/advpl.code-snippets.
const vscode = require('vscode');
const formatador = require('./formatador');
const { maiusculas } = require('./maiusculas');
const FUNCOES = require('./funcoes.json');     // [{ nome, chamada, descricao }]

const LINGUAGENS = ['advpl', 'tlpp'];
const EXTENSOES = /\.(prw|prx|prg|tlpp)$/i;
const ehAdvpl = (doc) => LINGUAGENS.includes(doc.languageId) || EXTENSOES.test(doc.fileName);
const linkTDN = (nome) => `https://tdn.totvs.com/dosearchsite.action?queryString=${encodeURIComponent(nome)}`;

// mesma unidade de recuo que o editor está usando (tab ou N espaços)
function opcoes(opcoesEditor) {
    const un = opcoesEditor && opcoesEditor.insertSpaces === false ? '\t' : ' '.repeat(Number(opcoesEditor && opcoesEditor.tabSize) || 4);
    return { indentacao: un };
}

function textEdits(doc, opcoesEditor, range) {
    const op = opcoes(opcoesEditor);
    if (range) { op.linhaIni = range.start.line; op.linhaFim = range.end.line; }
    return formatador.indentar(doc.getText(), op).map((e) =>
        vscode.TextEdit.replace(new vscode.Range(doc.positionAt(e.inicio), doc.positionAt(e.fim)), e.texto));
}

// fonte ADVPL aberto no editor (ou avisa e devolve undefined)
function editorAdvpl(acao) {
    const editor = vscode.window.activeTextEditor;
    if (!editor || !ehAdvpl(editor.document)) {
        vscode.window.showInformationMessage(`Abra um fonte ADVPL (.prw, .tlpp...) para ${acao}.`);
        return undefined;
    }
    return editor;
}

// aplica tudo numa edição só (um Ctrl+Z desfaz)
async function aplicar(doc, edits) {
    const we = new vscode.WorkspaceEdit();
    we.set(doc.uri, edits);
    await vscode.workspace.applyEdit(we);
}

async function indentar() {
    const editor = editorAdvpl('indentar');
    if (!editor) { return; }
    const edits = textEdits(editor.document, editor.options);
    if (!edits.length) { vscode.window.showInformationMessage('A indentação já está certinha.'); return; }
    await aplicar(editor.document, edits);
    vscode.window.showInformationMessage(`${edits.length} linha(s) reindentada(s).`);
}

async function arrumarMaiusculas() {
    const editor = editorAdvpl('arrumar as maiúsculas');
    if (!editor) { return; }
    const doc = editor.document;
    const edits = maiusculas(doc.getText()).map((e) =>
        vscode.TextEdit.replace(new vscode.Range(doc.positionAt(e.inicio), doc.positionAt(e.fim)), e.texto));
    if (!edits.length) { vscode.window.showInformationMessage('As palavras-chave já estão no padrão.'); return; }
    await aplicar(doc, edits);
    vscode.window.showInformationMessage(`${edits.length} palavra(s) ajustada(s) (If, EndIf, MsgInfo...).`);
}

const abrirTDN = (termo) => vscode.env.openExternal(vscode.Uri.parse(linkTDN(termo)));

// palavra selecionada (de uma linha só) ou a que está embaixo do cursor
function palavraDoEditor() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) { return ''; }
    const sel = editor.document.getText(editor.selection).trim();
    if (sel && !sel.includes('\n')) { return sel; }
    const r = editor.document.getWordRangeAtPosition(editor.selection.active, /[A-Za-z_]\w*/);
    return r ? editor.document.getText(r) : '';
}

// Lista com autocomplete: as funções nativas (nome, chamada e o que faz) e, no topo,
// "Pesquisar <o que foi digitado>" para buscar qualquer outra coisa no TDN.
function escolherNoTDN(sugestao = '') {
    return new Promise((resolve) => {
        const qp = vscode.window.createQuickPick();
        qp.title = 'Pesquisar no TDN';
        qp.placeholder = 'Digite o nome ou o que a função faz (ex.: SubStr, MsgInfo, "espaços", "data")';
        qp.matchOnDescription = true;
        qp.matchOnDetail = true;
        const funcoes = FUNCOES.map((f) => ({ label: f.nome, description: f.chamada, detail: f.descricao, termo: f.nome }));
        const montar = (texto) => {
            const t = texto.trim();
            const exata = t && FUNCOES.some((f) => f.nome.toLowerCase() === t.toLowerCase());
            qp.items = t && !exata
                ? [{ label: `$(search) Pesquisar "${t}" no TDN`, alwaysShow: true, termo: t }, ...funcoes]
                : funcoes;
        };
        montar(sugestao);
        qp.value = sugestao;
        qp.onDidChangeValue(montar);
        let escolhido;
        qp.onDidAccept(() => {
            const item = qp.selectedItems[0] || qp.activeItems[0];
            escolhido = item ? item.termo : qp.value.trim();
            qp.hide();
        });
        qp.onDidHide(() => { qp.dispose(); resolve(escolhido); });
        qp.show();
    });
}

// menu lateral e paleta: abre a lista já com a palavra do editor
async function buscarTDN(termo) {
    const q = typeof termo === 'string' ? termo : await escolherNoTDN(palavraDoEditor());
    if (q && q.trim()) { abrirTDN(q.trim()); }
}

// clique direito no código: pesquisa direto a palavra selecionada ou embaixo do cursor
async function buscarTDNSelecao() {
    const palavra = palavraDoEditor();
    if (palavra) { abrirTDN(palavra); } else { await buscarTDN(); }
}

// menu lateral: as três ações
function criarMenu() {
    const item = (label, comando, icone, dica) => {
        const t = new vscode.TreeItem(label);
        t.iconPath = new vscode.ThemeIcon(icone);
        t.tooltip = dica;
        t.command = { command: comando, title: label };
        return t;
    };
    const itens = [
        item('Indentar o fonte', 'advplGuiaBasico.indentar', 'list-tree', 'Arruma o recuo de If/While/For/Case... do fonte aberto'),
        item('Arrumar maiúsculas', 'advplGuiaBasico.maiusculas', 'case-sensitive', 'Deixa no padrão: if -> If, endif -> EndIf, .t. -> .T., msginfo( -> MsgInfo('),
        item('Pesquisar função no TDN', 'advplGuiaBasico.buscarTDN', 'search', 'Abre a documentação oficial da TOTVS no navegador'),
    ];
    return { getTreeItem: (t) => t, getChildren: (t) => (t ? [] : itens) };
}

function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('advplGuiaBasico.indentar', indentar),
        vscode.commands.registerCommand('advplGuiaBasico.maiusculas', arrumarMaiusculas),
        vscode.commands.registerCommand('advplGuiaBasico.buscarTDN', buscarTDN),
        vscode.commands.registerCommand('advplGuiaBasico.buscarTDNSelecao', buscarTDNSelecao),
        vscode.window.createTreeView('advplGuiaBasico.menu', { treeDataProvider: criarMenu() }),
    );
    // Shift+Alt+F (Mac: Shift+Option+F) também indenta
    const provedor = {
        provideDocumentFormattingEdits: (doc, op) => textEdits(doc, op),
        provideDocumentRangeFormattingEdits: (doc, range, op) => textEdits(doc, op, range),
    };
    for (const lang of LINGUAGENS) {
        context.subscriptions.push(
            vscode.languages.registerDocumentFormattingEditProvider(lang, provedor),
            vscode.languages.registerDocumentRangeFormattingEditProvider(lang, provedor),
        );
    }
}

function deactivate() {}

module.exports = { activate, deactivate };
