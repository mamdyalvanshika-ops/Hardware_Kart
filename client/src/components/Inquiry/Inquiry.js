import React, { useState, useEffect } from 'react';
import { Avatar, Button, Paper, Grid, Typography, Container, TextField } from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import IconButton from '@material-ui/core/IconButton';
import Collapse from '@material-ui/core/Collapse';
import CloseIcon from '@material-ui/icons/Close';
import { useHistory, useParams } from 'react-router-dom';
import ContactMailIcon from '@material-ui/icons/ContactMail';
import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import { confirmAlert } from 'react-confirm-alert'; 
import 'react-confirm-alert/src/react-confirm-alert.css'; 
import * as api from '../../api/index.js';

import useStyles from './styles';

const Inquiry = () => {
    const [from, setFrom] = useState('');
    const [pid, setPid] = useState('');
    const [name, setName] = useState('');
    const [to, setTo] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [open, setOpen] = React.useState(false);
    let history = useHistory();
    let params = useParams();
    const classes = useStyles();

    useEffect(() => {
        var user = JSON.parse(localStorage.getItem('profile'));
        if (user.result.isCompany) {
            setFrom(user.result.ccontact);
            let _id = params.id;
            setPid(_id);
            let _userid = params.userid;
            setTo(_userid);
            api.getProductById(_id)
                .then(data => {
                    setName(data.data.productData.name);
                })
                .catch(err => console.log(err))
        }
        else {
            setFrom(JSON.parse(localStorage.getItem('profile')).result.email);
            let _id = params.id;
            setPid(_id);
            api.getProductById(_id)
                .then(data => {
                    setName(data.data.productData.name);
                    setTo(data.data.companyData.contact);
                })
                .catch(err => console.log(err))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
        confirmAlert({
            title: "Confirm Inquiry",
            message: `Are you sure you want to send this message regarding "${name}"?`,
            buttons: [
                {
                    label: 'Yes, Send',
                    onClick: () => {
                        var inquiryData = { productid: pid, subject: subject, message: message, from: from, to: to };
                        api.addInquiry(inquiryData)
                            .then(data => {
                                setOpen(true);
                                setMessage('');
                                setSubject('');
                                setTimeout(() => {
                                    history.push('/');
                                }, 2000); // Redirect after success
                            })
                            .catch(err => console.log(err));
                    }
                },
                {
                    label: 'Cancel',
                    onClick: () => {}
                }
            ]
        });
    };

    function handleClick(e) {
        e.preventDefault();
        history.push('/');
    }

    return (
        <Container maxWidth="sm" style={{ paddingBottom: 40, paddingTop: 20 }}>
            {/* Feedback Alert */}
            <Collapse in={open} style={{marginBottom: 20}}>
                <Alert
                    severity="success"
                    action={
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            size="small"
                            onClick={() => {
                                setOpen(false);
                            }}
                        >
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    }>
                    Inquiry Sent! Redirecting...
                </Alert>
            </Collapse>

            <Button 
                startIcon={<ArrowBack />} 
                onClick={(e) => handleClick(e)} 
                className={classes.backBtn}
            >
                Cancel & Back
            </Button>

            <Paper className={classes.paper} elevation={0}>
                <Avatar className={classes.avatar}>
                    <ContactMailIcon />
                </Avatar>
                <Typography component="h1" variant="h4" className={classes.title}>
                    Send Inquiry
                </Typography>
                <Typography component="p" className={classes.subTitle}>
                    Ask questions about product availability or specifications.
                </Typography>

                <form className={`${classes.form} ${classes.root}`} onSubmit={handleSubmit}>
                    <Grid container spacing={1}>
                        <Grid item xs={12} sm={12}>
                            <TextField 
                                disabled 
                                variant="filled" 
                                size="small"
                                fullWidth 
                                label="Product" 
                                value={name} 
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField 
                                disabled 
                                variant="filled" 
                                size="small"
                                fullWidth 
                                label="From" 
                                value={from} 
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField 
                                disabled 
                                variant="filled" 
                                size="small"
                                fullWidth 
                                label="To" 
                                value={to} 
                            />
                        </Grid>
                        
                        <Grid item xs={12} sm={12} style={{marginTop: 10}}>
                            <TextField 
                                name="subject" 
                                variant="outlined" 
                                fullWidth 
                                label="Subject" 
                                value={subject} 
                                onChange={e => setSubject(e.target.value)} 
                                required 
                                autoFocus 
                            />
                        </Grid>
                        <Grid item xs={12} sm={12}>
                            <TextField 
                                name="message" 
                                variant="outlined" 
                                fullWidth 
                                label="Message" 
                                multiline
                                rows={4}
                                value={message} 
                                onChange={e => setMessage(e.target.value)} 
                                required 
                            />
                        </Grid>
                    </Grid>
                    <Button type="submit" fullWidth variant="contained" className={classes.submit}>
                        Send Message
                    </Button>
                </form>
            </Paper>
        </Container>
    );
};

export default Inquiry;