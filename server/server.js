const express = require('express');
const app = express();
const connectDB = require("./config/db")

app.use(express.json());

connectDB()
app.get('/', async(req, res)=>{
    try {
        res.send({message: 'Welcome to Time Cinemas'});
    } catch (error) {
        res.send({error: error.message});
    }
});

const routes = require('./routes/all.routes');
app.use(routes)
const PORT = process.env.PORT || 9999;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));