const { Pool } = require("pg");
const env = require("./env");

const pool = new Pool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.name,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

async function checkDatabaseConnection() {
  const result = await pool.query("SELECT NOW()");

  return result.rows[0];
}

module.exports = {
  pool,
  checkDatabaseConnection,
};
