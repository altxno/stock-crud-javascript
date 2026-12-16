import { Table } from "cmd-table";
import { listarTudo } from "../repositories/produtoRepository.js";

// POR ENQUANTO vvvv
// puxando dados direto do repositories, o ideal é que eles passem
// pelas regras de negocio em services(n existe ainda, só to testando)
// defense in depth (validacao na aplicacao && banco)

const formatarMoeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export async function exibirTabelaProdutos() {
    const produtos = await listarTudo();

    if (produtos.length === 0) {
        console.log("Nenhum produto encontrado.");
        return;
    }

    const table = new Table();

    table.addColumn("ID");
    table.addColumn("Produto");
    table.addColumn("Qtd");
    table.addColumn("Preco Unit.");
    table.addColumn("Valor Total");

    for (const p of produtos) {
        table.addRow({
            ID: p.id,
            Produto: p.nome,
            Qtd: p.quantidade,
            "Preco Unit.": formatarMoeda(p.preco_un),
            "Valor Total": formatarMoeda(p.valor_total),
        });
    }

    console.log(table.render());
}

await exibirTabelaProdutos();





