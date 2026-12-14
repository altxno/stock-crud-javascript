
# Papel de cada camada:

1. db/pool.js (Infraestrutura): Cria um Pool usando o driver pg lendo as
   variáveis do .env. Evita abrir e fechar conexão a cada comando.

2. repositories/produtoRepo.js (Acesso a Dados): Contém apenas funções
   que executam SQL parametrizado ($1, $2). Não tem console.log nem prompt aqui.
   Exemplos: listarAtivos(), buscarPorNome(termo), criar(produto),
   atualizarQuantidade(id, qtd), softDelete(id), obterResumo().

3. services/produtoService.js (Regras e Defense in Depth): Faz a primeira
   barreira de validação antes de bater no banco (aplica .trim().toUpperCase(),
   checa se preco > 0 e quantidade >= 0) e traduz erros técnicos do Postgres
   (como código 23505 de nome duplicado) em mensagens claras para o usuário.

4. cli/menu.js (Interface): Usa o módulo nativo node:readline/promises
   (não precisa nem instalar biblioteca externa para ler do terminal) e console.table()
   para exibir os produtos e o resumo do estoque de forma alinhada.


