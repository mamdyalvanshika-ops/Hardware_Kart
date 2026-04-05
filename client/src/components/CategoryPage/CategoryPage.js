import React, { useEffect, useState } from 'react';
import { useParams, useHistory, Link } from 'react-router-dom';
import * as api from '../../api/index.js';
import {
  Grid,
  Typography,
  Container,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import QueryBuilderOutlinedIcon from '@material-ui/icons/QueryBuilderOutlined';
import ShopOutlinedIcon from '@material-ui/icons/ShopOutlined';
import StorefrontIcon from '@material-ui/icons/Storefront';

const useStyles = makeStyles((theme) => ({
  sectionTitle: {
    fontWeight: 800,
    fontSize: '1.5rem',
    marginBottom: 20,
    borderLeft: '5px solid #2962ff',
    paddingLeft: 15,
    color: '#051025',
  },
  card: {
    height: '100%',
    borderRadius: 20,
    transition: '0.3s',
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
    '&:hover': { transform: 'translateY(-8px)' },
  },
  cardMedia: {
    height: 220,
    backgroundSize: 'contain',
    backgroundColor: '#f4f6f8',
    margin: 16,
    borderRadius: 16,
  },
  cardContent: { padding: 20 },
  productTitle: { fontWeight: 800 },
  categoryText: { fontSize: '0.85rem', textTransform: 'uppercase', color: '#78909c' },
  cardActions: { padding: 20, gap: 10 },
  cardBtn: { flex: 1, borderRadius: 10, fontWeight: 700 },
  btnOutline: { border: '2px solid #cfd8dc' },
  btnFilled: { background: '#051025', color: '#fff', '&:hover': { background: '#2962ff' } },
  addButton: { marginBottom: 20 },
}));

const CategoryPage = () => {
  const classes = useStyles();
  const history = useHistory();
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [isc, setIsc] = useState(false); // is seller
  const [disabled, setDisabled] = useState(false);

  // Check user profile for Add Product button
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('profile'));
    if (data) {
      setIsc(data.result.isCompany);
      setDisabled(data.result.isCompany);
    }
  }, []);

  // Fetch all products and filter by category
  useEffect(() => {
    api
      .getAllProduct()
      .then((res) => {
        const filtered = res.data.filter((item) => item.catagory === categoryName);
        setProducts(filtered);
      })
      .catch((err) => console.log(err));
  }, [categoryName]);

  return (
    <Container maxWidth="lg" style={{ marginTop: 40 }}>
      {/* 1️⃣ Category Name */}
      <Typography className={classes.sectionTitle}>{categoryName} Products</Typography>

      {/* 2️⃣ Add Product / Manage Inventory button for seller */}
      {isc && (
        <Button
          variant="contained"
          color="primary"
          startIcon={<StorefrontIcon />}
          className={classes.addButton}
          onClick={() => history.push('/seller')}
        >
          {!disabled ? 'Add Product' : 'Manage Inventory'}
        </Button>
      )}

      {/* 3️⃣ Products Grid */}
      <Grid container spacing={4}>
        {/* Empty message if no products */}
        {products.length === 0 && (
          <Typography variant="subtitle1" style={{ marginLeft: 15 }}>
            No products in this category yet.
          </Typography>
        )}

        {products.map((row) => (
          <Grid item xs={12} sm={6} md={4} key={row._id}>
                      <Link to={`/view/${row._id}`} style={{ textDecoration: 'none' }}>

      <Card className={classes.card}>
        {/* Product Image */}
        <CardMedia className={classes.cardMedia} image={row.url} title={row.name} />

        {/* Product Info */}
        <CardContent className={classes.cardContent}>
          {/* Product Title */}
          <Typography className={classes.productTitle}>{row.name}</Typography>

          {/* Category */}
          <Typography
            variant="caption"
            style={{ textTransform: 'uppercase', fontWeight: 700, color: '#90a4ae', marginTop: 8 }}
          >
            Category
          </Typography>
          <Typography style={{ fontWeight: 600, color: '#37474f' }}>{row.catagory}</Typography>

          {/* Price */}
          <Typography
            style={{
              fontWeight: 800,
              color: '#2e7d32', // Green color
              fontSize: '1.25rem',
              marginTop: 10,
            }}
          >
            ₹{row.price || 0}
          </Typography>
        </CardContent>

        {/* Buttons */}
        <CardActions className={classes.cardActions}>
          <Button
            className={`${classes.cardBtn} ${classes.btnOutline}`}
            startIcon={<QueryBuilderOutlinedIcon />}
            onClick={() => history.push(`/inquiry/${row._id}/user123`)}
          >
            Inquiry
          </Button>
          <Button
            className={`${classes.cardBtn} ${classes.btnFilled}`}
            startIcon={<ShopOutlinedIcon />}
            onClick={() => history.push(`/orderform/${row._id}`)}
          >
            Order
          </Button>
        </CardActions>
      </Card>
                  </Link>
    </Grid>
  ))}
</Grid>

    </Container>
  );
};

export default CategoryPage;
