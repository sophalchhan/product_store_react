import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("/public/data/Clothes.json")
      .then((res) => res.json())
      .then((data) => {
        const foundProduct = data.find(
          (item) => String(item.id) === String(id)
        );

        setProduct(foundProduct);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  // ⭐ Wait until product is loaded
  if (!product) {
    return (
      <div className="text-center mt-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 mt-10 p-6">
      <div className="m-auto max-w-4xl bg-white shadow-lg p-6">
        <div className="grid shadow-sm md:grid-cols-2 gap-8">

          {/* Image */}
          <div className="flex justify-center">
            <img
              className="w-80 h-80 object-contain"
              src={product.image}
              alt={product.title}
            />
          </div>

          {/* Product Detail */}
          <div>
            <h2 className="font-bold text-2xl">
              {product.title}
            </h2>

            <p className="text-gray-500 text-lg mt-4">
              {product.description}
            </p>

            {/* ⭐ Use API price */}
            <p className="text-blue-700 text-2xl font-bold mt-4">
              $ {product.price}
            </p>

            <div className="mt-4">
              <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>

            <Link
              to="/"
              className="inline-block mt-5 text-blue-600 hover:underline"
            >
              ← Back to Products
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetail;