export interface CartItem {
  productId: string;
  size: '30ml' | '50ml' | '100ml';
  quantity: number;
}

export interface WishlistItem {
  productId: string;
}

export interface UserPoints {
  total: number;
  history: PointHistory[];
}

export interface PointHistory {
  id: string;
  date: string;
  action: string;
  points: number;
}

// Cart functions
export const getCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  const cart = localStorage.getItem('perfume-cart');
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem('perfume-cart', JSON.stringify(cart));
};

export const addToCart = (productId: string, size: '30ml' | '50ml' | '100ml', quantity: number = 1): void => {
  const cart = getCart();
  const existingIndex = cart.findIndex(item => item.productId === productId && item.size === size);
  
  if (existingIndex >= 0) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({ productId, size, quantity });
  }
  
  saveCart(cart);
  window.dispatchEvent(new Event('cart-updated'));
};

export const removeFromCart = (productId: string, size: '30ml' | '50ml' | '100ml'): void => {
  const cart = getCart().filter(item => !(item.productId === productId && item.size === size));
  saveCart(cart);
  window.dispatchEvent(new Event('cart-updated'));
};

export const updateCartQuantity = (productId: string, size: '30ml' | '50ml' | '100ml', quantity: number): void => {
  const cart = getCart();
  const item = cart.find(item => item.productId === productId && item.size === size);
  if (item) {
    item.quantity = quantity;
    saveCart(cart);
    window.dispatchEvent(new Event('cart-updated'));
  }
};

export const clearCart = (): void => {
  saveCart([]);
  window.dispatchEvent(new Event('cart-updated'));
};

// Wishlist functions
export const getWishlist = (): WishlistItem[] => {
  if (typeof window === 'undefined') return [];
  const wishlist = localStorage.getItem('perfume-wishlist');
  return wishlist ? JSON.parse(wishlist) : [];
};

export const saveWishlist = (wishlist: WishlistItem[]): void => {
  localStorage.setItem('perfume-wishlist', JSON.stringify(wishlist));
};

export const addToWishlist = (productId: string): void => {
  const wishlist = getWishlist();
  if (!wishlist.find(item => item.productId === productId)) {
    wishlist.push({ productId });
    saveWishlist(wishlist);
    window.dispatchEvent(new Event('wishlist-updated'));
  }
};

export const removeFromWishlist = (productId: string): void => {
  const wishlist = getWishlist().filter(item => item.productId !== productId);
  saveWishlist(wishlist);
  window.dispatchEvent(new Event('wishlist-updated'));
};

export const isInWishlist = (productId: string): boolean => {
  return getWishlist().some(item => item.productId === productId);
};

// Points/Loyalty functions
export const getUserPoints = (): UserPoints => {
  if (typeof window === 'undefined') return { total: 0, history: [] };
  const points = localStorage.getItem('perfume-points');
  return points ? JSON.parse(points) : { total: 0, history: [] };
};

export const addPoints = (action: string, points: number): void => {
  const userPoints = getUserPoints();
  userPoints.total += points;
  userPoints.history.unshift({
    id: Date.now().toString(),
    date: new Date().toISOString(),
    action,
    points
  });
  localStorage.setItem('perfume-points', JSON.stringify(userPoints));
  window.dispatchEvent(new Event('points-updated'));
};

// Email notifications
export const addEmailNotification = (productId: string, email: string): void => {
  const notifications = JSON.parse(localStorage.getItem('perfume-notifications') || '[]');
  notifications.push({ productId, email, date: new Date().toISOString() });
  localStorage.setItem('perfume-notifications', JSON.stringify(notifications));
};

// Recently viewed
export const addRecentlyViewed = (productId: string): void => {
  let recent = JSON.parse(localStorage.getItem('perfume-recent') || '[]');
  recent = recent.filter((id: string) => id !== productId);
  recent.unshift(productId);
  recent = recent.slice(0, 4);
  localStorage.setItem('perfume-recent', JSON.stringify(recent));
};

export const getRecentlyViewed = (): string[] => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('perfume-recent') || '[]');
};
