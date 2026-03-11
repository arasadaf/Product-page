import React from "react";

function Product(props){
    let {name,price,brand,description,image}=props.product;

    return(
        <div >
            <img src={image} alt="" />
            <p>{name}</p>
            <p>{price}</p>
            <p>{brand}</p>
            <p>{description}</p>
            
        </div>
    )
}

export default Product;