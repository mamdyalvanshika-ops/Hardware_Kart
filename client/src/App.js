import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import { Container } from '@material-ui/core';

import Navbar from './components/Navbar/Navbar';
import Clock from './components/Clock/Clock';
import Home from './components/Home/Home';
import Auth from './components/Auth/Auth';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Seller from './components/Seller/Seller';
import ProductForm from './components/ProductForm/ProductForm';
import View from './components/View/View';
import Inquiry from './components/Inquiry/Inquiry';
import DataInquiry from './components/DataInquiry/DataInquiry';
import OrderForm from './components/OrderForm/OrderForm';
import DataOrder from './components/DataOrder/DataOrder';
import CategoryPage from './components/CategoryPage/CategoryPage';
import Cart from './components/Cart/Cart';

const App = () => {

  const isLoggedIn = () => !!localStorage.getItem('profile');

  return (
    <BrowserRouter>

      <Navbar />

      <Container
        maxWidth="lg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          marginTop: '30px'
        }}
      >

        <Clock />

        <Switch>

          {/* Home */}
          <Route
            exact
            path="/"
            render={() =>
              isLoggedIn() ? <Home /> : <Redirect to="/auth" />
            }
          />

          {/* Auth */}
          <Route exact path="/auth" component={Auth} />

          <Route exact path="/about" component={About} />

          <Route
            exact
            path="/contact"
            render={() =>
              isLoggedIn() ? <Contact /> : <Redirect to="/auth" />
            }
          />

          {/* Category Page */}
          <Route
            path="/category/:categoryName"
            render={(props) =>
              isLoggedIn() ? (
                <CategoryPage {...props} />
              ) : (
                <Redirect to="/auth" />
              )
            }
          />

          {/* View Product */}
          <Route
            exact
            path="/view/:id"
            render={(props) =>
              isLoggedIn() ? <View {...props} /> : <Redirect to="/auth" />
            }
          />

          {/* Inquiry (userid optional fix) */}
          <Route
            path="/inquiry/:id/:userid?"
            render={() =>
              isLoggedIn() ? <Inquiry /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/inquiries"
            render={() =>
              isLoggedIn() ? <DataInquiry /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/orders"
            render={() =>
              isLoggedIn() ? <DataOrder /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/productform"
            render={() =>
              isLoggedIn() ? <ProductForm /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/orderform/:id"
            render={() =>
              isLoggedIn() ? <OrderForm /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/cart"
            render={() =>
              isLoggedIn() ? <Cart /> : <Redirect to="/auth" />
            }
          />

          <Route
            exact
            path="/seller"
            render={() =>
              isLoggedIn() ? <Seller /> : <Redirect to="/auth" />
            }
          />

          <Route render={() => <Redirect to="/" />} />

        </Switch>

      </Container>
    </BrowserRouter>
  );
};

export default App;