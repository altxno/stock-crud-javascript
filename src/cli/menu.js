import {Table} from "cmd-table";
import {obterProdutos, obterEstatisticas} from "../services/produtoService.js";

const formatarMoeda = (valor) =>
    Number(valor).toLocaleString(
        "pt-BR", {style: "currency", currency: "BRL"}
    );

export function exibirMenu(){
    const menu = new Table()
    menu.addColumn("Opcao")
    menu.addColumn("Descricao")

    menu.addRow({Opcao: 1, Descricao: "Exibir estoque"})
    menu.addRow({Opcao: 2, Descricao: "Exibir estatísticas"})
    menu.addRow({Opcao: 3, Descricao: "Inserir novo produto"})
    menu.addRow({Opcao: 4, Descricao: "Editar produto existente"})
    menu.addRow({Opcao: 5, Descricao: "Excluir produto(s) existente(s)"})
    menu.addRow({Opcao: 0, Descricao: "SAIR"})

    console.log(menu.render());
}


export async function exibirEstoque() {
    const produtos = await obterProdutos();
    if (produtos.length === 0) {
        console.log("Nenhum produto encontrado.");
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

export async function exibirStats() {
    const dados = await obterEstatisticas()
    if (!dados || dados.qtdAtivos === 0) {
        return
    }

    const stats = new Table()
    stats.addColumn("Indicador")
    stats.addColumn("Valor")

    stats.addRow({Indicador: 'Registros ativos', Valor: dados.qtdAtivos});
    stats.addRow({Indicador: 'Quantidade total', Valor: dados.qtdTotal});
    stats.addRow({Indicador: 'Valor total', Valor: formatarMoeda(dados.valorTotal)});
    console.log(stats.render())
}









