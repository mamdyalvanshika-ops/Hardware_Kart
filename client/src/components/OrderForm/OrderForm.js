import React, { useState, useEffect } from "react";
import {
  Avatar,
  Button,
  Paper,
  Grid,
  Typography,
  Container,
  TextField,
  CircularProgress
} from "@material-ui/core";

import Alert from "@material-ui/lab/Alert";
import IconButton from "@material-ui/core/IconButton";
import Collapse from "@material-ui/core/Collapse";
import CloseIcon from "@material-ui/icons/Close";
import { useHistory, useParams } from "react-router-dom";
import ArrowBack from "@material-ui/icons/NavigateBeforeTwoTone";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import ShopOutlinedIcon from "@material-ui/icons/ShopOutlined";

import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import CancelIcon from "@material-ui/icons/Cancel";

import Tesseract from "tesseract.js";
import * as api from "../../api/index.js";
import useStyles from "./styles";

const OrderForm = () => {
  const classes = useStyles();
  const history = useHistory();
  const params = useParams();

  // Product & Customer States
  const [productid, setProductid] = useState("");
  const [companyid, setCompanyid] = useState("");
  const [amount, setAmount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [transport, setTransport] = useState("");
  const [price, setPrice] = useState(0);
  const [cname, setCname] = useState("");
  const [pname, setPname] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [open, setOpen] = useState(false);

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [qrImage, setQrImage] = useState("");
  const [upiId, setUpiId] = useState("");
  const [upiValid, setUpiValid] = useState(null);
  const [paymentProof, setPaymentProof] = useState("");
  const [ocrLoading, setOcrLoading] = useState(false);
  const [extractedUpi, setExtractedUpi] = useState("");
  const [matchMessage, setMatchMessage] = useState("");
  const [paymentFile, setPaymentFile] = useState(null);

  // Fetch product and user profile
  useEffect(() => {
    const _id = params.id;
    setProductid(_id);

    api.getProductById(_id)
      .then((res) => {
        const productData = res.data.productData || res.data.data?.productData;
        const companyData = res.data.companyData || res.data.data?.companyData;
        if (productData && companyData) {
          setCompanyid(companyData._id);
          setPname(productData.name);
          setCname(companyData.name);
          setPrice(productData.price);
          setAmount(productData.price);
          setQrImage(productData.qrCode);
        }
      })
      .catch((err) => console.log(err));

    const profile = JSON.parse(localStorage.getItem("profile"));
    if (profile?.result?.name) setFullName(profile.result.name);
    if (profile?.result?.phone) setPhone(profile.result.phone);
  }, [params.id]);

  // Payment method change
  const handlePaymentChange = (e) => {
    const method = e.target.value;
    setPaymentMethod(method);
    setShowQR(method === "online");
    setUpiValid(null);
    setMatchMessage("");
    setPaymentProof("");
    setExtractedUpi("");
  };

  // UPI input change
  const handleUpiChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setUpiId(value);
    if (value.length === 12 && extractedUpi) {
      if (value === extractedUpi) {
        setUpiValid(true);
        setMatchMessage("✅ Transaction ID matches with screenshot");
      } else {
        setUpiValid(false);
        setMatchMessage("❌ Transaction ID does NOT match screenshot");
      }
    } else {
      setUpiValid(null);
      setMatchMessage("");
    }
  };

  // Payment Screenshot Upload + OCR Validation
  const handlePaymentProofUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setOcrLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result;
      try {
        const { data: { text } } = await Tesseract.recognize(base64, 'eng');
        const keywords = ["UPI", "Transaction ID", "Rs", "Success", "Amount"];
        const isValid = keywords.some(kw => text.includes(kw));
        setOcrLoading(false);

        if (!isValid) {
          alert("Invalid screenshot! Please upload a valid UPI transaction screenshot.");
          setPaymentProof("");
          setExtractedUpi("");
          return;
        }

        const match = text.match(/\b\d{12}\b/);
        if (!match) {
          alert("UPI Transaction ID not found in screenshot.");
          setPaymentProof("");
          setExtractedUpi("");
          return;
        }

        setExtractedUpi(match[0]);
        setPaymentProof(base64);
        setPaymentFile(file);

        if (upiId.length === 12) {
          if (upiId === match[0]) {
            setUpiValid(true);
            setMatchMessage("✅ Transaction ID matches with screenshot");
          } else {
            setUpiValid(false);
            setMatchMessage("❌ Transaction ID does NOT match screenshot");
          }
        }
      } catch (err) {
        console.log(err);
        setOcrLoading(false);
        alert("Error processing image. Try again.");
      }
    };
    reader.readAsDataURL(file);
  };

  // Confirm order
  const handleSubmit = (e) => {
    e.preventDefault();
    confirmAlert({
      title: "Confirm Order",
      message: `Place order for ${quantity} × ${pname}? Total: Rs. ${amount}`,
      buttons: [
        {
          label: "Yes, Place Order",
          onClick: () => {
            const orderData = {
              fullName,
              phone,
              city,
              state,
              companyid,
              productid,
              quantity,
              amount,
              transport,
              paymentMethod,
              upiId,
              paymentProof,
              status: "Pending",
            };
            api.addOrder(orderData)
              .then(() => {
                setOpen(true);
                setTimeout(() => history.push("/"), 2000);
              })
              .catch((err) => console.log(err));
          },
        },
        { label: "Cancel" },
      ],
    });
  };

  const handleBack = () => history.push("/");

  return (
    <Container maxWidth="md" style={{ marginBottom: 40, paddingTop: 20 }}>
      <Collapse in={open} style={{ marginBottom: 20 }}>
        <Alert
          severity="success"
          action={
            <IconButton size="small" onClick={() => setOpen(false)}>
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          Order Placed Successfully! Redirecting...
        </Alert>
      </Collapse>

      <Button
        startIcon={<ArrowBack />}
        onClick={handleBack}
        className={classes.backBtn}
      >
        Cancel & Back
      </Button>

      <Paper className={classes.paper} elevation={0}>
        <Avatar className={classes.avatar}>
          <ShopOutlinedIcon />
        </Avatar>

        <Typography variant="h4" className={classes.title}>Checkout</Typography>
        <Typography className={classes.subTitle}>
          Review your details and confirm your purchase.
        </Typography>

        <form className={`${classes.form} ${classes.root}`} onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Customer Info */}
            <Grid item xs={12}>
              <Typography className={classes.sectionHeader}>Customer Information</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                fullWidth
                variant="outlined"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Contact No."
                type="tel"
                fullWidth
                variant="outlined"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputProps={{ pattern: "[0-9]{10}" }}
                helperText="Enter 10 digit number"
                required
              />
            </Grid>

            {/* Product Info */}
            <Grid item xs={12}>
              <Typography className={classes.sectionHeader}>Product Details</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth variant="outlined" label="Product" value={pname} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth variant="outlined" label="Seller" value={cname} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth variant="outlined" label="Unit Price" value={`Rs. ${price}`} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Quantity"
                type="number"
                fullWidth
                variant="outlined"
                value={quantity}
                inputProps={{ min: 1 }}
                onChange={(e) => {
                  const qty = Number(e.target.value);
                  setQuantity(qty);
                  setAmount(price * qty);
                }}
                required
              />
            </Grid>

            {/* Shipping Info */}
            <Grid item xs={12}>
              <Typography className={classes.sectionHeader}>Shipping Information</Typography>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Preferred Transport / Courier"
                fullWidth
                variant="outlined"
                value={transport}
                onChange={(e) => setTransport(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="City"
                fullWidth
                variant="outlined"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="State"
                fullWidth
                variant="outlined"
                value={state}
                onChange={(e) => setState(e.target.value)}
                required
              />
            </Grid>

            {/* Payment */}
            <Grid item xs={12}>
              <Typography className={classes.sectionHeader}>Payment Method</Typography>
            </Grid>
            <Grid item xs={12}>
              <RadioGroup value={paymentMethod} onChange={handlePaymentChange}>
                <Paper className={classes.paymentOption}>
                  <FormControlLabel
                    value="cod"
                    control={<Radio color="primary" />}
                    label={`Cash on Delivery (Rs. ${amount})`}
                  />
                </Paper>

                <Paper className={classes.paymentOption} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                  <FormControlLabel
                    value="online"
                    control={<Radio color="primary" />}
                    label="Pay Online"
                  />

                  {showQR && (
                    <div style={{ display: "flex", flexDirection: "column", marginTop: 10, width: "100%" }}>
                      {qrImage && <img src={qrImage} alt="QR" style={{ width: 150, marginBottom: 15 }} />}

                      <TextField
                        label="Enter UPI Transaction ID"
                        fullWidth
                        variant="outlined"
                        value={upiId}
                        onChange={handleUpiChange}
                        helperText="Enter 12 digit reference number"
                        style={{ marginBottom: 10 }}
                      />

                      {upiValid !== null && (
                        <Typography style={{ marginBottom: 30, fontWeight: 600, color: upiValid ? "green" : "red" }}>
                          {matchMessage}
                        </Typography>
                      )}

                      <input type="file" accept="image/*" onChange={handlePaymentProofUpload} />
                      {ocrLoading && <CircularProgress size={24} style={{ marginTop: 10 }} />}
                      {paymentProof && (
                        <img src={paymentProof} alt="proof" style={{ width: 150, marginTop: 10 }} />
                      )}
                    </div>
                  )}
                </Paper>
              </RadioGroup>
            </Grid>

            {/* Total */}
            <Grid item xs={12}>
              <div className={classes.amountContainer}>
                <Typography className={classes.amountText}>
                  Total Amount: Rs. {amount}
                </Typography>
              </div>
            </Grid>

          </Grid>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={classes.submit}
            disabled={!paymentMethod || (paymentMethod === "online" && (!upiValid || !paymentProof))}
          >
            Confirm Order
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default OrderForm;