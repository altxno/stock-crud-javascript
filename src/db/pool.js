import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pool as PoolNuvem } from '@neondatabase/serverless';
import pg from 'pg';

// RFC8089 ---> path
const dirAtual = path.dirname(fileURLToPath(import.meta.url));
process.loadEnvFile(path.resolve(dirAtual, '../../.env'));

const { Pool: PoolLocal } = pg;

let pool;

// alterar arquivo .env se quiser mudar o banco local/nuvem
switch (process.env.DB_DRIVER) {
    case '1':
        pool = new PoolLocal({
            connectionString: process.env.CONNECTION_STRING_LOCAL,
        });
        break;

    case '2':
        pool = new PoolNuvem({
            connectionString: process.env.CONNECTION_STRING_NUVEM,
        });
        break;

    default:
        throw new Error(`DB_DRIVER inválido no .env: "${process.env.DB_DRIVER}". Use 1(local) ou 2(nuvem).`);
}

pool.on('error', (e) => {
    console.error('Conexão ociosa encerrada pelo banco:', e.message);
});

export default pool;
