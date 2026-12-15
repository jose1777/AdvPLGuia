'use strict';
// ADVPL Guia Básico — Beta 1
// Autor: José Luiz de Sá Neto
// Menu lateral com duas ações:
//   1. Indentar o fonte          (usa o formatador.js do ADVPL Guia completo)
//   2. Pesquisar função no TDN   (abre a busca do TDN no navegador)
// O snippet "PRW" (arquivo básico do fonte) fica em snippets/advpl.code-snippets.
const vscode = require('vscode');
const formatador = require('./formatador');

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

async function indentar() {
    const editor = vscode.window.activeTextEditor;
    if (!editor || !ehAdvpl(editor.document)) {
        vscode.window.showInformationMessage('Abra um fonte ADVPL (.prw, .tlpp...) para indentar.');
        return;
    }
    const edits = textEdits(editor.document, editor.options);
    if (!edits.length) { vscode.window.showInformationMessage('A indentação já está certinha.'); return; }
    const we = new vscode.WorkspaceEdit();
    we.set(editor.document.uri, edits);
    await vscode.workspace.applyEdit(we);
    vscode.window.showInformationMessage(`${edits.length} linha(s) reindentada(s).`);
}

async function buscarTDN(termo) {
    let sugestao = '';
    const editor = vscode.window.activeTextEditor;
    if (editor) {   // palavra selecionada ou embaixo do cursor
        const sel = editor.document.getText(editor.selection).trim();
        const r = editor.document.getWordRangeAtPosition(editor.selection.active, /[A-Za-z_]\w*/);
        sugestao = sel && !sel.includes('\n') ? sel : (r ? editor.document.getText(r) : '');
    }
    const q = typeof termo === 'string' ? termo : await vscode.window.showInputBox({
        title: 'Pesquisar no TDN',
        prompt: 'Nome da função (ex.: SubStr, MsgInfo, DbSeek)',
        value: sugestao,
    });
    if (q && q.trim()) { vscode.env.openExternal(vscode.Uri.parse(linkTDN(q.trim()))); }
}

// menu lateral: só as duas ações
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
        item('Pesquisar função no TDN', 'advplGuiaBasico.buscarTDN', 'search', 'Abre a documentação oficial da TOTVS no navegador'),
    ];
    return { getTreeItem: (t) => t, getChildren: (t) => (t ? [] : itens) };
}

function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('advplGuiaBasico.indentar', indentar),
        vscode.commands.registerCommand('advplGuiaBasico.buscarTDN', buscarTDN),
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
