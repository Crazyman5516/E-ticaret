// Cart.jsx - DÜZELTİLMİŞ VE DOĞRU YAPI

import { ProductContext } from "./ProductProvider";
import { useContext } from "react";

export const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    postApi,
    totalPrice,
    realPrice,
    discount,
    success,
  } = useContext(ProductContext);

  // Sipariş başarılı olduysa başarı mesajını göster.
  if (success) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md mx-auto w-full bg-white p-8 rounded-xl shadow-lg text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800">
            Siparişiniz Alındı!
          </h1>
          <p className="text-gray-600 mt-2">
            Siparişiniz başarıyla oluşturuldu. Bizi tercih ettiğiniz için
            teşekkür ederiz.
          </p>
        </div>
      </div>
    );
  }

  // Success false ise sepetin boş olup olmadığını kontrol et
  if (cart.length === 0) {
    return (
      <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Sepetim</h1>
          <div className="flex flex-col items-center justify-center h-64 bg-white rounded-lg shadow-md text-gray-600">
            <svg
              className="w-16 h-16 mb-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6H19m-12 0a1 1 0 001 1h8a1 1 0 001-1M7 13V6h10v7"
              />
            </svg>
            <p className="text-lg font-semibold">Sepetiniz Boş</p>
            <p className="text-gray-500 mt-2">
              Ürün eklemek için ana sayfaya göz atabilirsiniz.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Dolu sepete göster
  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Sepetim</h1>

        {/* Sepetteki Ürünler */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="divide-y divide-gray-200">
            {cart.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-md object-cover flex-shrink-0"
                />
                <div className="flex-grow text-center sm:text-left">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h2>
                  <p className="text-gray-500 mt-1">
                    {item.price.toFixed(2)} TL
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                    <button
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-center sm:items-end gap-2">
                  <p className="text-lg font-bold text-gray-800">
                    {(item.price * item.quantity).toFixed(2)} TL
                  </p>
                  <button
                    className="text-sm text-gray-500 hover:text-red-600 font-semibold transition-colors"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Kaldır
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sipariş Özeti */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Sipariş Özeti
          </h2>
          <div className="space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Ara Toplam: </span>
              <span>{totalPrice} TL</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>İndirim: </span>
              <span>{discount > 0 ? `${discount} ` : 0} TL</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Kargo:</span>
              <span>{totalPrice > 0 ? "50 TL" : "0 TL"}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between font-bold text-lg text-gray-800">
              <span>Toplam Tutar</span>
              <span>{totalPrice > 0 ? `${realPrice + 50} ` : "0 "} TL</span>
            </div>
          </div>
          <button
            className="w-full mt-6 bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-colors"
            onClick={() => postApi(cart, totalPrice, realPrice)}
          >
            Ödemeyi Tamamla
          </button>
        </div>
      </div>
    </div>
  );
};
