import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({

  '@keyframes fadeInUp': {
    '0%': { opacity: 0, transform: 'translateY(20px)' },
    '100%': { opacity: 1, transform: 'translateY(0)' },
  },

  paper: {
    marginTop: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(5),
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
    borderTop: '6px solid #051025',
    animation: '$fadeInUp 0.5s ease-out',
  },

  root: {

    /* ✅ Uniform TextField spacing */
    '& .MuiTextField-root': {
      margin: theme.spacing(1.5),
      width: '100%',
    },

    /* ✅ Make ALL input boxes equal size */
    '& .MuiOutlinedInput-root': {
      height: '56px',
      borderRadius: '10px',
      backgroundColor: '#f9fbfd',

      '& input': {
        padding: '14px',
      },

      '& fieldset': {
        borderColor: '#e0e0e0',
      },

      '&:hover fieldset': {
        borderColor: '#2962ff',
      },

      '&.Mui-focused': {
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 10px rgba(41,98,255,0.05)',

        '& fieldset': {
          borderColor: '#2962ff',
          borderWidth: '2px',
        },
      },
    },

    /* ✅ Fix Select dropdown alignment */
    '& .MuiSelect-root': {
      display: 'flex',
      alignItems: 'center',
      height: '100%',
      paddingTop: 0,
      paddingBottom: 0,
    },

    /* ✅ Fix Label Position */
    '& .MuiInputLabel-outlined': {
      transform: 'translate(14px, 18px) scale(1)',
    },

    '& .MuiInputLabel-shrink': {
      transform: 'translate(14px, -6px) scale(0.75)',
    }
  },

  avatar: {
    margin: theme.spacing(1),
    backgroundColor: '#e3f2fd',
    color: '#051025',
    width: theme.spacing(7),
    height: theme.spacing(7),
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
  },

  form: {
    width: '100%',
    marginTop: theme.spacing(2),
  },

  fileInput: {
    width: '97%',
    margin: '10px 0 20px 0',
    padding: '20px',
    border: '2px dashed #cfd8dc',
    borderRadius: '12px',
    backgroundColor: '#f4f6f8',
    textAlign: 'center',
    cursor: 'pointer',
    transition: '0.2s',

    '&:hover': {
      backgroundColor: '#e3f2fd',
      borderColor: '#2962ff',
    }
  },

  submit: {
    margin: theme.spacing(3, 0, 2),
    height: '50px',
    borderRadius: '25px',
    background: 'linear-gradient(45deg,#051025 30%,#1a237e 90%)',
    color: '#ffffff',
    fontWeight: 700,
    textTransform: 'none',
    boxShadow: '0 4px 12px rgba(5,16,37,0.3)',
    transition: '0.3s',

    '&:hover': {
      background: 'linear-gradient(45deg,#2962ff 30%,#1565c0 90%)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(41,98,255,0.4)',
    },
  },

  backBtn: {
    marginBottom: theme.spacing(2),
    color: '#546e7a',
    textTransform: 'none',
    fontWeight: 600,
    paddingLeft: 0,

    '&:hover': {
      color: '#051025',
      backgroundColor: 'transparent',
      textDecoration: 'underline',
    }
  },

  title: {
    fontWeight: 800,
    color: '#051025',
    marginBottom: theme.spacing(1),
  },

  subTitle: {
    color: '#546e7a',
    fontSize: '0.95rem',
    marginBottom: theme.spacing(3),
    textAlign: 'center',
  },

}));