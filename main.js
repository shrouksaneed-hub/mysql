const express = require("express")
const bootStrap = require("./bootstrap.js")


const app = express()


bootStrap(app, express)
const Port = 3000

app.listen(Port, () => {
    console.log("server is running in ", Port)
})