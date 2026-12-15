import React, { useState } from "react";
import Navbar from "./component/Navbar"
import ProductList from "./component/ProductList"
import Cart from "./component/Cart";

const App = () => {
  return (
    <div>
      <Navbar />
      <ProductList />
      <Cart />
    </div>
  );
};

export default App;