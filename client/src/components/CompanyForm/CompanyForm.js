import React, { useState, useEffect } from 'react';
import { Avatar, Button, Paper, Grid, Typography, Container, TextField } from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import IconButton from '@material-ui/core/IconButton';
import Collapse from '@material-ui/core/Collapse';
import CloseIcon from '@material-ui/icons/Close';
import { useHistory } from 'react-router-dom';
import ContactMailIcon from '@material-ui/icons/ContactMail';
import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import { confirmAlert } from 'react-confirm-alert'; 
import 'react-confirm-alert/src/react-confirm-alert.css'; 
import * as api from '../../api/index.js';

import useStyles from './styles';

const CompanyForm = () => {
    const [address, setAddress] = useState('');
    const [gst, setGst] = useState('');
    const [name, setName] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [contact, setContact] = useState(''); // email
    const [phone, setPhone] = useState('');     // ✅ NEW
    const [description, setDescription] = useState('');
    const [open, setOpen] = React.useState(false);

    const history = useHistory();
    const classes = useStyles();

    useEffect(() => {}, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        confirmAlert({
            title: "Submit Application?",
            message: "Your Seller Account Request will be verified within 2-3 Business Days.",
            buttons: [
                {
                    label: 'Submit Request',
                    onClick: () => {
                        const companyData = {
                            name,
                            gst,
                            address,
                            city,
                            state,
                            contact,     // email
                            phone,       // ✅ NEW
                            description
                        };

                        api.addCompany(companyData)
                            .then(() => {
                                setOpen(true);
                                setName('');
                                setAddress('');
                                setCity('');
                                setState('');
                                setContact('');
                                setPhone('');   // ✅ reset
                                setGst('');
                                setDescription('');
                            })
                            .catch(err => console.log(err));
                    }
                },
                { label: 'Cancel', onClick: () => {} }
            ]
        });
    };

    function handleClick(e) {
        e.preventDefault();
        history.push('/');
    }

    return (
        <Container component="main" maxWidth="sm" style={{ paddingBottom: 40, paddingTop: 20 }}>

            <Collapse in={open} style={{marginBottom: 20}}>
                <Alert
                    severity="success"
                    action={
                        <IconButton size="small" onClick={() => setOpen(false)}>
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    }>
                    Application Sent Successfully! We will contact you shortly.
                </Alert>
            </Collapse>

            <Button startIcon={<ArrowBack />} onClick={handleClick} className={classes.backBtn}>
                Back to Dashboard
            </Button>

            <Paper className={classes.paper} elevation={0}>
                <Avatar className={classes.avatar}>
                    <ContactMailIcon style={{ fontSize: 35 }} />
                </Avatar>

                <Typography component="h1" variant="h4" className={classes.title}>
                    Partner Application
                </Typography>

                <Typography component="p" className={classes.subTitle}>
                    Join the Hardware Kart network as a verified industrial seller.
                </Typography>

                <form className={`${classes.form} ${classes.root}`} onSubmit={handleSubmit}>
                    <Grid container spacing={1}>

                        <Grid item xs={12}>
                            <TextField label="Company Name" fullWidth variant="outlined"
                                value={name} onChange={e => setName(e.target.value)} required />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField label="GST / Tax ID" fullWidth variant="outlined"
                                value={gst} onChange={e => setGst(e.target.value)} required />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField label="Registered Address" fullWidth variant="outlined"
                                value={address} onChange={e => setAddress(e.target.value)} required />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField label="City" fullWidth variant="outlined"
                                value={city} onChange={e => setCity(e.target.value)} required />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField label="State" fullWidth variant="outlined"
                                value={state} onChange={e => setState(e.target.value)} required />
                        </Grid>

                        {/* Business Email */}
                        <Grid item xs={12}>
                            <TextField label="Business Email" type="email" fullWidth variant="outlined"
                                value={contact} onChange={e => setContact(e.target.value)} required />
                        </Grid>

                        {/* ✅ NEW Contact Number */}
                        <Grid item xs={12}>
                            <TextField
                                label="Contact No."
                                type="tel"
                                fullWidth
                                variant="outlined"
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                inputProps={{ pattern: "[0-9]{10}" }}
                                helperText="Enter 10 digit mobile number"
                                required
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                label="Business Description"
                                fullWidth
                                variant="outlined"
                                multiline
                                rows={4}
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />
                        </Grid>

                    </Grid>

                    <Button type="submit" fullWidth variant="contained" className={classes.submit}>
                        Submit Application
                    </Button>
                </form>
            </Paper>
        </Container>
    );
};

export default CompanyForm;
