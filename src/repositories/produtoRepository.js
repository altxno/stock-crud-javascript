import pool from "../db/pool.js";


export async function findAll() {
    const q = `
        select *
        from produtos
        limit 2
    `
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

