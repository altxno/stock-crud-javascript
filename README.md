# stock-crud-javascript

## Client-side
- CLI
- TUI
- Node.js
- Requisições http
- readline-sync
- cmd-table

---
## Server-side
- Render
- API com Node.js
- Autenticação OU API Key
- Requisições binárias (PSQL Wire Protocol)
- Respostas http
- Dockerização(?)

---
### Banco de dados
- PostgreSQL
- Neon
- Respostas binárias (PSQL Wire Protocol)

---
#### Regras
- A máquina do usuário está limitada somente a porta 443 (HTTPS)
- Quantidade unitária DEVE ser >= 0
- Nome do produto DEVE ser único
- Rate limit para o usuário no backend
- Validar entradas no frontend && backend (defense-in-depth)
- O sistema deve representar os valores com precisão(IEEE 754)

##### Extras
- CACHE

--- 
## Modelagem de dados

#### Tabela `produtos`

Cadastro de produtos com exclusão lógica (*soft delete*).

| Coluna           | Tipo          | Descrição                             |
|------------------|---------------|---------------------------------------|
| `id`             | INTEGER       | Chave primária, gerada automaticamente |
| `nome`           | VARCHAR(100)  | Obrigatório, único entre os ativos    |
| `quantidade`     | INTEGER       | Obrigatória, padrão 0, não negativa   |
| `preco_unitario` | NUMERIC(10,2) | Obrigatório, não negativo             |
| `criado_em`      | TIMESTAMPTZ   | Preenchido automaticamente            |
| `deletado_em`    | TIMESTAMPTZ   | Vazio enquanto o produto está ativo   |

#### Regras

- Excluir preenche `deletado_em`; a linha não é apagada.
- Recriar um produto excluído gera um novo registro, com outro `id`.


