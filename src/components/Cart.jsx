import React, { useState } from 'react'

const Cart = ({ cart, onRemoveFromCart, onUpdateQuantity, onApplyPromoCode }) => {
    const [promoCode, setPromoCode] = useState('')

    const handleUpdateQuantity = (product, quantity) => {
        onUpdateQuantity(product, quantity)
    }

    const handleApplyPromoCode = () => {
        onApplyPromoCode(promoCode)
    }

    return (
        <div>
            <h2>Cart</h2>
            {cart.items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <ul>
                        {cart.items.map((item) => (
                            <li key={item.id}>
                                {item.name} - ${item.price} x{' '}
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => handleUpdateQuantity(item, parseInt(e.target.value, 10))}
                                />
                                <button onClick={() => onRemoveFromCart(item)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <div>
                        <input
                            type="text"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="Promo Code"
                        />
                        <button onClick={handleApplyPromoCode}>Apply</button>
                    </div>
                    {cart.discount > 0 && <p>Discount: {cart.discount}%</p>}
                    <h3>Total: ${cart.totalAmount.toFixed(2)}</h3>
                </>
            )}
        </div>
    )
}

export default Cart
