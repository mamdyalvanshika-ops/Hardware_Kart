import React, { useState, useEffect } from 'react';
import {
  Avatar,
  Button,
  Paper,
  Grid,
  Typography,
  Container,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Collapse
} from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import ArrowBack from '@material-ui/icons/NavigateBeforeTwoTone';
import AddCircleOutlineOutlinedIcon from '@material-ui/icons/AddCircleOutlineOutlined';
import CloudUploadIcon from '@material-ui/icons/CloudUpload';
import { useLocation, useHistory } from 'react-router-dom';
import FileBase from 'react-file-base64';
import { confirmAlert } from 'react-confirm-alert';
import jsQR from "jsqr";
import * as api from '../../api/index.js';
import useStyles from './styles';

const categories = ['Computer','Electronics','Electrical','Plumbing','Vehicle'];

const ProductForm = () => {
  const location = useLocation();
  const history = useHistory();
  const classes = useStyles();
  const editProduct = location.state?.product || null;

  /* STATES */
  const [sku, setSku] = useState('');
  const [url, setUrl] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [catagory, setCatagory] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  const [shopContact, setShopContact] = useState('');
  const [open, setOpen] = useState(false);

  /* PREFILL */
  useEffect(() => {
    if(editProduct){
      setSku(editProduct.sku || '');
      setUrl(editProduct.url || '');
      setQrCode(editProduct.qrCode || '');
      setCatagory(editProduct.catagory || '');
      setName(editProduct.name || '');
      setPrice(editProduct.price || '');
      setShopAddress(editProduct.shopAddress || '');
      setShopContact(editProduct.shopContact || '');
    }
  }, [editProduct]);

  /* QR CODE VALIDATION */
  const validateQRCode = (base64) => {
    const img = new Image();
    img.src = base64;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img,0,0,img.width,img.height);
      const imageData = ctx.getImageData(0,0,img.width,img.height);
      const code = jsQR(imageData.data,imageData.width,imageData.height);
      if(code){
        setQrCode(base64);
      } else {
        setQrCode('');
        alert("Invalid QR Code Image. Please upload a valid payment QR code.");
      }
    };
  };

  /* SUBMIT */
  const handleSubmit = (e) => {
    e.preventDefault();

    // REQUIRED FIELD CHECK
    if (!name || !sku || !catagory || !price || !shopAddress || !shopContact || !url || !qrCode) {
      alert("Please fill all fields and upload both images.");
      return;
    }

    confirmAlert({
      title: editProduct ? "Update Product ?" : "Publish Product ?",
      message: editProduct ? "Update existing product details." : "Product will be visible to buyers.",
      buttons: [
        {
          label: editProduct ? "Yes, Update" : "Yes, Publish",
          onClick: async () => {
            try {
              const profile = JSON.parse(localStorage.getItem('profile'));
              const companyid = profile?.result?.c_id;

              const productData = { url, qrCode, name, catagory, sku, price, companyid, shopAddress, shopContact };

              if(editProduct?._id){
                await api.updateProduct(editProduct._id, productData);
              } else {
                await api.createProduct(productData);
              }

              setOpen(true);
              setTimeout(() => history.push('/seller'), 1500);
            } catch(err){
              console.log(err);
            }
          }
        },
        { label: "Cancel" }
      ]
    });
  };

  const handleBack = () => history.push('/seller');

  return(
    <Container maxWidth="md" style={{paddingTop:25,paddingBottom:50}}>
      <Collapse in={open}>
        <Alert severity="success">
          {editProduct ? "Product Updated Successfully!" : "Product Added Successfully!"}
        </Alert>
      </Collapse>

      <Button startIcon={<ArrowBack/>} onClick={handleBack}>Back to Dashboard</Button>

      <Paper className={classes.paper} elevation={0}>
        <Avatar className={classes.avatar}>
          <AddCircleOutlineOutlinedIcon style={{fontSize:35}}/>
        </Avatar>

        <Typography variant="h4" className={classes.title}>
          {editProduct ? "Update Product" : "Add New Product"}
        </Typography>

        <form className={`${classes.form} ${classes.root}`} onSubmit={handleSubmit}>
          <Grid container spacing={3}>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Product Title"
                variant="outlined"
                fullWidth
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="SKU No."
                variant="outlined"
                fullWidth
                value={sku}
                onChange={e => setSku(e.target.value.replace(/\D/g,''))} // digits only
                inputProps={{ maxLength: 10 }}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl variant="outlined" fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select value={catagory} onChange={e => setCatagory(e.target.value)} label="Category">
                  {categories.map(cat => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Price (Rs.)"
                type="number"
                variant="outlined"
                fullWidth
                value={price}
                onChange={e => setPrice(e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Shop Address"
                variant="outlined"
                fullWidth
                value={shopAddress}
                onChange={e => setShopAddress(e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Shop Contact Number"
                variant="outlined"
                fullWidth
                value={shopContact}
                onChange={e => setShopContact(e.target.value.replace(/\D/g,'').slice(0,10))} // 10 digits max
                required
              />
            </Grid>

            {/* IMAGE + QR CODE SECTION */}
            <Grid item xs={12}>
              <Grid container spacing={4}>
                {/* PRODUCT IMAGE */}
                <Grid item xs={12} sm={6}>
                  <div className={classes.fileInput} style={{textAlign:"center"}}>
                    <CloudUploadIcon style={{fontSize:40,color:'#90a4ae'}}/>
                    <Typography variant="body2">Upload Product Image</Typography>
                    {url && <img src={url} alt="preview" style={{width:150,marginTop:12,borderRadius:6}} />}
                    <FileBase type="file" multiple={false} onDone={({base64}) => setUrl(base64)} />
                  </div>
                </Grid>

                {/* QR CODE */}
                <Grid item xs={12} sm={6}>
                  <div className={classes.fileInput} style={{textAlign:"center"}}>
                    <CloudUploadIcon style={{fontSize:40,color:'#90a4ae'}}/>
                    <Typography variant="body2">Upload Payment QR Code</Typography>
                    {qrCode && <img src={qrCode} alt="qr" style={{width:150,marginTop:12,borderRadius:6}} />}
                    <FileBase type="file" multiple={false} onDone={({base64}) => validateQRCode(base64)} />
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          <Button type="submit" fullWidth variant="contained" className={classes.submit} style={{marginTop:30}}>
            {editProduct ? "Update Product" : "Publish Product"}
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default ProductForm;