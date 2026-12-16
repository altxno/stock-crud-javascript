import pool from "../db/pool.js";

export async function listarTudo(){
    const query = 'select * from produtos limit 2'
    return (await pool.query(query)).rows;
}
