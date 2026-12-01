import Signin from "./Signin.tsx";
import Signup from "./Signup.tsx";
import "./App.css";
import { Routes, Route } from "react-router";
import HomePage from "./HomePage.tsx";
import MenPage from "./MenPage.tsx";
import WomenPage from "./WomenPage.tsx";
import ShoppingCart from "./ShoppingCart.tsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/men" element={<MenPage />} />
      <Route path="/women" element={<WomenPage />} />
      <Route path="/cart" element={<ShoppingCart />} />
    </Routes>
  );
}

export default App;
