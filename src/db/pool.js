import path from 'node:path';
import pg from 'pg';

try {
    process.loadEnvFile(path.resolve(import.meta.dirname, '../../.env'));
} catch {}

export default new pg.Pool({
    connectionString: process.env.CONNECTION_STRING,
});
