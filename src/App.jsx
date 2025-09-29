import React, { useState } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import './App.css'

function App() {
    const [cartItems, setCartItems] = useState([])
    const [discount, setDiscount] = useState(0)

    const handleAddToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === product.id)
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
                )
            }
            return [...prevItems, { ...product, quantity: 1 }]
        })
    }

    const handleRemoveFromCart = (product) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== product.id))
    }

    const handleUpdateQuantity = (product, quantity) => {
        if (quantity <= 0) {
            handleRemoveFromCart(product)
        } else {
            setCartItems((prevItems) =>
                prevItems.map((item) => (item.id === product.id ? { ...item, quantity: quantity } : item)),
            )
        }
    }

    const handleApplyPromoCode = (promoCode) => {
        // Dummy promo code logic
        const newDiscount = promoCode === 'PROMO10' ? 10 : 0
        setDiscount(newDiscount)
    }

    const total = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    const totalAmount = total - (total * discount) / 100

    const cart = {
        items: cartItems,
        totalAmount,
        discount,
    }

    return (
        <div className="App">
            <h1>Shopping Cart</h1>
            <div className="container">
                <ProductList onAddToCart={handleAddToCart} />
                <Cart
                    cart={cart}
                    onRemoveFromCart={handleRemoveFromCart}
                    onUpdateQuantity={handleUpdateQuantity}
                    onApplyPromoCode={handleApplyPromoCode}
                />
            </div>
        </div>
    )
}

export default App
