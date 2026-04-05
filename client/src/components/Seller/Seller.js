import React, { useState, useEffect } from 'react';
import { Link, useHistory } from "react-router-dom";
import * as api from '../../api/index.js';
import { Button, Grid, Typography, Container, Card, CardContent, CardMedia, CardActions, Chip, Paper } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import DeleteIcon from '@material-ui/icons/Delete';
import UpdateOutlinedIcon from '@material-ui/icons/UpdateOutlined';
import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import CompanyForm from '../CompanyForm/CompanyForm';
import AddCircleOutlineOutlinedIcon from '@material-ui/icons/AddCircleOutlineOutlined';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';
import DraftsOutlinedIcon from '@material-ui/icons/DraftsOutlined';
import { confirmAlert } from 'react-confirm-alert'; 
import 'react-confirm-alert/src/react-confirm-alert.css'; 

const useStyles = makeStyles((theme) => ({
    rootContainer: {
        paddingTop: theme.spacing(4),
        paddingBottom: theme.spacing(8),
    },
    // --- CONTROL PANEL (Top Section) ---
    controlPanel: {
        padding: theme.spacing(3),
        marginBottom: theme.spacing(4),
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
        borderLeft: '6px solid #051025', // Brand Accent
    },
    panelHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginBottom: theme.spacing(3),
    },
    pageTitle: {
        fontWeight: 800,
        color: '#051025',
        fontSize: '1.8rem',
    },
    actionContainer: {
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
    },
    
    // --- BUTTONS ---
    navBtn: {
        color: '#546e7a',
        textTransform: 'none',
        fontWeight: 600,
        '&:hover': {
            backgroundColor: 'transparent',
            color: '#051025',
        }
    },
    dashboardBtn: {
        borderRadius: '12px',
        textTransform: 'none',
        fontWeight: 700,
        padding: '10px 20px',
        boxShadow: 'none',
        transition: 'all 0.2s',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }
    },
    addBtn: {
        backgroundColor: '#051025',
        color: '#fff',
        '&:hover': { backgroundColor: '#2962ff' }
    },
    secondaryActionBtn: {
        backgroundColor: '#f4f6f8',
        color: '#051025',
        border: '1px solid #e0e0e0',
        '&:hover': { backgroundColor: '#e3f2fd', borderColor: '#2962ff' }
    },

    // --- PRODUCT CARD ---
    card: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px',
        border: '1px solid rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
        },
    },
    cardMedia: {
        paddingTop: '60%', 
        backgroundSize: 'contain',
        backgroundColor: '#f9fbfd',
        margin: '12px',
        borderRadius: '12px',
    },
    cardContent: {
        flexGrow: 1,
        padding: '0 20px 10px 20px',
    },
    skuBadge: {
        backgroundColor: '#e3f2fd',
        color: '#2962ff',
        fontWeight: 700,
        fontSize: '0.7rem',
        height: '24px',
        marginBottom: '8px',
        borderRadius: '6px',
    },
    productTitle: {
        fontWeight: 800,
        fontSize: '1.1rem',
        color: '#051025',
        marginBottom: '4px',
        lineHeight: 1.3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    categoryText: {
        color: '#78909c',
        fontSize: '0.85rem',
        fontWeight: 600,
        textTransform: 'uppercase',
    },
    cardActions: {
        padding: '12px 20px 20px 20px',
        justifyContent: 'space-between',
        gap: '10px',
    },
    actionCardBtn: {
        flex: 1,
        borderRadius: '10px',
        textTransform: 'none',
        fontWeight: 700,
        fontSize: '0.85rem',
        padding: '8px 0',
    },
    updateBtn: {
        backgroundColor: '#f4f6f8',
        color: '#2962ff',
        border: '1px solid transparent',
        '&:hover': {
            backgroundColor: '#e3f2fd',
            borderColor: '#2962ff',
        }
    },
    deleteBtn: {
        backgroundColor: '#ffebee',
        color: '#d32f2f',
        '&:hover': {
            backgroundColor: '#ffcdd2',
        }
    }
}));

const Seller = () => {
    const [isc, setIsc] = useState(false);
    const [list, setList] = useState([]);
    let history = useHistory();
    const classes = useStyles();

    useEffect(() => {
        var data = JSON.parse(localStorage.getItem('profile'));
        if (data) {
            setIsc(data.result.isCompany);
            api.getProduct()
                .then(data => {
                    setList(data.data)
                })
                .catch(err => console.log(err))
        }
    }, [])

    function updateClick(row, e) {
        e.preventDefault();
        e.stopPropagation();
        // Ideally this would navigate to an edit page like:
        history.push({ pathname: '/productform', state: { product: row, id: row._id } }); 
        // Note: You need to update ProductForm to handle incoming state for editing if not already done.
    }

    function deleteClick(row, e) {
        e.preventDefault();
        e.stopPropagation();
        confirmAlert({
            title: "Delete Product?",
            message: `Are you sure you want to remove "${row.name}" from your inventory?`,
            buttons: [
                {
                    label: 'Yes, Delete',
                    onClick: () => {
                        api.deleteProduct(row._id)
                            .then(data => {
                                api.getProduct()
                                    .then(data => setList(data.data))
                                    .catch(err => console.log(err));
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
    }

    function handleClick(e) {
        e.preventDefault();
        history.push('/');
    }

    function gotoCreate(e) {
        e.preventDefault();
        history.push('/productform');
    }

    function gotoOrders(e) {
        e.preventDefault();
        history.push('/orders');
    }

    function gotoInquiries(e) {
        e.preventDefault();
        history.push('/inquiries');
    }

    return (
        <div>
            { !isc ? (
                <CompanyForm />
            ) : (
                <Container maxWidth="lg" className={classes.rootContainer}>
                    
                    {/* DASHBOARD CONTROL PANEL */}
                    <Paper className={classes.controlPanel} elevation={0}>
                        <div className={classes.panelHeader}>
                            <div>
                                <Button 
                                    startIcon={<ArrowBack />} 
                                    onClick={handleClick}
                                    className={classes.navBtn}
                                >
                                    Back Home
                                </Button>
                                <Typography variant="h4" className={classes.pageTitle} style={{marginTop: '10px'}}>
                                    Seller Dashboard
                                </Typography>
                            </div>
                        </div>

                        <div className={classes.actionContainer}>
                            <Button 
                                variant="contained" 
                                className={`${classes.dashboardBtn} ${classes.addBtn}`}
                                startIcon={<AddCircleOutlineOutlinedIcon />} 
                                onClick={gotoCreate}
                            >
                                Add New Product
                            </Button>
                            <Button 
                                className={`${classes.dashboardBtn} ${classes.secondaryActionBtn}`} 
                                startIcon={<ShoppingCartOutlinedIcon />}
                                onClick={gotoOrders}
                            >
                                Manage Orders
                            </Button>
                            <Button 
                                className={`${classes.dashboardBtn} ${classes.secondaryActionBtn}`} 
                                startIcon={<DraftsOutlinedIcon />}
                                onClick={gotoInquiries}
                            >
                                Manage Inquiries
                            </Button>
                        </div>
                    </Paper>

                    {/* INVENTORY GRID */}
                    <Typography variant="h6" style={{marginBottom: '20px', color: '#546e7a', fontWeight: 600}}>
                        Your Inventory ({list.length} Items)
                    </Typography>

                    <Grid container spacing={3}>
                        {list.map((row, index) => (
                            <Grid item key={index} xs={12} sm={6} md={4}>
                                <Link to={{ pathname: `/view/${row._id}`, state: { id: row._id } }} style={{ textDecoration: 'none' }}>
                                    <Card className={classes.card}>
                                        <CardMedia 
                                            className={classes.cardMedia} 
                                            image={row.url || 'https://user-images.githubusercontent.com/194400/49531010-48dad180-f8b1-11e8-8d89-1e61320e1d82.png'} 
                                            title={row.name} 
                                        />
                                        <CardContent className={classes.cardContent}>
                                            <Chip label={`SKU: ${row.sku}`} className={classes.skuBadge} size="small" />
                                            <Typography className={classes.productTitle}>
                                                {row.name}
                                            </Typography>
                                            <Typography className={classes.categoryText}>
                                                {row.catagory}
                                            </Typography>
                                        </CardContent>
                                        
                                        <CardActions className={classes.cardActions}>
                                            <Button 
                                                className={`${classes.actionCardBtn} ${classes.updateBtn}`} 
                                                startIcon={<UpdateOutlinedIcon style={{fontSize: 18}}/>} 
                                                onClick={(e) => updateClick(row, e)}
                                            >
                                                Update
                                            </Button>
                                            <Button 
                                                className={`${classes.actionCardBtn} ${classes.deleteBtn}`} 
                                                startIcon={<DeleteIcon style={{fontSize: 18}}/>} 
                                                onClick={(e) => deleteClick(row, e)}
                                            >
                                                Delete
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Link>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            )}
        </div>
    );
};

export default Seller;