import React, { useState, useEffect } from 'react';
import { Typography, Container, Paper } from '@material-ui/core';
import AccessTimeIcon from '@material-ui/icons/AccessTime';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
    /* Shadow Pulse Animation */
    '@keyframes pulseGlow': {
        '0%': {
            boxShadow: '0 4px 10px rgba(41, 98, 255, 0.3)',
        },
        '50%': {
            boxShadow: '0 8px 25px rgba(0, 229, 255, 0.5)',
        },
        '100%': {
            boxShadow: '0 4px 10px rgba(41, 98, 255, 0.3)',
        },
    },

    /* Background Gradient Animation */
    '@keyframes gradientMove': {
        '0%': {
            backgroundPosition: '0% 50%',
        },
        '50%': {
            backgroundPosition: '100% 50%',
        },
        '100%': {
            backgroundPosition: '0% 50%',
        },
    },

    clockContainer: {
        display: 'flex',
        justifyContent: 'flex-end',
        paddingTop: theme.spacing(2),
        paddingBottom: theme.spacing(1),
    },

    clockBadge: {
        display: 'flex',
        alignItems: 'center',
        padding: '8px 24px',
        borderRadius: '50px',
        background: 'linear-gradient(270deg, #051025, #1a237e, #2962ff)',
        backgroundSize: '200% 200%',
        color: '#ffffff',
        animation: '$gradientMove 6s ease infinite, $pulseGlow 3s infinite',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        transition: 'transform 0.3s ease',
        cursor: 'default',
        '&:hover': {
            transform: 'scale(1.05)',
        },
    },

    icon: {
        color: '#00e5ff',
        marginRight: theme.spacing(1.5),
        fontSize: '1.5rem',
        filter: 'drop-shadow(0 0 5px rgba(0, 229, 255, 0.6))',
    },

    timeText: {
        fontFamily: "'Roboto Mono', monospace",
        fontWeight: 700,
        fontSize: '1rem',
        letterSpacing: '1px',
        textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
    },
}));

const Clock = () => {
    const classes = useStyles();
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formattedTime = time
        .toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        })
        .replace(',', '');

    return (
        <Container maxWidth="lg" className={classes.clockContainer}>
            <Paper className={classes.clockBadge} elevation={0}>
                <AccessTimeIcon className={classes.icon} />
                <Typography variant="caption" className={classes.timeText}>
                    {formattedTime} IST
                </Typography>
            </Paper>
        </Container>
    );
};

export default Clock;
