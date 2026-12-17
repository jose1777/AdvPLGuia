# Histórico de versões

## 1.1.2
Palavras-chave novas para a extensão ser encontrada mais fácil na busca (snippets, formatador, indentação, MVC, ExecAuto, Microsiga...). Nada muda no funcionamento.

## 1.1.1
Nome da extensão muda de **ADVPL Guia Básico** para **ADVPL Guia**. Nada muda no funcionamento; quem já instalou continua com a mesma extensão e recebe a atualização normalmente.

## 1.1.0
Conteúdo do curso **ADVPL II**:
- **6 snippets novos**:
  - `fwmbrowse`: browse MVC com legendas (`AddLegend`), filtro fixo (`SetFilterDefault`) e filtros para o usuário escolher (`AddFilter`);
  - `tcgenqry`: query no padrão `GetNextAlias` → `RetSqlName` → `ChangeQuery` → `dbUseArea` + `TcGenQry` (somente leitura) → `TcSetField` → `DbCloseArea`;
  - `tmptable`: tabela temporária com `FWTemporaryTable` (`SetFields`, `AddIndex`, `Create`, `Delete`);
  - `pemvc`: ponto de entrada de rotina MVC, com o `Do Case` dos momentos (`MODELPOS`, `FORMLINEPOS`, `MODELCOMMITTTS`, `MODELCOMMITNTTS`, `BUTTONBAR`);
  - `dlgtoexcel`: exportação para o Excel com `DlgToExcel` e `CHR(160)` para manter os zeros à esquerda;
  - `copyto`: exportação da tabela para arquivo com `COPY TO` (`DELIMITED` ou `SDF`).
- `execauto` mostra também o caso de sucesso e como pegar o erro sem tela (`GetAutoGRLog`, para Job).
- O atalho `fwmbrowse` agora abre o snippet do browse; o cadastro MVC completo continua em `mvc` e `modeldef`.
- **16 funções novas** na pesquisa do TDN e no *Arrumar maiúsculas*: `FWMBrowse`, `AddLegend`, `SetFilterDefault`, `FWFormStruct`, `MPFormModel`, `FWFormView`, `FWLoadModel`, `FWExecView`, `FWMVCMenu`, `TcGenQry`, `TcSetField`, `dbUseArea`, `FWTemporaryTable`, `DlgToExcel`, `GetAutoGRLog` e `MsgRun` (190 no total).

## 1.0.0
Primeira versão estável (sai do Beta). Inclui tudo do Beta 1 e mais:
- **Arrumar maiúsculas**: novo item no menu lateral. Deixa palavras-chave (`If`, `EndIf`, `Return`, `Local`...), operadores (`.T.`, `.And.`), diretivas (`#Include`) e 174 funções nativas (`MsgInfo`, `AllTrim`, `cValToChar`...) no padrão. Não mexe em textos, comentários, SQL, campos de tabela nem métodos.
- **Pesquisar no TDN com autocomplete**: a caixa de texto virou uma lista com as 174 funções nativas (nome, chamada e o que faz). Busca pelo nome ou pelo que a função faz, e a primeira opção pesquisa qualquer texto digitado.
- **Clique direito → Pesquisar no TDN**: pesquisa direto a palavra selecionada ou embaixo do cursor.
- **90 snippets novos**: funções, `If`/`Do Case`, laços, `DbSeek`, percorrer tabela, `RecLock` (incluir, alterar, excluir), `GetArea`, transação, `BeginSQL`, mensagens, texto, datas, arrays, `JsonObject`, telas (`MSDialog`, `MBrowse`, `AxCadastro`, MVC), parâmetros, `MsExecAuto`, tratamento de erro e arquivos.

## Beta 1 (0.1.0)
- Primeira versão básica do ADVPL Guia.
- Menu lateral com só duas ações: **Indentar o fonte** e **Pesquisar função no TDN**.
- `Shift+Alt+F` (Mac: `Shift+Option+F`) também indenta o fonte ou a seleção.
- Snippet **`PRW`**: escreve o arquivo básico do fonte (`#Include`, Protheus.doc, `User Function` e `Return`), com o nome da função vindo do nome do arquivo.
