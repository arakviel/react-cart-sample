import React from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { CartProvider } from './components/CartProvider'
import './App.css'

function App() {
    return (
        <CartProvider>
            <div className="App">
                <h1>Shopping Cart</h1>
                <div className="container">
                    <ProductList />
                    <Cart />
                </div>
            </div>
        </CartProvider>
    )
}

export default App
