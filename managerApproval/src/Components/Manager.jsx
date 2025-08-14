import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Manager = ({logoutHandler}) => {
  const settings = {
    dots: false,
    arrows: true,
    autoplay: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const retrievedProducts = localStorage.getItem("products");
    if (retrievedProducts) {
      setProducts(JSON.parse(retrievedProducts));
    }
  }, []);

  const handleApproval = (action, id, e) => {
    // logic for approve/reject
    console.log(`${action} product with id: ${id}`);
  };
  


  return (
    <div className="min-h-screen bg-gray-900 relative text-white">

      {/* Top Header */}
      <div className="w-full flex justify-between items-center px-6 py-4 absolute top-0 left-0">
        <h1 className="text-4xl font-bold text-center w-full">Welcome</h1>
        <button
          onClick={logoutHandler}
          className="absolute right-6 bg-red-500 px-4 py-2 rounded hover:scale-105 transition duration-200"
        >
          Logout
        </button>
      </div>

      {/* Centered Slider */}
      <div className="flex justify-center items-center h-screen">
        <Slider {...settings} className="w-[300px] sm:w-[400px]">
          {products.map((data) => (
            <div key={data.id} className="max-w-[380px] bg-blue-500 text-white text-lg p-6 rounded-md text-center">
              <p className="mb-2">ID: {data.id}</p>
              <p className="mb-2">Name: {data.name}</p>
              <p className="mb-4">Price: {data.price}</p>
              <div className="flex justify-between px-4">
                <button
                  className="bg-red-500 px-4 py-2 rounded hover:scale-105 ease-in-out duration-200"
                  onClick={(e) => handleApproval("reject", data.id, e)}
                >
                  Reject
                </button>
                <button
                  className="bg-green-500 px-4 py-2 rounded hover:scale-105 ease-in-out duration-200 active:text-blue-300"
                  onClick={(e) => handleApproval("approve", data.id, e)}
                >
                  Approve
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Manager;
