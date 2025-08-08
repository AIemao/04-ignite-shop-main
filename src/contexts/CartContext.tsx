import { createContext, ReactNode, useContext, useState } from "react";

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: string;
  priceInCents: number;
  defaultPriceId: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  cartQuantity: number;
  cartTotal: string;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkIfItemAlreadyExistsInCart: (productId: string) => boolean;
}

const CartContext = createContext({} as CartContextType);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

  const cartQuantity = items.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(
    items.reduce(
      (total, item) => total + item.priceInCents * item.quantity,
      0
    ) / 100
  );

  function addToCart(product: Product) {
    setItems((state) => {
      const existingItem = state.find((item) => item.id === product.id);

      if (existingItem) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...state, { ...product, quantity: 1 }];
      }
    });
  }

  function removeFromCart(productId: string) {
    setItems((state) => state.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems((state) =>
      state.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  function checkIfItemAlreadyExistsInCart(productId: string) {
    return items.some((item) => item.id === productId);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        cartQuantity,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkIfItemAlreadyExistsInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
