import express from "express";

import {
    getProduct,
    getProductById,
    getAllProduct,
    deleteProduct,
    createProduct,
    updateProduct
} from "../controllers/product.js";

import auth from "../middleware/auth.js";

const router = express.Router();

/* ========================
   PRODUCT ROUTES
======================== */

router.get("/getproduct", auth, getProduct);

router.get("/getproductbyid/:id", auth, getProductById);

router.get("/getallproduct", auth, getAllProduct);

/* CREATE PRODUCT */
router.post("/createproduct", auth, createProduct);

/* UPDATE PRODUCT */
router.put("/updateproduct/:id", auth, updateProduct);

/* DELETE PRODUCT */
router.delete("/deleteproduct/:id", auth, deleteProduct);

export default router;