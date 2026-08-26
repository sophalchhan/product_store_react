import React, { useEffect, useState } from "react";
import Slide from "../components/Slide";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

function HomePage() {
  const [Products, setProduct] = useState([]);

  const {addToCart}=useCart();

  useEffect(() => {
    fetch("/public/data/Clothes.json")
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, []);

  return (
    <div className="ml-20 mr-20 mt-5">
      <Slide></Slide>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {Products.map((pro) => (
          <div className="max-w-xs border" key={pro.id}>
            <img src={pro.image} alt="" className="w-full h-96"/>

            <h4 className="font-bold text-xl ml-4 line-clamp-1">{pro.name}</h4>
            <p className="font-bold text-blue-500 ml-4">$ {pro.price}</p>
            <Link to={`/products/${pro.id}`} className="bg-green-400 text-white p-2 w-80 font-bold rounded-full ml-4 hover:bg-green-600">
              View
            </Link>
            <button onClick={()=>addToCart(pro)} className="bg-blue-400 text-white p-2 w-32 font-bold rounded-full ml-4 hover:bg-blue-600">
              Add To cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
