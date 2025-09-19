import { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Cart } from "../components/Cart";
import { HomePage } from "../components/ProductShow";
import { ProductProvider } from "../components/ProductProvider";

function App() {
  return (
    <div>
      <ProductProvider>
        <Router>
          <nav className="bg-white shadow-md p-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="text-gray-800 font-semibold hover:text-indigo-600 transition-colors"
              >
                Ana Sayfa
              </Link>
              <Link
                to="/cart"
                className="text-gray-800 font-semibold hover:text-indigo-600 transition-colors"
              >
                Sepet
              </Link>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Router>
      </ProductProvider>
    </div>
  );
}

export default App;
