import path from 'node:path';
import {fileURLToPath } from "node:url";
import pg from 'pg';

// resolve o problema de diretorio do .env
// o js utiliza outro padrão de endereçamento de diretorios
// necessitando realizar conversao do padrao RFC8089->path(padrão do SO)
const dirAtual = path.dirname(fileURLToPath(import.meta.url));
process.loadEnvFile(path.resolve(dirAtual, '../../.env'))

// estabelece a pool de conexoes com o banco de dados
const { Pool } = pg;
const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
});
export default pool;