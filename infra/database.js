import { Pool } from "pg";

// A DATABASE_URL, quando existe, tem prioridade sobre as variáveis POSTGRES_*.
// Com ela, a conexão usa SSL e valida o certificado, a não ser que a própria URL
// diga outra coisa (por exemplo, com sslmode=disable).
export const connectionConfig = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: true }
  : {
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    };

const pool = new Pool({
  ...connectionConfig,
  connectionTimeoutMillis: 5000,
  query_timeout: 5000,
});

// Sem este listener, a queda de uma conexão ociosa derruba o processo.
pool.on("error", (error) => {
  console.error("Conexão ociosa com o banco caiu:", error);
});

export function query(text, values) {
  return pool.query(text, values);
}
