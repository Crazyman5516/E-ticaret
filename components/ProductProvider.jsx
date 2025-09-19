import axios from "axios";
import { useState, useEffect, createContext, useContext } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [success, setSuccess] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      // Localstorage da veri varsa getir
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Sepet verisi okunurken hata oluştu:", error);
      return [];
    }
  });

  // Sepeti localstorage a kaydet
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Get ile api den ürünleri çek
  const getProducts = async () => {
    try {
      const response = await axios.get(
        import.meta.env.VITE_API_URL + "/products"
      );
      setProducts(response.data);
    } catch (err) {
      console.error("Ürünler yüklenirken bir hata oluştu", err);
    }
  };

  // Sepete ürün ekle
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
    }
  };

  // Sepeti düzenle
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Sepeti post et
  const postApi = async (cartData, subTotal, total) => {
    try {
      const post = await axios.post(import.meta.env.VITE_API_URL + "/cart", {
        items: cartData,
        subTotal: subTotal,
        total: total,
      });
      // Sepet başarıyla gönderildi
      setSuccess(true);

      // Sepet boşaltıldı
      setCart([]);

      // 3 saniye sonra setsuccess i tekrar false yap
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Sepet gönderilirken hata oluştu", error);
    }
  };

  //Sayfa render edildiğinde getProducts fonskiyonunu çağır
  useEffect(() => {
    getProducts();
  }, []);

  // Sepet Fiyat
  let totalPrice = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  // İndirim kontrolü
  const hasItem1 = cart.some((item) => item.id === 1);
  const hasItem2 = cart.some((item) => item.id === 2);
  let realPrice = totalPrice;
  let discount = 0;

  if (hasItem1 && hasItem2) {
    discount = 700;
    realPrice = totalPrice - discount;
  }

  // Paylaşılan methodlar
  const sharedValues = {
    products,
    getProducts,
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    postApi,
    totalPrice,
    realPrice,
    discount,
    success,
  };

  return (
    <ProductContext.Provider value={sharedValues}>
      {children}
    </ProductContext.Provider>
  );
};
