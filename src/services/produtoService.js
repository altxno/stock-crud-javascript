import {findAll, sumTotal, countAtivos} from "../repositories/produtoRepository.js";

export async function obterProdutos() {
    return await findAll();
}

export async function obterEstatisticas() {
    const [qtdAtivos, qtdTotal, valorTotal] = await Promise.all([
        countAtivos(),
        sumTotal('quantidade'),
        sumTotal('valor_total')
    ]);
    return {qtdAtivos, qtdTotal, valorTotal}
}

export async function inserirProduto(){
    const dados = await obterProdutos()
}