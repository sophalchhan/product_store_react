import React from "react";
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { useCart } from "../contexts/CartContext";

function CartPage() {
  const { cart,increment,decrement,removecart } = useCart();

  const subtotal=cart.reduce((total,item)=>total+ Number(item.price)*(item.quantity),0)


  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-2xl font-bold ml-16">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mt-6">
        <div className="lg:col-span-2 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="bg-white shadow-lg rounded-lg w-3xl flex">
              <img className="w-20 h-20 ml-10 mb-3" src={item.image} alt="" />
              <div className="ml-4">
                <h2 className="text-xl font-bold">{item.name}</h2>
                <p className="text-red-500 font-bold">$ {(Number(item.price) * item.quantity).toFixed(2)}</p>
                <div className="flex">
                  <button onClick={()=>decrement(item.id)} className="bg-red-600 p-1 text-white">
                    <FaMinus />
                  </button>
                  <p>{item.quantity}</p>
                  <button onClick={()=>increment(item.id)} className="bg-blue-600 p-1 text-white">
                    <FaPlus />
                  </button>
                </div>
              </div>
              <button onClick={()=>removecart(item.id)} className="text-red-500 ml-96 hover:text-red-800">
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white shadow-lg rounded-lg">
            <h2 className="text-center font-bold text-2xl">Order Summary</h2>
            <div className="flex justify-around mt-3">
              <span className="font-medium">Subtotal</span>
              <span className="text-blue-600 font-bold">$ {subtotal}</span>
            </div>
            <div className="flex justify-around mt-3">
              <span className="font-medium">Delivery</span>
              <span className="text-red-400 font-bold">$ 1.00</span>
            </div>
            <button className="bg-blue-500 p-1 w-28 text-white rounded-full ml-36 mt-3 mb-3 hover:bg-blue-600">
              Check Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
