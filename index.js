const express = require ("express");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app=express();
app.use(express.json());

app.use(authRoutes);
app.use(productRoutes);

const port=process.env.port;

app.listen(port, () =>{
    console.log(`Server running on port -${port}`);
})