import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home Page</h1>
      {/* Button to navigate programmatically */}
      <button onClick={() => navigate("/about")}>Go to About</button>
    </div>
  );
};

export default Home;
