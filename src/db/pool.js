import path from 'node:path';
import {fileURLToPath} from "node:url";
import pg from 'pg';

// RFC8089 ---> path
const dirAtual = path.dirname(fileURLToPath(import.meta.url));
process.loadEnvFile(path.resolve(dirAtual, '../../.env'))

const {Pool} = pg;
const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
});

export default pool;