const mysql = require("mysql2/promise")

async function connectionDB(db) {
    try {
        if (db) return db


        db = mysql.createPool({
            database: "store",
            user: "root",
            password: "",
            host: "127.0.0.1",
            waitForConnections: true,
            queueLimit: 0,
            connectionLimit: 10
        })
         return db
    } catch (error) {
        console.log(error.message)
    }

}

module.exports = { connectionDB }