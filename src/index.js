import pool from "./db/pool.js";

async function teste() {
    try {
        const res = await pool.query('select now()');
        console.log('conectado:', res.rows[0].now);
    } catch (e) {
        console.error('erro:', e.message);
    }
}

teste().catch(console.error)




