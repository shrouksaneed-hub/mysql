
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

    
    // Retrieve a product by ID.

    app.get("/products/:id", async (req, res, next) => {

        try {
            const { id } = req.params
            const [result] = await db.query(`SELECT * FROM products WHERE ProductID = ${id}`)
            if (result.length === 0) return res.status(404).json({ success: false, message: "no product exist" })
            return res.status(200).json({ success: true, message: "product found", data: result })


        } catch (error) {
            return res.status(500).json({ success: false, message: error.message })
        }


    })
}


module.exports = bootStrap