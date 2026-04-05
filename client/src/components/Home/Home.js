import React, { useState, useEffect } from 'react';
import { Link, useHistory } from 'react-router-dom';
import * as api from '../../api/index.js';

import {
  Button,
  Grid,
  Typography,
  Container,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Paper,
  Box,
} from '@material-ui/core';

import { makeStyles } from '@material-ui/core/styles';

import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';
import DraftsOutlinedIcon from '@material-ui/icons/DraftsOutlined';
import StorefrontIcon from '@material-ui/icons/Storefront';
import AllInboxOutlinedIcon from '@material-ui/icons/AllInboxOutlined';

import Admin from '../Admin/Admin';

import computerImg from '../../assets/categories/computer.jpg';
import electronicsImg from '../../assets/categories/electronics.jpg';
import electricalImg from '../../assets/categories/electrical.jpg';
import plumbingImg from '../../assets/categories/plumbing.jpg';
import vehicleImg from '../../assets/categories/vehicle.png';

const useStyles = makeStyles((theme) => ({
  rootContainer: { paddingTop: theme.spacing(4), paddingBottom: theme.spacing(8) },
  heroSection: {
    position: 'relative',
    padding: theme.spacing(6),
    marginBottom: theme.spacing(6),
    borderRadius: 24,
    background: 'linear-gradient(135deg, #051025 0%, #0a1f4d 100%)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
    color: '#fff',
    overflow: 'hidden',
  },
  heroDecor: {
    position: 'absolute',
    top: '-50%',
    right: '-10%',
    width: 400,
    height: 400,
    borderRadius: '50%',
    background: 'rgba(41,98,255,0.1)',
  },
  welcomeText: { fontWeight: 900, fontSize: '2.5rem' },
  subText: { color: '#b0bec5', marginTop: 10, maxWidth: 600 },
  actionButtonContainer: { marginTop: 30, display: 'flex', gap: 16, flexWrap: 'wrap' },
  heroBtnPrimary: {
    background: '#2962ff',
    color: '#fff',
    padding: '12px 32px',
    borderRadius: 12,
    fontWeight: 700,
    '&:hover': { background: '#1565c0' },
  },
  heroBtnSecondary: {
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.2)',
    padding: '12px 32px',
    borderRadius: 12,
  },
  sectionTitle: {
    fontWeight: 800,
    fontSize: '1.5rem',
    marginBottom: 20,
    borderLeft: '5px solid #2962ff',
    paddingLeft: 15,
    color: '#051025',
  },
  categoryCard: {
    height: 160,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
    transition: '0.3s',
    '&:hover': { transform: 'translateY(-8px)' },
  },
  categoryImage: { width: '100%', height: '100%', objectFit: 'cover' },
  categoryName: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    background: 'rgba(0,0,0,0.6)',
    color: '#fff',
    textAlign: 'center',
    padding: 8,
    fontWeight: 700,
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
  cardActions: { padding: 20, gap: 10 },
  cardBtn: { flex: 1, borderRadius: 10, fontWeight: 700 },
  btnOutline: { border: '2px solid #cfd8dc' },
  btnFilled: { background: '#051025', color: '#fff', '&:hover': { background: '#2962ff' } },

  amazonBtn: {
  background: '#2962ff',
  color: '#fff',
  borderRadius: 10,
  fontWeight: 700,
  textTransform: 'none',
  flex: 1,
  '&:hover': {
    background: '#1565c0',
  },
},

}));

const categories = [
  { name: 'Computer', img: computerImg },
  { name: 'Electronics', img: electronicsImg },
  { name: 'Electrical', img: electricalImg },
  { name: 'Plumbing', img: plumbingImg },
  { name: 'Vehicle', img: vehicleImg },
];

const Home = () => {
  const classes = useStyles();
  const history = useHistory();

  const [isc, setIsc] = useState(false);
  const [isa, setIsa] = useState(false);
  const [list, setList] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [cart, setCart] = useState([]); // Products added to cart
  const [addedProducts, setAddedProducts] = useState([]); // Track added product IDs

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('profile'));
    if (data) {
      setIsc(data.result.isCompany);
      setDisabled(data.result.isCompany);

      if (data.result.email === 'admin@gmail.com') setIsa(true);

      api.getAllProduct()
        .then((res) => setList(res.data))
        .catch((err) => console.log(err));
    }
  }, []);

  if (isa) return <Admin />;

  const handleAddToCart = (product) => {
  if (!addedProducts.includes(product._id)) {
    setCart((prev) => {
      const newCart = [...prev, product];
      localStorage.setItem('cart', JSON.stringify(newCart)); // save to localStorage
      return newCart;
    });
    setAddedProducts((prev) => [...prev, product._id]);
  }
};


  return (
    <Container maxWidth="lg" className={classes.rootContainer}>
      {/* HERO */}
      <Paper className={classes.heroSection}>
        <div className={classes.heroDecor} />
        <Typography className={classes.welcomeText}>Welcome to Hardware Kart</Typography>
        <Typography className={classes.subText}>
          Your trusted hub for premium industrial hardware and professional tools.
        </Typography>

        <div className={classes.actionButtonContainer}>
          <Button
            className={classes.heroBtnPrimary}
            startIcon={<StorefrontIcon />}
            onClick={() => history.push('/seller')}
          >
            {!isc ? 'Become a Seller' : 'Manage Inventory'}
          </Button>

          {!disabled && (
            <>
              <Button
                className={classes.heroBtnSecondary}
                startIcon={<AllInboxOutlinedIcon />}
                onClick={() => history.push('/orders')}
              >
                My Orders
              </Button>

              <Button
                className={classes.heroBtnSecondary}
                startIcon={<DraftsOutlinedIcon />}
                onClick={() => history.push('/inquiries')}
              >
                Inquiries
              </Button>

              <Button
                className={classes.heroBtnSecondary}
                startIcon={<ShoppingCartOutlinedIcon style={{ color: cart.length > 0 ? '#000' : '#fff' }} />}
                onClick={() => history.push('/cart')}
              >
                Add to Cart
              </Button>
            </>
          )}
        </div>
      </Paper>

      {/* POPULAR CATEGORIES */}
      <Box mt={6} mb={8}>
        <Typography className={classes.sectionTitle}>Popular Categories</Typography>
        <Grid container spacing={4} style={{ marginTop: 20 }}>
          {categories.map((cat, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <Link to={`/category/${cat.name}`} style={{ textDecoration: 'none' }}>
                <Paper className={classes.categoryCard}>
                  <img src={cat.img} alt={cat.name} className={classes.categoryImage} />
                  <Typography className={classes.categoryName}>{cat.name}</Typography>
                </Paper>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CURRENT INVENTORY */}
      <Typography className={classes.sectionTitle}>Current Inventory</Typography>
      <Grid container spacing={4}>
        {list.map((row) => (
          <Grid item xs={12} sm={6} md={4} key={row._id}>
            <Link to={`/view/${row._id}`} style={{ textDecoration: 'none' }}>
              <Card className={classes.card}>
                <CardMedia className={classes.cardMedia} image={row.url} title={row.name} />
                <CardContent className={classes.cardContent}>
                  <Typography className={classes.productTitle}>{row.name}</Typography>
                  <Typography
                    variant="caption"
                    style={{ textTransform: 'uppercase', fontWeight: 700, color: '#90a4ae', marginTop: 8 }}
                  >
                    Category
                  </Typography>
                  <Typography style={{ fontWeight: 600, color: '#37474f' }}>{row.catagory}</Typography>
                  <Typography
                    style={{
                      fontWeight: 800,
                      color: '#2e7d32',
                      fontSize: '1.25rem',
                      marginTop: 10,
                    }}
                  >
                    ₹{row.price || 0}
                  </Typography>
                </CardContent>
                <CardActions className={classes.cardActions}>
                  {/* Inventory Add to Cart - same size as Order button */}
                  <Button
                    className={classes.amazonBtn}
                    startIcon={
                      <ShoppingCartOutlinedIcon
                        style={{ color: addedProducts.includes(row._id) ? '#000' : '#fff' }}
                      />
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(row);
                    }}
                  >
                    Add to Cart
                  </Button>

                  <Button
                    className={`${classes.cardBtn} ${classes.btnFilled}`}
                    startIcon={<AllInboxOutlinedIcon />}
                    onClick={(e) => {
                      e.preventDefault();
                      history.push(`/orderform/${row._id}`);
                    }}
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

export default Home;
