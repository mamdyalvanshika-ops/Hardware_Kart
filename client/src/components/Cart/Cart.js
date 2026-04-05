import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import AllInboxOutlinedIcon from '@material-ui/icons/AllInboxOutlined';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';

const useStyles = makeStyles((theme) => ({
  rootContainer: { paddingTop: theme.spacing(4), paddingBottom: theme.spacing(8) },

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
}));

const Cart = () => {
  const classes = useStyles();
  const history = useHistory();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const goToView = (id) => {
    history.push(`/view/${id}`);
  };

  return (
    <Container maxWidth="lg" className={classes.rootContainer}>
      <Typography
        variant="h4"
        style={{
          marginBottom: 20,
          fontWeight: 800,
          borderLeft: '5px solid #2962ff',
          paddingLeft: 15,
        }}
      >
        My Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Typography variant="h6" color="textSecondary">
          Your cart is empty.
        </Typography>
      ) : (
        <Grid container spacing={4}>
          {cartItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item._id}>
              <Card className={classes.card}>

                {/* CLICKABLE IMAGE */}
                <CardMedia
                  className={classes.cardMedia}
                  image={item.url}
                  title={item.name}
                  onClick={() => goToView(item._id)}
                />

                <CardContent
                  className={classes.cardContent}
                  onClick={() => goToView(item._id)}
                >
                  <Typography className={classes.productTitle}>
                    {item.name}
                  </Typography>

                  <Typography style={{ fontWeight: 600, color: '#37474f', marginTop: 8 }}>
                    Category: {item.catagory}
                  </Typography>

                  <Typography
                    style={{
                      fontWeight: 800,
                      color: '#2e7d32',
                      fontSize: '1.25rem',
                      marginTop: 10,
                    }}
                  >
                    ₹{item.price || 0}
                  </Typography>
                </CardContent>

                <CardActions className={classes.cardActions}>

                  {/* ORDER BUTTON */}
                  <Button
                    className={classes.cardBtn}
                    startIcon={<AllInboxOutlinedIcon />}
                    variant="contained"
                    style={{ background: '#2962ff', color: '#fff' }}
                    onClick={() => history.push(`/orderform/${item._id}`)}
                  >
                    Order
                  </Button>

                  {/* REMOVE BUTTON */}
                  <Button
                    className={classes.cardBtn}
                    startIcon={<ShoppingCartOutlinedIcon />}
                    variant="outlined"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </Button>

                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Cart;
