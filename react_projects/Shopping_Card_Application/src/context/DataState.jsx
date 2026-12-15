import React from "react";
import MyContext from "./MyContext";
import { useState } from "react";

const DataState = (props) => {

    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        // console.log(product);
        setCart([...cart, product]);
        // setCart(product);
    };

    const clearCart = () => {
        setCart([]);
    };
    // console.log(cart);


    return (

        <MyContext.Provider value={{addToCart, cart, clearCart}} >
            {props.children}
        </MyContext.Provider>

    );
}

export default DataState;