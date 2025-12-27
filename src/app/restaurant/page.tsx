'use client';

import { useState } from 'react';
import { tables, menu } from '@/lib/data';
import { CartItem, MenuItem as MenuItemType } from '@/types';
import { TableSelector } from '@/components/TableSelector';
import { MenuItem } from '@/components/MenuItem';
import { Cart } from '@/components/Cart';
import { Button } from '@/components/ui/Button';

export default function RestaurantPage() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  const handleAddToCart = (item: MenuItemType) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: number, quantity: number) => {
    if (quantity === 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handlePlaceOrder = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setOrderDetails({
      table: selectedTable,
      items: cart,
      total,
      orderId: `ORD${Date.now()}`,
    });
    setCart([]);
    setShowCart(false);
    setShowSuccess(true);
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--cream-bg)] to-white py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--primary-text)] mb-4">
            Restaurant Menu
          </h1>
          <p className="text-lg text-[var(--secondary-text)]">
            Select a table and browse our delicious menu
          </p>
        </div>

        {/* Table Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[var(--primary-text)] mb-4">
            Select Your Table
          </h2>
          <TableSelector
            tables={tables}
            selectedTable={selectedTable}
            onSelectTable={setSelectedTable}
          />
        </div>

        {/* Menu */}
        {selectedTable ? (
          <div className="space-y-8">
            {Object.entries(menu).map(([category, items]) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-[var(--primary-text)] mb-4 pb-2 border-b-2 border-[var(--dark-green)]">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <MenuItem
                      key={item.id}
                      item={item}
                      onAdd={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[var(--light-beige)] rounded-2xl">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-xl text-[var(--secondary-text)]">
              Please select a table to view the menu
            </p>
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
        {selectedTable && cart.length > 0 && (
        <button
          onClick={() => setShowCart(true)}
          className="fixed bottom-6 right-6 bg-[var(--primary-red)] text-white rounded-full w-16 h-16 flex items-center justify-center shadow-2xl hover:bg-[var(--dark-maroon)] transition-all hover:scale-110 z-40"
        >
          <div className="relative">
            <span className="text-3xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-[var(--gold-accent)] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {cartItemCount}
            </span>
          </div>
        </button>
      )}

      {/* Cart Drawer */}
      {showCart && (
        <Cart
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onPlaceOrder={handlePlaceOrder}
          onClose={() => setShowCart(false)}
        />
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-[var(--success)] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✓</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--primary-text)] mb-2">
                Order Placed!
              </h2>
              <p className="text-[var(--secondary-text)]">
                Your order has been successfully placed
              </p>
            </div>
            
            <div className="bg-[var(--light-beige)] rounded-lg p-6 space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-[var(--secondary-text)]">Order ID:</span>
                <span className="font-semibold text-[var(--primary-text)]">{orderDetails?.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--secondary-text)]">Table:</span>
                <span className="font-semibold text-[var(--primary-text)]">{orderDetails?.table}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--secondary-text)]">Items:</span>
                <span className="font-semibold text-[var(--primary-text)]">
                  {orderDetails?.items?.length} items
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[var(--border)]">
                <span className="text-[var(--secondary-text)]">Total Amount:</span>
                <span className="text-2xl font-bold text-[var(--dark-green)]">₹{orderDetails?.total}</span>
              </div>
            </div>
            
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setShowSuccess(false)}
            >
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
