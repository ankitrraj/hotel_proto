import React from 'react';
import { Room } from '@/types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface RoomCardProps {
  room: Room;
  onBook: (roomId: number) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  const isAvailable = room.status === 'available';
  
  return (
    <Card className="h-full flex flex-col overflow-hidden p-0">
      {/* Room Image */}
      <div className="w-full h-56 relative overflow-hidden">
        {room.image ? (
          <img 
            src={room.image} 
            alt={room.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[var(--sage-green)] to-[var(--dark-green)] flex items-center justify-center">
            <span className="text-6xl">🛏️</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant={room.status}>
            {room.status === 'available' ? 'Available' : 'Booked'}
          </Badge>
        </div>
      </div>
      
      {/* Room Details */}
      <div className="flex-1 flex flex-col p-6">
        <div className="mb-3">
          <h3 className="text-2xl font-bold text-[var(--primary-text)] mb-1">
            {room.name}
          </h3>
          <p className="text-sm text-[var(--secondary-text)]">
            Room #{room.id}
          </p>
        </div>
        
        <div className="mb-4">
          <p className="text-3xl font-bold text-[var(--dark-green)]">
            ₹{room.price}
            <span className="text-sm font-normal text-[var(--secondary-text)]"> / night</span>
          </p>
        </div>
        
        <div className="mt-auto">
          {isAvailable ? (
            <Button
              variant="primary"
              className="w-full"
              onClick={() => onBook(room.id)}
            >
              Book Now
            </Button>
          ) : (
            <Button
              variant="secondary"
              className="w-full"
              disabled
            >
              Not Available
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
