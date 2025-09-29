import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import { removeFromCart, updateQuantity, applyPromoCode } from '../actions/cartActions'

const Cart = () => {
    const { cart, dispatch } = useContext(CartContext)
    const [promoCode, setPromoCode] = useState('')

    const handleRemoveFromCart = (product) => {
        dispatch(removeFromCart(product))
    }

    const handleUpdateQuantity = (product, quantity) => {
        if (quantity <= 0) {
            handleRemoveFromCart(product)
        } else {
            dispatch(updateQuantity(product, quantity))
        }
    }

    const handleApplyPromoCode = () => {
        dispatch(applyPromoCode(promoCode))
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
                                <button onClick={() => handleRemoveFromCart(item)}>Remove</button>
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
