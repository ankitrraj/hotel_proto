import React from 'react';
import { CartItem } from '@/types';
import { Button } from './ui/Button';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onPlaceOrder: () => void;
  onClose: () => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  onUpdateQuantity,
  onPlaceOrder,
  onClose,
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center md:justify-end z-50">
      <div className="bg-white w-full md:w-96 md:h-full md:rounded-l-2xl rounded-t-2xl p-6 flex flex-col max-h-[90vh] md:max-h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[var(--primary-text)]">Your Cart</h2>
          <button
            onClick={onClose}
            className="text-3xl text-[var(--secondary-text)] hover:text-[var(--primary-text)] touch-target"
          >
            ×
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto mb-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-[var(--secondary-text)] text-lg">
                Your cart is empty
              </p>
              <p className="text-[var(--light-text)] text-sm mt-2">
                Add items from the menu
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-[var(--light-beige)] rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-[var(--primary-text)] flex-1">
                      {item.name}
                    </h4>
                    <p className="font-bold text-[var(--dark-green)]">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-[var(--primary-red)] text-white font-bold hover:bg-[var(--dark-maroon)] transition-colors"
                      >
                        -
                      </button>
                      <span className="font-semibold text-lg w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-[var(--primary-red)] text-white font-bold hover:bg-[var(--dark-maroon)] transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm text-[var(--secondary-text)]">
                      ₹{item.price} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--border)] pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-[var(--primary-text)]">
                Total:
              </span>
              <span className="text-3xl font-bold text-[var(--primary-red)]">
                ₹{total}
              </span>
            </div>
            <Button
              variant="primary"
              className="w-full"
              onClick={onPlaceOrder}
            >
              Place Order
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
