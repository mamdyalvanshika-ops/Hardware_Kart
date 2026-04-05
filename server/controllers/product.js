import Product from "../models/product.js";
import Company from "../models/company.js";

export const getProduct = async (req, res) => {

  try {

    const data = await Product.find({ userid: req.userId }).sort({ date: -1 });

    res.status(200).json(data);

  } catch (error) {

    res.status(500).send({ message: error.message || "Error Occured" });

  }

};

export const getProductById = async (req, res) => {

  const { id } = req.params;

  try {

    const productData = await Product.findById(id);

    const companyData = await Company.findById(productData.companyid);

    res.status(200).json({ productData, companyData });

  } catch (error) {

    res.status(500).send({ message: error.message || "Error Occured" });

  }

};

export const getAllProduct = async (req, res) => {

  try {

    const data = await Product.find().sort({ date: -1 });

    res.status(200).json(data);

  } catch (error) {

    res.status(500).send({ message: error.message || "Error Occured" });

  }

};

export const deleteProduct = async (req, res) => {

  const { id } = req.params;

  try {

    await Product.deleteOne({ _id: id });

    res.json({ message: "Product deleted successfully." });

  }

  catch (error) {

    res.status(500).send({ message: error.message || "Error Occured" });

  }

};

export const createProduct = async (req, res) => {
  try {

    const product = await Product.create({

      name: req.body.name,
      catagory: req.body.catagory,
      sku: req.body.sku,
      finish: req.body.finish,
      price: req.body.price,
      size: req.body.size,

      url: req.body.url,
      qrCode: req.body.qrCode,

      companyid: req.body.companyid,
      userid: req.userId,

      shopAddress: req.body.shopAddress,
      shopContact: req.body.shopContact

    });

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: "Error creating product",
      error: error.message
    });
  }
};

export const updateProduct = async (req, res) => {

  try {

    const updated = await Product.findByIdAndUpdate(

      req.params.id,

      req.body,

      { new: true }

    );

    res.status(200).json(updated);

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

};