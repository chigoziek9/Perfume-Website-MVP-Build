import { useState, useEffect } from 'react';

export interface WishlistItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  tagline: string;
}

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  const addItem = (item: WishlistItem) => {
    setItems(prev => {
      if (prev.some(i => i.productId === item.productId)) {
        return prev;
      }
      const newItems = [...prev, item];
      localStorage.setItem('wishlist', JSON.stringify(newItems));
      return newItems;
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev => {
      const newItems = prev.filter(i => i.productId !== productId);
      localStorage.setItem('wishlist', JSON.stringify(newItems));
      return newItems;
    });
  };

  const isInWishlist = (productId: string) => {
    return items.some(i => i.productId === productId);
  };

  const toggleItem = (item: WishlistItem) => {
    if (isInWishlist(item.productId)) {
      removeItem(item.productId);
    } else {
      addItem(item);
    }
  };

  return { items, addItem, removeItem, isInWishlist, toggleItem };
}
