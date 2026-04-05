import Inquiry from "../models/inquiry.js";
import Product from "../models/product.js";
import User from "../models/user.js";
import nodemailer from "nodemailer";
import Company from "../models/company.js";
import Order from "../models/order.js";

import { createRequire } from "module";
const require = createRequire(import.meta.url);
require("dotenv").config();

const EMAIL_ID = process.env.EMAIL_ID;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_ID,
    pass: EMAIL_PASSWORD,
  },
});

// --------------------- ADD ORDER ---------------------
export const addOrder = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      companyid,
      productid,
      quantity,
      amount,
      transport,
      city,
      state,
      status,
    } = req.body;

    const data = await Order.create({
      userid: req.userId,
      companyid,
      productid,
      quantity,
      amount,
      transport,
      city,
      state,
      status: status || "Pending",
      fullName,   // added
      phone,      // added
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Error Occurred while adding order" });
  }
};

// --------------------- GET ORDERS ---------------------
export const getOrder = async (req, res) => {
  try {
    const userData = await User.findOne({ _id: req.userId });
    let orderData;

    if (userData.isCompany) {
      const company = await Company.findOne({ userid: req.userId });
      orderData = await Order.find({ companyid: company._id }).sort({ date: 1 });
    } else {
      orderData = await Order.find({ userid: req.userId }).sort({ date: 1 });
    }

    if (!orderData || orderData.length === 0) {
      return res.status(404).json({ message: "No orders placed" });
    }

    // Prepare final response with productData & companyData
    const finalData = await Promise.all(
      orderData.map(async (o) => {
        const productData = await Product.findById(o.productid);
        const companyData = await Company.findById(o.companyid);
        return {
          orderData: o, // contains fullName & phone
          productData,
          companyData,
        };
      })
    );

    res.status(200).json(finalData);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Error Occurred while fetching orders" });
  }
};

// --------------------- ACCEPT ORDER ---------------------
export const acceptOrder = async (req, res) => {
  try {
    const data = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "InProcess" },
      { new: true }
    );

    const userData = await User.findById(data.userid);
    const productData = await Product.findById(data.productid);
    const companyData = await Company.findById(data.companyid);

    var mailOptions = {
      from: EMAIL_ID,
      to: userData.email,
      subject: `Order --- '${data._id}' --- is accepted from ${companyData.name}`,
      text: `Product SKU No. : ${productData.sku} - ${productData.name}, Quantity : ${data.quantity}, Amount : ${data.amount}₹ is accepted. Current status: InProcess.`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) console.log(error);
      else console.log("Email sent: " + info.response);
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Error Occurred while accepting order" });
  }
};

// --------------------- DISPATCH ORDER ---------------------
export const dispatchOrder = async (req, res) => {
  try {
    const data = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "Dispatched" },
      { new: true }
    );

    const userData = await User.findById(data.userid);
    const productData = await Product.findById(data.productid);
    const companyData = await Company.findById(data.companyid);

    var mailOptions = {
      from: EMAIL_ID,
      to: userData.email,
      subject: `Order --- '${data._id}' --- is dispatched from ${companyData.name}`,
      text: `Product SKU No. : ${productData.sku} - ${productData.name}, Quantity : ${data.quantity}, Amount : ${data.amount}₹. Current status: Dispatched.`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) console.log(error);
      else console.log("Email sent: " + info.response);
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Error Occurred while dispatching order" });
  }
};

// --------------------- DECLINE ORDER ---------------------
export const declineOrder = async (req, res) => {
  try {
    const data = await Order.findById(req.params.id);

    const userData = await User.findById(data.userid);
    const productData = await Product.findById(data.productid);
    const companyData = await Company.findById(data.companyid);

    await Order.deleteOne({ _id: req.params.id });

    var mailOptions = {
      from: EMAIL_ID,
      to: userData.email,
      subject: `Order --- '${data._id}' --- is declined from ${companyData.name}`,
      text: `Product SKU No. : ${productData.sku} - ${productData.name}, Quantity : ${data.quantity}, Amount : ${data.amount}₹ has been declined by seller.`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) console.log(error);
      else console.log("Email sent: " + info.response);
    });

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Error Occurred while declining order" });
  }
};
