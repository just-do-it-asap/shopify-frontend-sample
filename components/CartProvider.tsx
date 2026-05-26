"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import type { CartItem, Product, ProductVariant } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopify-frontend-sample-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return;
    }

    try {
      const parsedItems = JSON.parse(storedValue) as CartItem[];
      setItems(parsedItems);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price.amount) * item.quantity,
      0
    );

    return {
      items,
      isOpen,
      itemCount,
      subtotal,
      addItem: (product, variant, quantity = 1) => {
        setItems((currentItems) => {
          const existingItem = currentItems.find((item) => item.id === variant.id);

          if (existingItem) {
            return currentItems.map((item) =>
              item.id === variant.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          }

          return [
            ...currentItems,
            {
              id: variant.id,
              productHandle: product.handle,
              productTitle: product.title,
              variantTitle: variant.title,
              image: product.featuredImage,
              price: variant.price,
              quantity
            }
          ];
        });

        setIsOpen(true);
      },
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          setItems((currentItems) => currentItems.filter((item) => item.id !== itemId));
          return;
        }

        setItems((currentItems) =>
          currentItems.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          )
        );
      },
      removeItem: (itemId) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== itemId));
      },
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((currentValue) => !currentValue)
    };
  }, [isOpen, items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
