import mysql, { type Pool } from "mysql2/promise";

const globalForMySQL = globalThis as typeof globalThis & {
  mysqlPool?: Pool;
};

function createDatabasePool(): Pool {
  const {
    MYSQL_HOST,
    MYSQL_PORT,
    MYSQL_DATABASE,
    MYSQL_USER,
    MYSQL_PASSWORD,
    MYSQL_SSL,
  } = process.env;

  if (
    !MYSQL_HOST ||
    !MYSQL_DATABASE ||
    !MYSQL_USER ||
    !MYSQL_PASSWORD
  ) {
    throw new Error("Missing required MySQL environment variables.");
  }

  return mysql.createPool({
    host: MYSQL_HOST,
    port: Number(MYSQL_PORT || 3306),
    database: MYSQL_DATABASE,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,

    waitForConnections: true,
    connectionLimit: 3,
    maxIdle: 2,
    idleTimeout: 60000,
    queueLimit: 0,
    connectTimeout: 10000,

    ssl: MYSQL_SSL === "true" ? {} : undefined,
  });
}

export function hasDbConfig(): boolean {
  return Boolean(
    process.env.MYSQL_HOST &&
      process.env.MYSQL_DATABASE &&
      process.env.MYSQL_USER &&
      process.env.MYSQL_PASSWORD
  );
}

export function getDb(): Pool {
  if (!globalForMySQL.mysqlPool) {
    globalForMySQL.mysqlPool = createDatabasePool();
  }

  return globalForMySQL.mysqlPool;
}
