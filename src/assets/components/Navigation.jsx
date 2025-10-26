import React from 'react';
import "../../App.css";


const Navigation = () => {
  return (
   <div>
      <nav>
        <div className="logo">
          {/* ✅ Correct image path */}
          <img src="/nike_image-removebg-preview.png" alt="logo" />
        </div>

        <ul>
          <li><a href="#">Menu</a></li>
          <li><a href="#">Location</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <button>Login</button>
      </nav>
    </div>
  )
}

export default Navigation