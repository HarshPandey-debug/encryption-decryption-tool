import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to the Encryption and Decryption Tool</h1>
      <p>
        Securely encrypt and decrypt your text and images with advanced algorithms.
      </p>
      <Link to="/encrypt">
        <button>Go to Encryption Tool</button>
      </Link>
    </div>
  );
};

export default Home;
