import { useContext } from "react";
import { ProductContext } from "./ProductProvider";

export const HomePage = () => {
  const { products, addToCart } = useContext(ProductContext);

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Ürünler</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((ürün) => (
          <div
            key={ürün.id}
            className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col"
          >
            <div className="h-48 overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={ürün.image}
                alt={ürün.name}
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {ürün.name}
              </h2>
              <p className="text-gray-600 text-sm mb-4 flex-grow">
                {ürün.description}
              </p>
              <div className="text-lg font-bold text-indigo-600 mb-4">
                {ürün.price} TL
              </div>
              <button
                onClick={() => addToCart(ürün)}
                className="w-full mt-auto bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Sepete Ekle
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
