# Histórico de versões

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
