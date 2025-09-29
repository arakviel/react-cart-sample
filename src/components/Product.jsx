import React from 'react'

const Product = ({ product, onAddToCart }) => {
    const handleAddToCart = () => {
        onAddToCart(product)
    }

    return (
        <li>
            {product.name} - ${product.price}
            <button onClick={handleAddToCart}>Add to Cart</button>
        </li>
    )
}

export default Product
