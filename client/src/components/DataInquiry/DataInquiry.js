import React, { useState, useEffect } from 'react';
import { useHistory } from "react-router-dom";
import * as api from '../../api/index.js';
import { Button, Typography, Container, Paper, Chip, Avatar } from '@material-ui/core';
import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import ReplyIcon from '@material-ui/icons/Reply';
import PersonIcon from '@material-ui/icons/Person';
import BusinessIcon from '@material-ui/icons/Business';
import { makeStyles } from '@material-ui/core/styles';
import { Skeleton } from "@material-ui/lab";

var user;

const useStyles = makeStyles((theme) => ({

    rootContainer: {
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(8),
    },

    pageHeader: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: theme.spacing(4),
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: theme.spacing(2),
    },

    pageTitle: {
        fontWeight: 800,
        color: '#051025',
        marginLeft: theme.spacing(2),
    },

    backBtn: {
        color: '#546e7a',
        textTransform: 'none',
        fontWeight: 600,
        '&:hover': {
            backgroundColor: 'transparent',
            color: '#051025',
        }
    },

    /* ================= CHAT MESSAGE LAYOUT ================= */

    messageRow: {
        width: '100%',
        display: 'flex',
        marginBottom: theme.spacing(3),
    },

    sentRow: {
        justifyContent: 'flex-end',
    },

    receivedRow: {
        justifyContent: 'flex-start',
    },

    messageCard: {
        width: '100%',
        maxWidth: '855px',
        padding: theme.spacing(3),
        borderRadius: '18px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        transition: 'all 0.25s ease',

        '&:hover': {
            transform: 'translateY(-4px) scale(1.01)',
            boxShadow: '0 14px 32px rgba(0,0,0,0.12)',
        }
    },

    sentCard: {
        backgroundColor: '#e3f2fd',
        border: '1px solid #bbdefb',
    },

    receivedCard: {
        backgroundColor: '#ffffff',
        border: '1px solid #f0f0f0',
    },

    subjectLine: {
        fontWeight: 700,
        color: '#051025',
        marginBottom: theme.spacing(1),
    },

    messageBody: {
        color: '#37474f',
        fontSize: '1rem',
        lineHeight: 1.6,
        marginBottom: theme.spacing(2),
    },

    metaContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing(2),
        paddingTop: theme.spacing(2),
        borderTop: '1px solid rgba(0,0,0,0.05)',
        flexWrap: 'wrap',
        gap: '12px'
    },

    timestamp: {
        fontSize: '0.75rem',
        color: '#90a4ae',
        fontWeight: 500,
    },

    productChip: {
        backgroundColor: '#051025',
        color: '#fff',
        fontWeight: 600,
        height: '24px',
        fontSize: '0.75rem',
    },

    userChip: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: theme.spacing(2),
    },

    avatar: {
        width: 32,
        height: 32,
        backgroundColor: '#2962ff',
    },

    senderName: {
        fontWeight: 600,
        fontSize: '0.9rem',
        color: '#546e7a',
    },

    replyBtn: {
        backgroundColor: '#2962ff',
        color: '#fff',
        borderRadius: '22px',
        textTransform: 'none',
        padding: '7px 22px',
        fontSize: '0.85rem',
        transition: 'all 0.25s ease',

        '&:hover': {
            backgroundColor: '#1565c0',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 18px rgba(41,98,255,0.35)',
        }
    }

}));

/* ================= COMPONENT ================= */

const DataInquiry = () => {

    const classes = useStyles();
    const [list, setList] = useState([]);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true);

    let history = useHistory();

    useEffect(() => {

        user = JSON.parse(localStorage.getItem('profile'));

        if (user?.result?.isCompany) {
            setEmail(user.result.ccontact);
        } else {
            setEmail(user.result.email);
        }

        api.getInquiry()
            .then(data => {
                setList(data.data);
                setLoading(false);
            })
            .catch(err => console.log(err));

    }, []);

    function handleClick(e) {
        e.preventDefault();
        history.push('/');
    }

    function gotoInquiry(row, e) {
        e.preventDefault();

        let userid = 'blah';

        if (user?.result?.isCompany) {
            userid = row.inquiryData.from;
        }

        history.push({
            pathname: `/inquiry/${row.inquiryData.productid}/${userid}`,
            state: { id: row.inquiryData.productid, userid }
        });
    }

    return (
        <Container maxWidth="md" className={classes.rootContainer}>

            {/* Header */}
            <div className={classes.pageHeader}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={handleClick}
                    className={classes.backBtn}
                >
                    Back
                </Button>

                <Typography variant="h5" className={classes.pageTitle}>
                    Message Center
                </Typography>
            </div>

            {loading ? (
                <>
                    <Skeleton height={150} style={{ marginBottom: 20, borderRadius: 16 }} />
                    <Skeleton height={150} style={{ marginBottom: 20, borderRadius: 16 }} />
                </>
            ) : (
                list.map((row, index) => {

                    const isSender = email === row.inquiryData.from;

                    return (
                        <div
                            key={index}
                            className={`${classes.messageRow} ${isSender ? classes.sentRow : classes.receivedRow}`}
                        >
                            <Paper className={`${classes.messageCard} ${isSender ? classes.sentCard : classes.receivedCard}`} elevation={0}>

                                <div className={classes.userChip}>
                                    <Avatar className={classes.avatar}>
                                        {isSender ? <PersonIcon /> : <BusinessIcon />}
                                    </Avatar>

                                    <Typography className={classes.senderName}>
                                        {isSender ? 'You sent' : `From: ${row.inquiryData.from}`}
                                    </Typography>

                                    {!isSender && (
                                        <Chip
                                            label="Received"
                                            size="small"
                                            style={{
                                                backgroundColor: '#e8f5e9',
                                                color: '#2e7d32',
                                                fontWeight: 700
                                            }}
                                        />
                                    )}
                                </div>

                                <Typography variant="h6" className={classes.subjectLine}>
                                    {row.inquiryData.subject}
                                </Typography>

                                <Typography className={classes.messageBody}>
                                    {row.inquiryData.message}
                                </Typography>

                                <div className={classes.metaContainer}>

                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <Chip
                                            label={row.productData.name}
                                            className={classes.productChip}
                                            size="small"
                                        />

                                        <Typography className={classes.timestamp}>
                                            {new Date(row.inquiryData.date).toLocaleString()}
                                        </Typography>
                                    </div>

                                    {!isSender && (
                                        <Button
                                            variant="contained"
                                            className={classes.replyBtn}
                                            startIcon={<ReplyIcon />}
                                            onClick={(e) => gotoInquiry(row, e)}
                                        >
                                            Reply
                                        </Button>
                                    )}

                                </div>

                            </Paper>
                        </div>
                    );
                })
            )}

            {!loading && list.length === 0 && (
                <div style={{ textAlign: 'center', marginTop: 50, color: '#90a4ae' }}>
                    <Typography variant="h6">
                        No messages found.
                    </Typography>
                </div>
            )}

        </Container>
    );
};

export default DataInquiry;