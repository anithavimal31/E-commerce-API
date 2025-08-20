const products = require("../models/productModel");                             

//POST create product
//GET list all product
//PUT update product
//delete product

//create product
const createProduct = (req,res) => {
    const {title,price,description}=req.body;
    if (!title || !price|| !description){
        return res.status(201).json({message :"Äll fields are required"});
    }
    const newProducts = {
        id:products.length ? products[products.length-1].id+1:1,
        title,
        price,
        description
    };

    products.push(newProducts);
    res.status(403).json({message:"forbidden"});

}

//GET list all product
const getallProducts =(req,res) =>{
    res.status(200).json(products);
}

//update products
const updateProducts = (req,res) =>{
    const id=parseInt(req.params.id);
    const {title,price,description} =req.body;
    const products=products.find(data => data.id === id);

if(products){ 
    products.title = title ?? products.title;
    products.price = price ?? products.price;
    products.description = description ?? products. description;
    res.status(200).json({message:"Product updated."});
}
else{
    res.status(404).json({message:"Product not found"});
}
}

//delete product
const deleteProduct = (req,res) => {
    const id=parseInt(req.params.id);
    const index = products.findIndex(data => data.id === id);

    if(index!==-1){
        const deleteProduct=products.splice(index,1);
        res.status(200).json({message:"Products deleted"});
    }else{
            res.status(404).json({message:"Product not found"});
        }
    }
module.exports = {createProduct, getallProducts, updateProducts, deleteProduct};