// Optional MySQL connection pool. Configure .env before enabling database features.
const mysql = require('mysql2/promise');
function createPool() {
  return mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'smart_cloud',
    waitForConnections: true,
    connectionLimit: 10
  });
}
module.exports = { createPool };
