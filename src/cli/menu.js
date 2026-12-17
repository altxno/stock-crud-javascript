import { Table } from "cmd-table";
import { findAll } from "../repositories/produtoRepository.js";
import { sumTotal } from "../repositories/produtoRepository.js";

// POR ENQUANTO vvvv
// puxando dados direto do repositories, o ideal é que eles passem
// pelas regras de negocio em services(n existe ainda, só to testando)
// defense in depth (validacao na aplicacao && banco)

const formatarMoeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const estaVazio = (colecao, msg) => {
    if (!colecao.length){
        console.log(msg)
        return true
    }
    return false
}


export async function exibirEstoque() {
    const produtos = await findAll();

    if (estaVazio(produtos, "Nenhum produto encontrado")) {
        return;
    }

    const estoque = new Table();
    estoque.addColumn("ID");
    estoque.addColumn("Produto");
    estoque.addColumn("Qtd");
    estoque.addColumn("Preco Unit.");
    estoque.addColumn("Valor Total");

    for (const p of produtos) {
        estoque.addRow({
            ID: p.id,
            Produto: p.nome,
            Qtd: p.quantidade,
            "Preco Unit.": formatarMoeda(p.preco_un),
            "Valor Total": formatarMoeda(p.valor_total),
        });
    }

    console.log(estoque.render());
}
// await exibirEstoque();



console.log('valor total:', formatarMoeda(await sumTotal('valor_total')))


console.log('quantidade total:', await sumTotal('quantidade'))





