import pool from "../db/pool.js";

export async function findAll(){
    const q = `
        select * from produtos
    `
    return (await pool.query(q)).rows;
}

export async function sumTotal(coluna){
    const q = `
        select coalesce(sum(produtos.${coluna}), 0) as total 
        from produtos
        where deletado_em is null
    `
    const { rows } = await pool.query(q)
    return Number(rows[0].total)
}


export async function qtdRegistrosAtivos(){}

