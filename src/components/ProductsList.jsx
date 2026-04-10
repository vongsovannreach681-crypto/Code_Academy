import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [VaraibleCount, setVariableCount] = useState(12);
  useEffect(() => {
    setLoading(true);
    axios
      .get("https://api.escuelajs.co/api/v1/products?limit=20&offset=20")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);
  if (loading) {
    return (
      <div>
        <img
          className="w-[500px] h-auto m-auto "
          src="https://media2.giphy.com/media/v1.Y2lkPTZjMDliOTUyeHMyZnVwdmRyazljb3pkZDVjZnNvNDdvdGkzYjZscjNjb242NDQ3NyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/L05HgB2h6qICDs5Sms/200.gif"
          alt=""
        />
      </div>
    );
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  // for set products see more
  const varaibleCountHandler = products.slice(0, VaraibleCount);
  const seeMoreHandler = () => {
    setVariableCount(VaraibleCount + 5);
  };
  if (varaibleCountHandler.length === 0) {
    return <div>
      <img className="m-auto w-[1000px]"
      src="https://loading.io/assets/mod/spinner/bluecat/lg.gif" alt="" />
    </div>;
  }
  return (
    <>
    {/* header import */}
    
      {/* card display */}
      <div className="flex flex-col items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 p-4">
          {/* card */}
          {varaibleCountHandler.map((product) => (
            
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md p-4 w-[400px]"
            >
              <Link to={`/productDetails/${product.id}`}>
                <img
                  className="rounded-xl w-[400px] h-[300px] object-cover m-auto"
                  src={product.images[0]}
                  alt={product.title}
                />
              <h2 className=" text-lg font-semibold mt-2 line-clamp-1">
                {product.title}
              </h2>
              <p className="text-gray-600 mt-1 line-clamp-2">
                {product.description}
              </p>
              <p className="text-blue-800 font-bold mt-2 text-[20px]">
                ${product.price.toFixed(2)}
              </p>
              <button className="bg-blue-800 mt-4 p-2 text-white font-medium rounded-sm">
                <span className="p-2">Add to Cart </span>
                <i className="fa-solid fa-cart-plus"></i>
              </button>
              </Link>
            </div>
          ))}
        </div>
        {/* see more button */}

        <button
          onClick={seeMoreHandler}
          className="bg-blue-800 mt-4 p-3 text-white font-medium rounded-sm"
        >
          See more
        </button>
      </div>
    </>
  );
};

export default ProductsList;
