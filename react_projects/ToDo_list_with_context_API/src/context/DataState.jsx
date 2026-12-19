import React, { useState } from "react";
import MyContext from "./MyContext";

const DataState = (props) => {

    const [list, setList] = useState([]);
    const addToList = (product) => {
        setList([...list, {...product, id: Date.now() } ])
    }

    const deleteList = (id) =>{
        setList(list.filter((item) => item.id !== id));
    }

    const clearList = () => {
        setList([])
    }

    return (
        <MyContext.Provider value={{list, addToList, clearList, deleteList}}>
            {props.children}
        </MyContext.Provider>
    )

}

export default DataState;