const express = require ("express");
const {getallProducts, updateProduct, deleteProduct} = require("../controllers/productController");
const router = express.Router();

router.post("/", createProducts);
router.get("/:id/",getallProducts);
router.put("/:role/:id",updateProducts);
router.delete("/:role/:id", deleteProduct);

module.exports = router;