const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Temp@2025',
  database: 'job_portal',
});

module.exports = pool;
