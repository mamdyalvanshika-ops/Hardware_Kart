import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  // Define Animations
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
    marginTop: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(5),
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)', // Deeper shadow
    borderTop: '6px solid #051025', // Brand Signature
    animation: '$fadeInUp 0.6s ease-out', // Apply Animation
  },
  root: {
    '& .MuiTextField-root': {
      margin: theme.spacing(1.5), // More breathing room
    },
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px',
      backgroundColor: '#f9fbfd', // Very light grey bg for inputs
      transition: 'all 0.3s ease',
      '& fieldset': {
        borderColor: '#e0e0e0',
      },
      '&:hover fieldset': {
        borderColor: '#2962ff', // Hover color
      },
      '&.Mui-focused': {
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 10px rgba(41, 98, 255, 0.05)', // Subtle glow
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
    backgroundColor: '#e3f2fd', // Light Blue
    color: '#051025', // Midnight Icon
    width: theme.spacing(8),
    height: theme.spacing(8),
    boxShadow: 'inset 0 0 10px rgba(41, 98, 255, 0.1)',
    transition: 'transform 0.4s ease',
    '&:hover': {
        transform: 'rotate(10deg) scale(1.05)', // Playful interaction
    }
  },
  form: {
    width: '100%', 
    marginTop: theme.spacing(3),
  },
  submit: {
    margin: theme.spacing(4, 0, 2),
    height: '56px',
    borderRadius: '28px',
    background: 'linear-gradient(45deg, #051025 30%, #1a237e 90%)', // Gradient for depth
    color: '#ffffff',
    fontWeight: 700,
    fontSize: '1rem',
    textTransform: 'none',
    boxShadow: '0 4px 12px rgba(5, 16, 37, 0.3)',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(45deg, #2962ff 30%, #1565c0 90%)', // Switch to Cobalt on Hover
      boxShadow: '0 8px 20px rgba(41, 98, 255, 0.4)',
      transform: 'translateY(-2px)',
    },
  },
  backBtn: {
    marginBottom: theme.spacing(2),
    color: '#546e7a',
    textTransform: 'none',
    fontWeight: 600,
    paddingLeft: 0,
    transition: 'transform 0.2s',
    '&:hover': {
        color: '#051025',
        backgroundColor: 'transparent',
        transform: 'translateX(-5px)', // Slide back effect
    }
  },
  title: {
    fontWeight: 800,
    color: '#051025',
    marginBottom: theme.spacing(1),
    letterSpacing: '-0.5px',
  },
  subTitle: {
    color: '#546e7a',
    fontSize: '1rem',
    marginBottom: theme.spacing(2),
    textAlign: 'center',
    maxWidth: '80%',
  }
}));