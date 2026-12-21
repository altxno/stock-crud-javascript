import pool from "../db/pool.js";

// nota: o query planner já otimiza as consultas com o índice único que foi criado

export async function findAll() {
    const q = 'select * from produtos limit 2'
    return (await pool.query(q)).rows;
}

export async function sumTotal(coluna) {
    const q = `
        select coalesce(sum(p.${coluna}), 0) as total
        from produtos p
        where deletado_em is null
    `
    const {rows} = await pool.query(q)
    return Number(rows[0].total)
}

export async function countAtivos() {
    const q = `
        select count(p.id) as contagem
        from produtos p
        where p.deletado_em is null
    `
    const {rows} = await pool.query(q)
    return Number(rows[0].contagem)
}

export async function inserirProduto(nome, qtd, preco){
    const q = `
    insert into produtos (nome, quantidade, preco_un)
    values ($1, $2, $3)
    returning *
    `
    return (await pool.query(q, [nome, qtd, preco])).rows[0]
}

export async function nomeExiste(nome){
    const q = `
        select 1 AS existe
        from produtos
        where nome = $1
          and deletado_em is null
        limit 1;
    `
    return (await pool.query(q, [nome])).rows[0]

}

console.log(await nomeExiste('MAIONESE'))