import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

  // Product Image
  url: {
    type: String,
    default: ""
  },

  // QR Code for Online Payment
  qrCode: {
    type: String,
    default: ""
  },

  // Product Category
  catagory: {
    type: String
  },

  // SKU Number
  sku: {
    type: String
  },

  // Product Name
  name: {
    type: String,
    required: true
  },

  // Product Price
  price: {
    type: String
  },

  // Product Finish
  finish: {
    type: String
  },

  // Product Sizes
  size: {
    type: [String],
    default: []
  },

  // Manufacturer / Company
  companyid: {
    type: String
  },

  // Vendor / User ID
  userid: {
    type: String
  },

  // Shop Address
  shopAddress: {
    type: String,
    default: ""
  },

  // Shop Contact Number
  shopContact: {
    type: String,
    default: ""
  },

  // Date Created
  date: {
    type: Date,
    default: Date.now
  }

});

export default mongoose.model("Product", productSchema);