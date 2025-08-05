const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "admin",
  database: "internship_filter_assignment",
  port: 3306,
});

module.exports = pool.promise();
