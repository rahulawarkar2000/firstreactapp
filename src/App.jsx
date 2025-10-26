import { useState } from "react";
import Navigation from "./assets/components/Navigation";
import Hero from "./assets/components/Hero";
const App = () => {
  const [count, setCount] = useState(0);

  return (
   <div>
    <Navigation />
    <Hero/>

   </div>
  );
};

export default App;
