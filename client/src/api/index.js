import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000'
});

/* ---------- TOKEN INTERCEPTOR ---------- */
API.interceptors.request.use((req) => {

    const profile = localStorage.getItem('profile');

    if (profile) {
        req.headers.Authorization =
            `Bearer ${JSON.parse(profile).token}`;
    }

    return req;
});

/* ---------- AUTH ---------- */
export const signIn = (formData) =>
    API.post('/user/signin', formData);

export const signUp = (formData) =>
    API.post('/user/signup', formData);

/* ---------- COMPANY ---------- */
export const addCompany = (companyData) =>
    API.post('/company/createcompany', companyData);

export const getCompanies = () =>
    API.get('/company/getallcompany');

export const getUnverifiedCompanies = () =>
    API.get('/company/getunverifiedcompany');

export const getAllCompanies = () =>
    API.get('/company/getallcompany');

export const getCompanyById = (id) =>
    API.get(`/company/getcompanybyid/${id}`);

export const verifyCompany = (companyData) =>
    API.post('/company/verifycompany', companyData);

/* ---------- PRODUCT ---------- */
export const getProduct = () =>
    API.get('/product/getproduct');

export const getProductById = (id) =>
    API.get(`/product/getproductbyid/${id}`);

export const getAllProduct = () =>
    API.get('/product/getallproduct');

export const createProduct = (productData) =>
    API.post('/product/createproduct', productData);

/* ⭐ FIXED UPDATE PRODUCT */
export const updateProduct = (id, updatedProduct) =>
    API.put(`/product/updateproduct/${id}`, updatedProduct);

export const deleteProduct = (id) =>
    API.delete(`/product/deleteproduct/${id}`);

/* ---------- INQUIRY ---------- */
export const getInquiry = () =>
    API.get('/inquiry/getinquiry');

export const addInquiry = (inquiryData) =>
    API.post('/inquiry/addinquiry', inquiryData);

/* ---------- ORDER ---------- */
export const getOrder = () =>
    API.get('/order/getorder');

export const acceptOrder = (id) =>
    API.get(`/order/acceptorder/${id}`);

export const dispatchOrder = (id) =>
    API.get(`/order/dispatchorder/${id}`);

export const declineOrder = (id) =>
    API.delete(`/order/declineorder/${id}`);

export const addOrder = (orderData) =>
    API.post('/order/addorder', orderData);

/* ---------- CONTACT ---------- */
export const addContact = (contactData) =>
    API.post('/contact', contactData);