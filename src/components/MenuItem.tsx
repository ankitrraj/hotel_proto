import React from 'react';
import { MenuItem as MenuItemType } from '@/types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface MenuItemProps {
  item: MenuItemType;
  onAdd: (item: MenuItemType) => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item, onAdd }) => {
  return (
    <Card className="flex items-center gap-4 p-4 hover:shadow-lg transition-shadow">
      {item.image && (
        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-[var(--primary-text)] text-base mb-1 truncate">
          {item.name}
        </h4>
        <p className="text-xl font-bold text-[var(--dark-green)]">
          ₹{item.price}
        </p>
      </div>
      <Button
        variant="primary"
        size="sm"
        onClick={() => onAdd(item)}
        className="shrink-0"
      >
        Add +
      </Button>
    </Card>
  );
};
