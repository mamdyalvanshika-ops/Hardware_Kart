import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  // Define Animation
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(20px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },

  paper: {
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(5),
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 12px 40px rgba(0,0,0,0.12)', // Deeper, softer shadow
    borderTop: '6px solid #051025', // Brand Accent Top Border
    animation: '$fadeInUp 0.6s ease-out', // Apply entrance animation
  },
  root: {
    '& .MuiTextField-root': {
      margin: theme.spacing(1),
    },
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px',
      backgroundColor: '#f9fbfd', // Very light grey bg
      transition: 'all 0.3s ease',
      '& fieldset': {
        borderColor: '#e0e0e0',
      },
      '&:hover fieldset': {
        borderColor: '#2962ff',
      },
      '&.Mui-focused': {
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 12px rgba(41, 98, 255, 0.05)',
        '& fieldset': {
          borderColor: '#2962ff', // Electric Cobalt Focus
          borderWidth: '2px',
        },
      },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#051025',
      fontWeight: 700,
    }
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: '#e3f2fd', // Light blue bg
    color: '#051025', // Dark Icon
    width: theme.spacing(7),
    height: theme.spacing(7),
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
    marginBottom: theme.spacing(2),
  },
  form: {
    width: '100%', 
    marginTop: theme.spacing(3),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    height: '56px',
    borderRadius: '28px',
    background: 'linear-gradient(45deg, #051025 30%, #1a237e 90%)', // Gradient
    color: '#ffffff',
    fontWeight: 700,
    fontSize: '1rem',
    textTransform: 'none',
    boxShadow: '0 4px 15px rgba(5, 16, 37, 0.3)',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(45deg, #2962ff 30%, #1565c0 90%)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(41, 98, 255, 0.4)',
    },
  },
  googleButton: {
    marginBottom: theme.spacing(2),
    borderRadius: '28px',
    height: '56px',
    textTransform: 'none',
    fontWeight: 600,
    backgroundColor: '#ffffff',
    color: '#546e7a',
    border: '1px solid #cfd8dc',
    boxShadow: 'none',
    transition: 'all 0.2s',
    '&:hover': {
      backgroundColor: '#f5f7fa',
      borderColor: '#b0bec5',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    },
  },
  switchModeBtn: {
    color: '#2962ff',
    fontWeight: 700,
    textTransform: 'none',
    '&:hover': {
      backgroundColor: 'rgba(41, 98, 255, 0.05)',
      textDecoration: 'underline',
    },
  },
  title: {
    fontWeight: 800,
    color: '#051025',
    marginBottom: theme.spacing(1),
    letterSpacing: '-0.5px',
  }
}));
