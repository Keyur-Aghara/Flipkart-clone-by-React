import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Main from './components/Main';
import Flight_booking from './components/Flight_booking';
import Flipkart_plus from './components/Flipkart_plus';
import Login_page from './components/Login_page';
import Minutes from './components/Minutes';
import Mobiles from './components/Mobiles';
import Product_detail from './components/Product_detail';
import Tv_and_appliances from './components/Tv_and_appliances';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout';
import Notification from './components/notification';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<Main/>}/>
        <Route path='/Flight_booking' element={<Flight_booking/>}/>
        <Route path='/Flpkart_plus' element={<Flipkart_plus/>}/>
        <Route path='/Login_page' element={<Login_page/>}/>
        <Route path='/Minutes' element={<Minutes/>}/>
        <Route path='/Mobiles' element={<Mobiles/>}/>
        <Route path='/product/:id' element={<Product_detail/>}/>
        <Route path='/Tv_and_appliances' element={<Tv_and_appliances/>}/>
        <Route path='/Main' element={<Main/>}/>
        <Route path='/Notification' element={<Notification/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
);