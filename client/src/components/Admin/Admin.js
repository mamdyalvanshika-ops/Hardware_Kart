import React, { useState, useEffect } from 'react';
import * as api from '../../api/index.js';
import { Button, Grid, Typography, Container, Paper, Chip } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import VerifiedUserOutlinedIcon from '@material-ui/icons/VerifiedUserOutlined';
import BusinessIcon from '@material-ui/icons/Business';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';

const useStyles = makeStyles((theme) => ({
    rootContainer: {
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(8),
    },
    pageHeader: {
        marginBottom: theme.spacing(4),
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: theme.spacing(2),
    },
    pageTitle: {
        fontWeight: 800,
        color: '#051025',
        fontSize: '2rem',
    },
    pageSubtitle: {
        color: '#546e7a',
        marginTop: '5px',
    },
    
    // Admin Cards
    adminCard: {
        marginBottom: theme.spacing(3),
        borderRadius: '16px',
        border: '1px solid #f0f0f0',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        transition: 'transform 0.2s',
        backgroundColor: '#ffffff',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
        }
    },
    cardHeader: {
        backgroundColor: '#f8f9fa',
        padding: theme.spacing(2, 3),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #e0e0e0',
    },
    companyName: {
        fontWeight: 700,
        color: '#051025',
        fontSize: '1.1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    statusChip: {
        fontWeight: 700,
        fontSize: '0.75rem',
        height: '24px',
    },
    verifiedChip: {
        backgroundColor: '#e8f5e9',
        color: '#2e7d32',
    },
    pendingChip: {
        backgroundColor: '#fff3e0',
        color: '#ef6c00',
    },

    cardContent: {
        padding: theme.spacing(3),
    },
    detailLabel: {
        color: '#90a4ae',
        fontSize: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '4px',
        display: 'block',
    },
    detailValue: {
        color: '#37474f',
        fontSize: '0.95rem',
        fontWeight: 500,
        marginBottom: theme.spacing(2),
    },
    descriptionBox: {
        backgroundColor: '#f9fbfd',
        padding: theme.spacing(2),
        borderRadius: '8px',
        border: '1px dashed #cfd8dc',
        marginTop: theme.spacing(1),
    },
    
    cardActions: {
        padding: theme.spacing(2, 3),
        borderTop: '1px solid #f0f0f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateText: {
        color: '#90a4ae',
        fontSize: '0.8rem',
        fontStyle: 'italic',
    },
    actionBtn: {
        borderRadius: '20px',
        textTransform: 'none',
        fontWeight: 700,
        boxShadow: 'none',
    },
    approveBtn: {
        backgroundColor: '#051025',
        color: '#fff',
        '&:hover': {
            backgroundColor: '#2962ff',
        }
    },
    approvedBtn: {
        color: '#2e7d32',
        borderColor: '#2e7d32',
        '&.Mui-disabled': {
            color: '#2e7d32',
            borderColor: '#2e7d32',
        }
    }
}));

const Admin = () => {
    const [user, setUser] = useState([]);
    const classes = useStyles();

    useEffect(() => {
        api.getAllCompanies()
            .then(data => {
                setUser(data.data);
            })
            .catch(err => console.log(err))
    }, [])

    function approveClick(row, e) {
        e.preventDefault();
        api.verifyCompany(row)
            .then(data => {
                api.getAllCompanies()
                    .then(data => {
                        setUser(data.data);
                    })
                    .catch(err => console.log(err))
            })
            .catch(err => console.log(err))
    }

    return (
        <Container maxWidth="lg" className={classes.rootContainer}>
            {/* Header */}
            <div className={classes.pageHeader}>
                <Typography variant="h4" className={classes.pageTitle}>
                    Seller Applications
                </Typography>
                <Typography variant="body1" className={classes.pageSubtitle}>
                    Review and verify company registration requests.
                </Typography>
            </div>

            {/* List */}
            {user.map((row, index) => (
                <Paper key={index} className={classes.adminCard} elevation={0}>
                    {/* Header: Name + Status */}
                    <div className={classes.cardHeader}>
                        <Typography className={classes.companyName}>
                            <BusinessIcon color="primary" />
                            {row.name}
                        </Typography>
                        {row.isVerified ? (
                            <Chip 
                                label="Verified Partner" 
                                className={`${classes.statusChip} ${classes.verifiedChip}`} 
                                icon={<CheckCircleIcon style={{fontSize: 16, color: '#2e7d32'}}/>}
                            />
                        ) : (
                            <Chip 
                                label="Pending Approval" 
                                className={`${classes.statusChip} ${classes.pendingChip}`} 
                            />
                        )}
                    </div>

                    {/* Content: Details Grid */}
                    <div className={classes.cardContent}>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6} md={3}>
                                <span className={classes.detailLabel}>GST Number</span>
                                <Typography className={classes.detailValue}>{row.gst}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <span className={classes.detailLabel}>Contact Email</span>
                                <Typography className={classes.detailValue}>{row.contact}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <span className={classes.detailLabel}>City</span>
                                <Typography className={classes.detailValue}>{row.city}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <span className={classes.detailLabel}>State</span>
                                <Typography className={classes.detailValue}>{row.state}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <span className={classes.detailLabel}>Full Address</span>
                                <Typography className={classes.detailValue}>{row.address}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <span className={classes.detailLabel}>Business Description</span>
                                <div className={classes.descriptionBox}>
                                    <Typography variant="body2" style={{color: '#546e7a'}}>
                                        {row.description}
                                    </Typography>
                                </div>
                            </Grid>
                        </Grid>
                    </div>

                    {/* Footer: Actions */}
                    <div className={classes.cardActions}>
                        <Typography className={classes.dateText}>
                            Applied on: {new Date(row.date).toLocaleString()}
                        </Typography>
                        
                        {row.isVerified ? (
                            <Button 
                                variant="outlined" 
                                disabled 
                                className={`${classes.actionBtn} ${classes.approvedBtn}`}
                                startIcon={<VerifiedUserOutlinedIcon />}
                            >
                                Approved
                            </Button>
                        ) : (
                            <Button 
                                variant="contained" 
                                className={`${classes.actionBtn} ${classes.approveBtn}`}
                                startIcon={<VerifiedUserOutlinedIcon />} 
                                onClick={(e) => approveClick(row, e)}
                            >
                                Approve Application
                            </Button>
                        )}
                    </div>
                </Paper>
            ))}
            
            {user.length === 0 && (
                <Typography align="center" style={{color: '#90a4ae', marginTop: 40}}>
                    No pending applications found.
                </Typography>
            )}
        </Container>
    );
};

export default Admin;