import pool from "./db/pool.js";

async function teste() {
    try {
        const res = await pool.query('select now()');
        console.log('conectado:', res.rows[0].now);
    } catch (e) {
        console.error('erro:', e.message);
    }
}

teste().catch(console.error);

async function teste2() {
    try {
        const res = await pool.query(`
            SELECT id, nome, quantidade, preco_un 
            FROM produtos 
            WHERE deletado_em IS NULL 
            LIMIT 2
            `);

        console.log('Produtos encontrados:', res.rows);
    } catch (e) {
        console.error('erro:', e.message);
    }
}

teste2().catch(console.error);