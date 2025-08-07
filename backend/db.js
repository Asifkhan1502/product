const db = require('mysql2');

const con = db.createConnection({
  user: "root",
  password: "@Aa9755630936",
  host: "localhost",
  port: 3306,
  database: "studentdb",
});

con.connect((err) => {
    if (err) {
        return console.log("Error connecting mysql");
    }
    return console.log("Connection Successfull with Mysql");
})

module.exports = con;