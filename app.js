const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send("Hello world from mini hi")
})

app.get('/hi', (req, res) => {
    res.send("Hi!")
})

app.listen(3000)