import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { addToCart } from '../actions/cartActions'

const Product = ({ product }) => {
    const { dispatch } = useContext(CartContext)

    const handleAddToCart = () => {
        dispatch(addToCart(product))
    }

    return (
        <li>
            {product.name} - ${product.price}
            <button onClick={handleAddToCart}>Add to Cart</button>
        </li>
    )
}

export default Product
