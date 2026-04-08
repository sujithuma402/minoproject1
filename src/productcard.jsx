import React from "react";

function ProductCard({title,price,inStock}){
    return(
        <div>
            <h2>{title}</h2>
            <p>Price:${price}</p>
            <p>{inStock?"in Stock":"Out of Stock"}</p>
        </div>
    );
}

export default ProductCard;