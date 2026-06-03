import React, { createContext, useContext, useState } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  qty: number;
}

interface Transaction {
  id: string;
  items: CartItem[];
  total: number;
  date: number;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  history: Transaction[];
  darkMode: boolean;

  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;

  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;

  checkout: () => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType>({
  cart: [],
  wishlist: [],
  history: [],
  darkMode: false,

  addToCart: () => {},
  removeFromCart: () => {},
  updateQty: () => {},

  toggleWishlist: () => {},
  removeFromWishlist: () => {},

  checkout: () => {},
  toggleTheme: () => {},
});

export const useApp = () => useContext(AppContext);

const generateID = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";

  let result = "";
  for (let i = 0; i < 3; i++) {
    result += letters[Math.floor(Math.random() * letters.length)];
  }
  for (let i = 0; i < 3; i++) {
    result += numbers[Math.floor(Math.random() * numbers.length)];
  }
  return result;
};

export const AppProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [history, setHistory] = useState<Transaction[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }

    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exist = prev.find((p) => p.id === product.id);

      if (exist) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };

  const checkout = () => {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const newTransaction: Transaction = {
      id: generateID(),
      items: cart,
      total,
      date: Date.now(),
    };

    setHistory((prev) => [newTransaction, ...prev]);
    setCart([]);
  };

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        history,
        darkMode,
        addToCart,
        removeFromCart,
        updateQty,
        toggleWishlist,
        removeFromWishlist,
        checkout,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
