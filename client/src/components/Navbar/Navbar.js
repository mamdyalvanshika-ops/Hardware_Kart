import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Typography,
  Toolbar,
  Avatar,
  Button,
  IconButton,
  Menu,
  MenuItem,
} from '@material-ui/core';

import { Link, useHistory, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import decode from 'jwt-decode';

import MenuIcon from '@material-ui/icons/Menu';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';

import logo from '../../images/hardwarekart-logo.jpeg';
import * as actionType from '../../actions/types';
import useStyles from './styles';

/* =======================
   COMPONENT
======================= */
const Navbar = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('profile'))
  );
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = useState(null);

  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  /* =======================
     HANDLERS
  ======================= */
  const logout = () => {
    dispatch({ type: actionType.LOGOUT });
    history.push('/auth');
    setUser(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  /* =======================
     EFFECTS
  ======================= */
  useEffect(() => {
    const token = user?.token;

    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < new Date().getTime()) {
        logout();
      }
    }

    setUser(JSON.parse(localStorage.getItem('profile')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  /* =======================
     HELPERS
  ======================= */
  const giveName = (name) => {
    if (!name) return 'User';

    return name
      .split(' ')
      .map(
        (word) => word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(' ');
  };

  /* =======================
     MOBILE MENU
  ======================= */
  const mobileMenuId = 'primary-search-account-menu-mobile';

  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      id={mobileMenuId}
      keepMounted
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      {user?.result ? (
        <>
          <MenuItem>
            <Avatar
              className={classes.purple}
              alt={user?.result.name}
              src={user?.result.imageUrl}
              style={{ width: 30, height: 30, fontSize: '0.8rem' }}
            >
              {user?.result.name
                ? user.result.name.charAt(0).toUpperCase()
                : 'U'}
            </Avatar>

            <Typography
              variant="body1"
              style={{
                fontWeight: 600,
                color: '#051025',
                marginLeft: 10,
              }}
            >
              {giveName(user?.result.name)}
            </Typography>
          </MenuItem>

          <MenuItem onClick={logout}>
            <IconButton color="inherit">
              <ExitToAppIcon style={{ color: '#f50057' }} />
            </IconButton>
            <Typography
              style={{ fontWeight: 600, color: '#f50057' }}
            >
              Logout
            </Typography>
          </MenuItem>
        </>
      ) : (
        <MenuItem
          component={Link}
          to="/auth"
          onClick={handleMobileMenuClose}
        >
          <Button variant="contained" color="primary" fullWidth>
            Sign In
          </Button>
        </MenuItem>
      )}
    </Menu>
  );

  /* =======================
     RENDER
  ======================= */
  return (
    <AppBar
      className={classes.appBar}
      position="static"
      color="inherit"
      elevation={0}
    >
      <Toolbar className={classes.contentContainer}>
        {/* BRAND */}
        <div className={classes.brandContainer}>
          <Link to="/" className={classes.brandLink}>
            <img
              src={logo}
              alt="Hardware Kart Logo"
              className={classes.image}
            />
            <Typography
              className={classes.heading}
              variant="h4"
              align="center"
            >
              Hardware{' '}
              <span className={classes.headingAccent}>Kart</span>
            </Typography>
          </Link>
        </div>

        {/* DESKTOP VIEW */}
        <div className={classes.sectionDesktop}>
          {user?.result ? (
            <div className={classes.profile}>
              <Avatar
                className={classes.purple}
                alt={user?.result.name}
                src={user?.result.imageUrl}
              >
                {user?.result.name
                  ? user.result.name.charAt(0).toUpperCase()
                  : 'U'}
              </Avatar>

              <Typography className={classes.userName} variant="h6">
                {giveName(user?.result.name)}
              </Typography>

              <Button
                variant="contained"
                className={classes.logout}
                onClick={logout}
              >
                Logout
              </Button>
            </div>
          ) : (
            <Button
              component={Link}
              to="/auth"
              variant="contained"
              className={classes.signin}
            >
              Sign In
            </Button>
          )}
        </div>

        {/* MOBILE VIEW */}
        <div className={classes.sectionMobile}>
          <IconButton
            aria-label="show more"
            aria-controls={mobileMenuId}
            aria-haspopup="true"
            onClick={handleMobileMenuOpen}
            style={{ color: 'white' }}
          >
            <MenuIcon />
          </IconButton>
        </div>
      </Toolbar>

      {renderMobileMenu}
    </AppBar>
  );
};

export default Navbar;
