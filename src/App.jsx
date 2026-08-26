import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import ProductPage from './Pages/ProductPage'
import AboutPage from './Pages/AboutPage'
import ContactPage from './Pages/ContactPage'
import ProductDetail from './Pages/productDetail'
import CartPage from './Pages/CartPage'

function App() {
  return (
    <div>
      <Navbar></Navbar>

      <Routes>
        <Route  path='/' element={<HomePage/>}/>
        <Route  path='/products' element={<ProductPage/>}/>
        {/* dynamix Router */}
        <Route path='/products/:id' element={<ProductDetail/>}/>
        <Route  path='/about' element={<AboutPage/>}/>
        <Route  path='/contact' element={<ContactPage/>}/>
        <Route path='/cart' element={<CartPage/>}/>
      </Routes>
    </div>
  )
}

export default App
