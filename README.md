# stock-crud-javascript

## Banco de dados (POSTGRES)

### Modelagem de dados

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


