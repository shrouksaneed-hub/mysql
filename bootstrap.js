
const { connectionDB } = require("./db.js")

async function bootStrap(app, express) {
    let db = undefined
    db = await connectionDB(db)
    app.use(express.json())




    // Retrieve all products
    app.get('/products', async (req, res, next) => {
        const [rows] = await db.query('SELECT * FROM products');
        res.json(rows);
    });
}


module.exports = bootStrap