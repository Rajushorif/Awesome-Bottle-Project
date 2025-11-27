import React from 'react';
import './Bottle.css';

const Bottle = ({ bottle, handleAddedToCart }) => {
    const { img, name, price, stock } = bottle;
    const placeholder = 'https://via.placeholder.com/250x150?text=No+Image';

    return (
        <div className="card bottle">
            <img
                src={img || placeholder}
                alt={name || 'bottle image'}
                onError={(e) => {
                    console.warn('Image failed to load for', name, img);
                    e.currentTarget.src = placeholder;
                }}
            />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>Available:{stock}</p>
            <button onClick={handleAddedToCart}>Buy now</button>
        </div>
    );
};

export default Bottle;