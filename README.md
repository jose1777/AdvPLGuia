<p align="center">
  <img src="media/icone.png" alt="ADVPL Guia Básico" width="120">
</p>

<h1 align="center">ADVPL Guia Básico</h1>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=jose1777.advpl-guia-basico"><img src="https://img.shields.io/badge/VS%20Code%20Marketplace-instalar-007ACC.svg" alt="Instalar pelo VS Code Marketplace"></a>
  <a href="https://github.com/jose1777/AdvPLGuia"><img src="https://img.shields.io/badge/GitHub-c%C3%B3digo--fonte-181717.svg" alt="Código-fonte no GitHub"></a>
  <a href="https://github.com/jose1777/AdvPLGuia/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/licen%C3%A7a-PolyForm%20Strict%201.0.0-red.svg" alt="Licença PolyForm Strict 1.0.0"></a>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=jose1777.advpl-guia-basico"><b>Instalar pelo Marketplace</b></a> ·
  <a href="https://github.com/jose1777/AdvPLGuia"><b>Código-fonte no GitHub</b></a> ·
  <a href="https://github.com/jose1777/AdvPLGuia/issues"><b>Reportar um problema</b></a>
</p>

<p align="center">
  Extensão para <b>VS Code</b> que ajuda quem escreve <b>ADVPL / TLPP</b> (Protheus) no dia a dia.<br>
  Desenvolvida por <b>José Luiz de Sá Neto</b>.
</p>

---

> ⚠️ **Aviso:** esta extensão é fornecida **"como está"**, sem garantia. O uso é por sua conta e risco. Leia o [Aviso de responsabilidade](#aviso-de-responsabilidade) antes de usar.

## Sobre

O **ADVPL Guia Básico** é a versão enxuta do *ADVPL Guia*, criado por **José Luiz de Sá Neto** enquanto estudava ADVPL. A ideia é ter no VS Code só o essencial:

1. **Indentar o fonte:** arruma o recuo de `If`, `While`, `For`, `Do Case`, `Begin Sequence` e outros blocos.
2. **Arrumar maiúsculas:** deixa palavras-chave e funções no padrão (`if` → `If`, `endif` → `EndIf`, `msginfo(` → `MsgInfo(`).
3. **Pesquisar função no TDN:** lista com autocomplete das funções nativas; abre a documentação oficial da TOTVS.
4. **Clique direito → Pesquisar no TDN:** pesquisa direto a palavra selecionada no código.
5. **97 snippets:** o `PRW` com o arquivo básico de um fonte novo e atalhos para `If`, `For`, `While`, `RecLock`, `BeginSQL`, telas e mais.

## Como usar

### 1. Indentar o fonte
Clique no ícone do **ADVPL Guia Básico** na barra da esquerda e escolha **Indentar o fonte**.
Também funciona com `Shift+Alt+F` (Mac: `Shift+Option+F`). Para indentar só um trecho, selecione-o e use *Formatar seleção*.

**Antes:**
```advpl
User Function Teste()
Local nX := 0
If nX == 0
MsgInfo("oi")
Else
For nX := 1 To 3
ConOut("x")
Next
EndIf
Return
```

**Depois:**
```advpl
User Function Teste()
    Local nX := 0
    If nX == 0
        MsgInfo("oi")
    Else
        For nX := 1 To 3
            ConOut("x")
        Next
    EndIf
Return
```

### 2. Arrumar maiúsculas
Clique em **Arrumar maiúsculas** no menu lateral. Ele deixa no padrão:

| Antes | Depois |
|---|---|
| `if`, `ELSEIF`, `endif`, `while`, `enddo`, `return` | `If`, `ElseIf`, `EndIf`, `While`, `EndDo`, `Return` |
| `local`, `static`, `user function` | `Local`, `Static`, `User Function` |
| `.t.`, `.f.`, `.and.`, `.or.` | `.T.`, `.F.`, `.And.`, `.Or.` |
| `#include`, `#define` | `#Include`, `#Define` |
| `msginfo(`, `ALLTRIM(`, `cvaltochar(` | `MsgInfo(`, `AllTrim(`, `cValToChar(` (190 funções nativas) |

Não mexe em textos entre aspas, comentários, no SQL do `BeginSQL`, em campos de tabela (`SA1->A1_NOME`) nem em métodos (`oObj:Metodo()`). Um `Cmd+Z` desfaz tudo.

### 3. Pesquisar função no TDN

**Pelo menu lateral:** clique em **Pesquisar função no TDN**. Abre uma lista com autocomplete das 190 funções nativas mais usadas, cada uma com a chamada e o que faz:

```
AllTrim     AllTrim(cTexto)
            Remove os espaços do início e do fim do texto.
```

- Dá para buscar pelo **nome** (`subs` acha `SubStr`) ou pelo **que a função faz** (`espaços` acha `AllTrim`).
- A lista já abre com a palavra que está embaixo do cursor.
- Para buscar algo que não está na lista, a primeira opção é sempre **Pesquisar "o que você digitou" no TDN**.

**Pelo clique direito no código:** selecione uma palavra (ou só deixe o cursor em cima dela), clique com o botão direito e escolha **Pesquisar no TDN**. A página do [TDN](https://tdn.totvs.com) abre direto no navegador, sem perguntar nada.

### 4. Snippets

#### `PRW`: arquivo básico
Num arquivo `.prw` novo, digite `PRW` e aperte `Tab`:

```advpl
#Include "TOTVS.ch"

/*/{Protheus.doc} NomeDoArquivo
Descricao da funcao
@type User Function
@author Autor
@since 15/12/2026
@version 1.0
@return Nil
/*/
User Function NomeDoArquivo()
    Local cVar := ""

Return
```

O nome da função vem do nome do arquivo. Use `Tab` para pular entre os campos: nome, descrição, autor e variável.

#### Os outros 96
Digite o atalho e aperte `Tab`. Os principais:

| Grupo | Atalhos |
|---|---|
| Funções | `ufunc`, `sfunc`, `default`, `return`, `local`, `private`, `include`, `pe` |
| Decisão | `if`, `ifelse`, `ifelseif`, `docase`, `iif` |
| Laços | `for`, `forstep`, `forarr`, `while`, `dowhile`, `exit`, `loop` |
| Tabelas | `dbseek`, `whileeof`, `posicione`, `reclockinc`, `reclockalt`, `reclockdel`, `getarea`, `transaction` |
| SQL | `beginsql`, `query`, `tcgenqry`, `tmptable` |
| Mensagens | `msginfo`, `msgyesno`, `fwalert`, `fwyesno`, `fwinput`, `conout`, `varinfo` |
| Texto e números | `substr`, `alltrim`, `strtran`, `at`, `strtokarr`, `cvaltochar`, `val`, `strzero`, `transform`, `round` |
| Arrays e JSON | `array`, `aadd`, `ascan`, `asort`, `json` |
| Datas | `date`, `dtoc` |
| Telas | `dialog`, `say`, `msget`, `button`, `combobox`, `checkbox`, `parambox`, `mbrowse`, `axcadastro`, `fwmbrowse`, `mvc`, `pemvc` |
| Sistema | `supergetmv`, `pergunte`, `getsxenum`, `existcpo`, `tamsx3`, `execauto`, `rpcsetenv`, `prepare` |
| Erros e arquivos | `errorblock`, `trytlpp`, `fcreate`, `ftfuse`, `file` |
| Exportação | `dlgtoexcel`, `copyto` |

Comece a digitar e o VS Code mostra a lista com a explicação de cada um.

As três ações também ficam na paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`), em **ADVPL Guia Básico**.

## Como o código funciona

```
advpl-guia-basico/
├── package.json                  manifesto: linguagem, comandos, menu lateral e snippets
├── extension.js                  ponto de entrada: registra os comandos, o menu e o formatador
├── maiusculas.js                 regras do Arrumar maiúsculas
├── funcoes.json                  190 funções nativas: nome, chamada e o que faz (lista do TDN e Arrumar maiúsculas)
├── formatador.js                 regras de indentação
├── mascara.js                    esconde strings e comentários antes de indentar e de arrumar maiúsculas
├── snippets/advpl.code-snippets  97 snippets (PRW, if, for, reclockinc...)
├── media/                        ícone da extensão e da barra lateral
└── .github/workflows/publicar.yml publica na loja sozinho quando a versão do package.json muda
```

### `package.json`
É o manifesto que o VS Code lê antes de rodar qualquer código. Ele declara:
- a linguagem **ADVPL** para os arquivos `.prw`, `.prx`, `.prg` e `.tlpp`, para a extensão funcionar mesmo sem o TDS instalado;
- os dois comandos (`advplGuiaBasico.indentar` e `advplGuiaBasico.buscarTDN`);
- o ícone na barra da esquerda (`viewsContainers`) e a lista **Menu** dentro dele (`views`);
- o arquivo de snippets;
- quando a extensão liga: ao abrir um fonte ADVPL/TLPP (`activationEvents`).

### `extension.js`
É o primeiro arquivo que o VS Code executa, pela função `activate`. Ele:
- **registra os comandos** e liga cada um à sua função;
- **cria o menu lateral** (`criarMenu`): uma lista (TreeView) com três itens, cada um chamando um comando;
- **registra o formatador** para `advpl` e `tlpp`, por isso `Shift+Alt+F` indenta o fonte ou a seleção.

Funções principais:

| Função | O que faz |
|---|---|
| `indentar()` | Pega o fonte aberto, pede ao `formatador.js` as linhas a mudar e aplica todas numa edição só, que dá para desfazer com `Ctrl+Z`. |
| `opcoes()` | Usa o mesmo recuo do editor: tab ou N espaços (4 por padrão). |
| `textEdits()` | Converte o resultado do formatador (posições no texto) em edições do VS Code. Também atende o *Formatar seleção*. |
| `arrumarMaiusculas()` | Pede ao `maiusculas.js` as palavras a trocar e aplica todas numa edição só. |
| `buscarTDN()` | Abre a lista com autocomplete (`escolherNoTDN`), já com a palavra do editor, e abre `tdn.totvs.com` com a busca. |
| `escolherNoTDN()` | Monta a lista (QuickPick) com as funções do `funcoes.json` e, no topo, a opção de pesquisar o texto digitado. |
| `buscarTDNSelecao()` | Usado no clique direito: pesquisa direto a palavra selecionada ou embaixo do cursor. |

### `formatador.js`
Faz a indentação. Lê o fonte linha a linha e guarda o **nível** atual numa pilha:
- `User Function` / `Static Function` / `Method` → linha na coluna 0, corpo 1 nível para dentro;
- `If`, `While`, `For`, `Begin Sequence`, `Try`... → abrem um nível;
- `Else`, `ElseIf`, `Recover`, `Catch` → voltam ao nível do bloco e reabrem;
- `EndIf`, `EndDo`, `Next`, `End Sequence`... → fecham o nível;
- `Do Case` / `Case` / `OtherWise` / `EndCase` → cada `Case` 1 nível para dentro do `Do Case`, e o código dele mais 1;
- `Return` final da função → coluna 0, como na apostila;
- linha que continua com `;` → 1 nível extra;
- `BeginSQL ... EndSQL` → o SQL vai 1 nível para dentro, mantendo o alinhamento entre as linhas;
- `#Include`, `#Define` e comentários de bloco (`/* */`, Protheus.doc) → não são alterados.

Ele não altera o texto das linhas: só troca o espaço do começo e tira o espaço do fim. O resultado é uma lista de trocas `{ inicio, fim, texto }`, e o `extension.js` aplica essa lista.

### `maiusculas.js`
Procura no fonte, já mascarado, três tipos de palavra:
- **operadores** `.t.`, `.f.`, `.and.`, `.or.`, `.not.`;
- **diretivas** depois de `#` (`include`, `define`, `ifdef`...);
- **palavras soltas**: se for palavra-chave (`if`, `endif`, `local`...), usa a grafia da lista `PALAVRAS`; se vier seguida de `(` e for uma função conhecida, usa a grafia do `funcoes.json`.

Pula o que vem depois de `->` (campo de tabela) e de `:` (método de objeto). Como o formatador, devolve uma lista de trocas `{ inicio, fim, texto }` e só troca a palavra, sem mexer no resto da linha.

### `mascara.js`
Antes de indentar ou arrumar maiúsculas, a extensão precisa saber o que é código. Sem isso, um `If` escrito dentro de um texto (`"If you..."`) ou de um comentário abriria um bloco. A função `mascarar()` troca por espaços o conteúdo de:
- strings (`"..."`, `'...'` e `[...]`);
- comentários (`//`, `&&`, `/* */` e `*` no começo da linha);
- o SQL entre `BeginSQL` e `EndSQL`.

O tamanho do texto não muda, então as posições continuam as mesmas do fonte original.

### `snippets/advpl.code-snippets`
Arquivo JSON com os 97 snippets: cada um tem o atalho (`prefix`), o texto que entra (`body`) e a explicação (`description`). O `PRW` usa variáveis do VS Code: `TM_FILENAME_BASE` para o nome do arquivo e `CURRENT_DATE`, `CURRENT_MONTH` e `CURRENT_YEAR` para a data do `@since`.

## Instalar

### Pelo VS Code Marketplace (recomendado)
1. No VS Code, abra **Extensões** (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Busque **ADVPL Guia Básico**.
3. Clique em **Instalar**.

Ou abra direto a página da extensão: **[ADVPL Guia Básico no Marketplace](https://marketplace.visualstudio.com/items?itemName=jose1777.advpl-guia-basico)**.

Pelo terminal:
```bash
code --install-extension jose1777.advpl-guia-basico
```

### Gerar o pacote a partir do código-fonte

> Este README explica como o código funciona para fins de estudo. Gerar o pacote para uso próprio e não comercial é permitido; distribuir o pacote ou versões alteradas, não.

Precisa do [Node.js](https://nodejs.org) para gerar o pacote:

```bash
npx @vscode/vsce package
```

Isso cria o `advpl-guia-basico-1.1.0.vsix`. No VS Code: **Extensões** → `...` → **Instalar do VSIX…**.

Não instale junto com o *ADVPL Guia* completo: os dois indentam o fonte e um pode atrapalhar o outro.

## Autor

**José Luiz de Sá Neto**: criou e mantém o ADVPL Guia e esta versão básica.

- GitHub: [@jose1777](https://github.com/jose1777)
- Marketplace: [publisher jose1777](https://marketplace.visualstudio.com/publishers/jose1777)

## Aviso de responsabilidade

Esta extensão é um projeto pessoal, gratuito e sem fins comerciais. Ao instalar ou usar o **ADVPL Guia Básico**, você concorda que:

1. **O software é fornecido "como está"** (*as is*), sem garantia de qualquer tipo, expressa ou implícita, inclusive de funcionamento, de ausência de erros ou de adequação a uma finalidade específica.
2. **O uso é por sua conta e risco.** Você é o único responsável pelos fontes em que usar a extensão e pelo que fizer com eles.
3. **O autor não se responsabiliza** por erros, falhas, perda de dados, fontes alterados ou danificados, problemas de compilação, paradas de sistema, prejuízos financeiros ou quaisquer outros danos, diretos ou indiretos, decorrentes do uso ou da impossibilidade de uso da extensão.
4. **Mantenha cópia dos seus fontes.** Use controle de versão (por exemplo, Git) ou faça backup antes de usar qualquer ferramenta que altere arquivos.
5. **Revise as alterações** antes de salvar, compilar ou levar qualquer fonte para produção. A indentação pode ser desfeita com `Ctrl+Z` (Mac: `Cmd+Z`) antes de salvar.
6. **Não há suporte garantido.** Correções e novas versões são feitas quando e se o autor puder.

Esta extensão **não é oficial** e **não tem vínculo** com a TOTVS S.A. As informações do TDN pertencem à TOTVS e são abertas no site oficial dela.

Este aviso resume e complementa a cláusula *No Liability* da [licença](LICENSE.md). Em caso de divergência, vale o texto da licença, aplicado até onde a lei permitir.

## Licença

Distribuído sob a **[PolyForm Strict License 1.0.0](LICENSE.md)**. Copyright © 2026 **José Luiz de Sá Neto**.

Em resumo (o texto que vale é o da licença):
- ✅ **Pode:** usar a extensão para fins **não comerciais**: uso pessoal, estudo, pesquisa, hobby, escolas, ONGs e órgãos públicos.
- ❌ **Não pode:** usar com **fins comerciais** (vender, incluir num produto pago, usar numa empresa para ganhar dinheiro).
- ❌ **Não pode:** **alterar** o código nem criar obras a partir dele.
- ❌ **Não pode:** **redistribuir** o código ou a extensão. Baixe sempre deste repositório.
- 🛡️ **Sem garantia:** o software é fornecido "como está". O autor não se responsabiliza por erros, falhas ou danos causados pelo seu uso.

Para uso comercial ou qualquer outra autorização, fale com o autor.

TOTVS, Protheus, ADVPL, TLPP e TDN são marcas da TOTVS S.A. Este projeto não é oficial nem afiliado à TOTVS.
