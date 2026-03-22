import { useState } from 'react'
import {Link, Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Auth from './components/Auth'  
import CheckOut from './components/CheckOut'
import Nav from './Navbar/Nav'
import AuthProvider from './context/AuthContext'
import CartProvider from './context/CartContext'
import ProductDetails from './components/ProductDetails'


function App() {
 return(
  <AuthProvider>
    <CartProvider>
      <div className="app">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Auth" element={<Auth />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
      </div>
    </CartProvider>
  </AuthProvider>
 )
}

export default App
