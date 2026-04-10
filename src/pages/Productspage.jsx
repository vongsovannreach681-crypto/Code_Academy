import Header from "../components/HeaderAndFooter/Header";
import { useState, useEffect } from "react";
import { useParams,Link } from "react-router-dom";
const Productspage = () => {
  const [product, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Fetch products data
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.escuelajs.co/api/v1/products/${id}`,
        );
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [id]);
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
  return (
    <>
      <Header />
      <button className="bg-blue-700 text-white p-2 rounded-lg mt-4 ml-10 hover:bg-blue-900 ">
        <Link to="/course">Back to course</Link>
      </button>
      {/* hero section */}
      <div className="container bg-blue-700 h-auto w-[100%] p-10 rounded-lg m-auto flex justify-content-between pl-20 text-left gap-10 mt-10">
        <div>
          {/* for image */}
          {product.images && product.images.length > 0 && (
            <img
              className="w-[300px] h-auto"
              src={product.images[0]}
              alt={product.title}
            />
          )}
        </div>
        <div>
          <h1 className="text-3xl text-white font-bold">{product.title}</h1>
          <h1 className="text-lg text-gray-300 mt-2">{product.description}</h1>
          {product.price && (
            <h1 className="text-white text-xl font-medium mt-4">
              Price : ${product.price.toFixed(2)}
            </h1>
          )}
          <button className="border border-3 border-white p-2 text-white rounded-lg mt-2 hover:bg-blue-900">
            Start learning
          </button>
        </div>
      </div>
    </>
  );
};

export default Productspage;
