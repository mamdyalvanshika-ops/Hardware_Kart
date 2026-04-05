import React, { useState, useEffect } from 'react';
import { useHistory, useParams } from "react-router-dom";
import * as api from '../../api/index.js';

import {
    Button,
    Grid,
    Typography,
    Container,
    CardMedia,
    Paper
} from '@material-ui/core';

import { makeStyles } from '@material-ui/core/styles';

import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import QueryBuilderOutlinedIcon from '@material-ui/icons/QueryBuilderOutlined';
import ShopOutlinedIcon from '@material-ui/icons/ShopOutlined';
import LocalShippingIcon from '@material-ui/icons/LocalShipping';
import PaymentIcon from '@material-ui/icons/Payment';
import StarBorderIcon from '@material-ui/icons/StarBorder';

/* ⭐ Styles */
const useStyles = makeStyles((theme) => ({
    pageContainer: {
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(8),
    },

    paper: {
        padding: theme.spacing(4),
        borderRadius: '20px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        backgroundColor: '#ffffff',
        marginTop: theme.spacing(2),
    },

    media: {
        height: 0,
        paddingTop: '80%',
        borderRadius: '16px',
        backgroundColor: '#f9fbfd',
        backgroundSize: 'contain',
    },

    backBtn: {
        marginBottom: theme.spacing(2),
        color: '#546e7a',
        textTransform: 'none',
        fontWeight: 600,
        '&:hover': {
            backgroundColor: 'transparent',
            color: '#051025',
        }
    },

    productTitle: {
        fontWeight: 800,
        color: '#051025',
        marginBottom: theme.spacing(2),
    },

    sectionLabel: {
        color: '#90a4ae',
        fontSize: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
    },

    valueText: {
        color: '#37474f',
        fontSize: '1.05rem',
        fontWeight: 600,
        marginBottom: theme.spacing(2),
    },

    /* ⭐ Premium Price Section */
    priceContainer: {
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(1),
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
        animation: "$fadePrice 0.8s ease",
    },

    priceText: {
        color: '#2e7d32',
        fontWeight: 800,
        fontSize: '2.2rem',
    },

    codText: {
        fontSize: '1rem',
        color: '#2962ff',
        fontWeight: 600,
        background: '#e3f2fd',
        padding: '4px 8px',
        borderRadius: '12px',
        animation: "$fadeCOD 1s ease-in-out infinite alternate",
    },

    divider: {
        margin: '25px 0',
        borderTop: '1px solid #f0f0f0',
    },

    /* ⭐ Trust Badge Section */
    badgeContainer: {
        display: "flex",
        gap: "14px",
        flexWrap: "wrap",
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(3),
        animation: "$fadeTrust 0.8s ease"
    },

    trustBadge: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        borderRadius: "14px",
        fontSize: "0.85rem",
        fontWeight: 700,
        background: "#f4f6f8",
        color: "#051025",
        transition: "0.3s",
        "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
        }
    },

    returnBadge: { borderLeft: "4px solid #2e7d32" },
    codBadge: { borderLeft: "4px solid #2962ff" },
    priceBadge: { borderLeft: "4px solid #ff9800" },

    "@keyframes fadeTrust": {
        "0%": { opacity: 0, transform: "translateY(20px)" },
        "100%": { opacity: 1, transform: "translateY(0)" }
    },

    "@keyframes fadePrice": {
        "0%": { opacity: 0, transform: "translateY(20px)" },
        "100%": { opacity: 1, transform: "translateY(0)" }
    },

    "@keyframes fadeCOD": {
        "0%": { transform: "scale(1)" },
        "100%": { transform: "scale(1.1)" }
    },

    actionButton: {
        borderRadius: '30px',
        padding: '12px 30px',
        fontWeight: 700,
        textTransform: 'none',
        width: '100%',
    },

    orderBtn: {
        background: 'linear-gradient(45deg,#051025 30%,#1a237e 90%)',
        color: '#fff',
    },

    inquiryBtn: {
        background: '#fff',
        color: '#051025',
        border: '2px solid #051025',
    }

}));

const View = () => {

    const history = useHistory();
    const { id } = useParams();
    const classes = useStyles();

    const [productData, setProductData] = useState({});
    const [companyData, setCompanyData] = useState({});

    useEffect(() => {
        if (!id) return;

        api.getProductById(id)
            .then(res => {
                setProductData(res.data?.productData || {});
                setCompanyData(res.data?.companyData || {});
            })
            .catch(err => console.log(err));
    }, [id]);

    return (
        <Container maxWidth="lg" className={classes.pageContainer}>

            <Button
                className={classes.backBtn}
                startIcon={<ArrowBack />}
                onClick={() => history.push('/')}
            >
                Back to Inventory
            </Button>

            <Paper className={classes.paper} elevation={0}>
                <Grid container spacing={6}>

                    {/* IMAGE */}
                    <Grid item xs={12} md={5}>
                        <CardMedia
                            className={classes.media}
                            image={productData.url || '/noimage.png'}
                            title={productData.name}
                        />
                    </Grid>

                    {/* DETAILS */}
                    <Grid item xs={12} md={7}>
                        <Typography variant="h3" className={classes.productTitle}>
                            {productData.name || "Product"}
                        </Typography>

                        <Grid container spacing={2} alignItems="flex-start">

                            {/* LEFT SIDE TEXT */}
                            <Grid item xs={9}>
                                <Grid container spacing={1}>
                                    <Grid item xs={6}>
                                        <span className={classes.sectionLabel}>Category</span>
                                        <Typography className={classes.valueText}>{productData.catagory || "N/A"}</Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <span className={classes.sectionLabel}>Shop Address</span>
                                        <Typography className={classes.valueText}>{productData.shopAddress || "N/A"}</Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <span className={classes.sectionLabel}>Shop Contact</span>
                                        <Typography className={classes.valueText}>{productData.shopContact || "N/A"}</Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <span className={classes.sectionLabel}>Manufactured By</span>
                                        <Typography className={classes.valueText}>{companyData.name || "N/A"}</Typography>
                                    </Grid>
                                </Grid>
                            </Grid>

                            {/* RIGHT SIDE QR CODE */}
{/* <Grid
  item
  xs={3}
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    // paddingLeft: "10px",
    paddingRight:"100px"
  }}
>
  {productData.qrCode && (
    <>
      <img
        src={productData.qrCode}
        alt="Payment QR"
        style={{
          width: "100px",
          height: "100px",
          objectFit: "contain",
          border: "1px solid #eee",
          padding: "7px",
          borderRadius: "6px",
          background: "#fff"
        }}
      />
      <Typography
        style={{
          fontSize: "0.75rem",
          textAlign: "center",
          marginTop: "10px",
          color: "#546e7a",
          whiteSpace: "nowrap"
        }}
      >
        Scan QR for Payment
      </Typography>
    </>
  )}
</Grid> */}

                        </Grid>

                        {/* ⭐ PREMIUM PRICE SECTION */}
                        <div className={classes.priceContainer}>
                            <Typography className={classes.priceText}>
                                ₹ {productData.price || 0}
                            </Typography>
                            <span className={classes.codText}>With COD</span>
                        </div>

                        <hr className={classes.divider} />

                        {/* ⭐ TRUST BADGES */}
                        <div className={classes.badgeContainer}>
                            <div className={`${classes.trustBadge} ${classes.returnBadge}`}>
                                <LocalShippingIcon />
                                7 Days Easy Return
                            </div>

                            <div className={`${classes.trustBadge} ${classes.codBadge}`}>
                                <PaymentIcon />
                                Cash on Delivery 
                            </div>

                            <div className={`${classes.trustBadge} ${classes.priceBadge}`}>
                                <StarBorderIcon />
                                Lowest Price Guaranteed
                            </div>
                        </div>

                        {/* ACTION BUTTONS */}
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Button
                                    className={`${classes.actionButton} ${classes.orderBtn}`}
                                    startIcon={<ShopOutlinedIcon />}
                                    onClick={() => history.push(`/orderform/${id}`)}
                                >
                                    Place Order
                                </Button>
                            </Grid>

                            <Grid item xs={12} sm={6}>
                                <Button
                                    className={`${classes.actionButton} ${classes.inquiryBtn}`}
                                    startIcon={<QueryBuilderOutlinedIcon />}
                                    onClick={() => history.push(`/inquiry/${id}`)}
                                >
                                    Make Inquiry
                                </Button>
                            </Grid>
                        </Grid>

                    </Grid>
                </Grid>
            </Paper>
        </Container>
    );
};

export default View;