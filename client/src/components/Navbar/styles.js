import { makeStyles } from '@material-ui/core/styles';
import { deepPurple } from '@material-ui/core/colors';

export default makeStyles((theme) => ({
  appBar: {
    borderRadius: 0,
    margin: 0,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#051025', // Deep Midnight Blue
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.4)',
    position: 'sticky',
    top: 0,
    zIndex: 1000, 
  },
  contentContainer: {
    width: '100%',
    maxWidth: '1440px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 24px',
    [theme.breakpoints.down('xs')]: {
      padding: '10px 15px',
    },
  },
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
  },
  heading: {
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: 800,
    letterSpacing: '-0.5px',
    marginLeft: '15px',
    display: 'inline-block',
    [theme.breakpoints.down('xs')]: {
      fontSize: '1.5rem', 
      marginLeft: '8px',
    },
  },
  headingAccent: {
    color: '#2962ff', // Electric Cobalt Accent
  },
  image: {
    borderRadius: '50%',
    border: '2px solid #2962ff', // Electric Cobalt Border
    padding: '2px',
    transition: 'transform 0.3s ease',
    height: '50px',
    [theme.breakpoints.down('xs')]: {
      height: '35px', 
    },
  },
  // VIEW TOGGLES
  sectionDesktop: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
      alignItems: 'center',
    },
  },
  sectionMobile: {
    display: 'flex',
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
  // PROFILE STYLES
  profile: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1c2a48', // Lighter Navy capsule
    borderRadius: '50px',
    padding: '5px 8px 5px 20px',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  userName: {
    display: 'flex',
    alignItems: 'center',
    color: '#e0e6ed',
    fontWeight: 600,
    fontSize: '1rem',
    marginRight: '20px',
  },
  purple: {
    color: theme.palette.getContrastText(deepPurple[500]),
    backgroundColor: deepPurple[500],
    width: theme.spacing(4),
    height: theme.spacing(4),
    fontSize: '1rem',
    marginRight: '15px',
  },
  logout: {
    borderRadius: '30px',
    backgroundColor: '#d32f2f', // Industrial Red
    color: '#fff',
    padding: '6px 20px',
    textTransform: 'none',
    fontWeight: 700,
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: '#b71c1c',
      boxShadow: '0 4px 12px rgba(211, 47, 47, 0.4)',
    },
  },
  signin: {
    borderRadius: '30px',
    backgroundColor: '#2962ff', // Electric Cobalt
    color: '#ffffff', // White Text
    fontWeight: 800,
    padding: '8px 25px',
    boxShadow: '0 4px 12px rgba(41, 98, 255, 0.3)',
    '&:hover': {
      backgroundColor: '#1565c0',
      boxShadow: '0 6px 16px rgba(41, 98, 255, 0.4)',
    },
  },
  mobileMenuIcon: {
      color: '#ffffff',
  }
}));