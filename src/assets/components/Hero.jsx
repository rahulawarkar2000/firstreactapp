import React from "react";  
import "../../App.css";


const Hero = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <div className="contenct-first">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        <div className="hero-btn">
          <button>Shop Now</button>
          <button>Category</button>
        </div>

        <div className="shopping">
          <p>Also Available on</p>
        </div>

        <div className="brand-icons">
          <img
            src="/d49fa3523c84bef766b4b2bde8296d23-removebg-preview.png"
            alt="amazon-logo"
          />
          <img
            src="/flipkart-logo-hd-transparent-background-701751694706841of8tlyo4n0-removebg-preview.png"
            alt="flipkart-logo"
          />
        </div>
      </div>
    </div>

      <div className="hero-image">
        <img src="adidus-removebg-preview.png" alt="Nike-shoe" />
      </div>
    </main>
  );
};

export default Hero;
