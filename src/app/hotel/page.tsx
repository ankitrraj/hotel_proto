'use client';

import { useState } from 'react';
import { rooms } from '@/lib/data';
import { RoomCard } from '@/components/RoomCard';
import { Button } from '@/components/ui/Button';

export default function HotelPage() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);

  const hotelLocation = "https://www.google.com/maps/place/milan+hotel+and+reastaurent/@27.3614896,75.5894764,18z/data=!4m9!1m2!2m1!1s27.3588387,75.5880036,16.75z!3m5!1s0x396ce4ccb1baa151:0xc7c2fc8343c75b3e!8m2!3d27.3584114!4d75.5909223!16s%2Fg%2F11bv3xk91j?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoKLDEwMDc5MjA3M0gBUAM%3D";

  const handleBook = (roomId: number) => {
    setSelectedRoomId(roomId);
    setShowBookingModal(true);
    setShowConfirmation(false);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const room = rooms.find(r => r.id === selectedRoomId);
    
    setBookingDetails({
      room: room,
      guest: guestName,
      phone: guestPhone,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests: guests,
      bookingId: `BK${Date.now()}`,
    });
    
    setShowConfirmation(true);
    setGuestName('');
    setGuestPhone('');
    setCheckInDate('');
    setCheckOutDate('');
    setGuests('2');
  };

  const closeModal = () => {
    setShowBookingModal(false);
    setShowConfirmation(false);
    setSelectedRoomId(null);
  };

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--cream-bg)] to-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header with Directions Button */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--primary-text)] mb-4">
            Our Rooms
          </h1>
          <p className="text-lg text-[var(--secondary-text)] max-w-2xl mx-auto mb-6">
            Choose from our comfortable and well-appointed rooms designed for your perfect stay
          </p>
          <a 
            href={hotelLocation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--primary-red)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--dark-maroon)] transition-all shadow-lg hover:shadow-xl"
          >
            <span className="text-xl">📍</span>
            Get Directions to Hotel
          </a>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} onBook={handleBook} />
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl my-8">
            {!showConfirmation ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[var(--primary-text)]">
                    Book {selectedRoom?.name}
                  </h2>
                  <button
                    onClick={closeModal}
                    className="text-3xl text-[var(--secondary-text)] hover:text-[var(--primary-red)] transition-colors"
                  >
                    ×
                  </button>
                </div>
                
                <form onSubmit={handleSubmitBooking} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[var(--primary-text)] mb-2">
                        Guest Name *
                      </label>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-[var(--border)] focus:border-[var(--primary-red)] focus:outline-none transition-colors"
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-[var(--primary-text)] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-[var(--border)] focus:border-[var(--primary-red)] focus:outline-none transition-colors"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[var(--primary-text)] mb-2">
                        Check-in Date *
                      </label>
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-lg border-2 border-[var(--border)] focus:border-[var(--primary-red)] focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-[var(--primary-text)] mb-2">
                        Check-out Date *
                      </label>
                      <input
                        type="date"
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        required
                        min={checkInDate || new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-lg border-2 border-[var(--border)] focus:border-[var(--primary-red)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-[var(--primary-text)] mb-2">
                      Number of Guests *
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-[var(--border)] focus:border-[var(--primary-red)] focus:outline-none transition-colors"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5+ Guests</option>
                    </select>
                  </div>
                  
                  <div className="bg-gradient-to-r from-[var(--light-pink)] to-[var(--cream-bg)] p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-[var(--secondary-text)] font-medium">Room Price:</span>
                      <span className="text-2xl font-bold text-[var(--primary-red)]">
                        ₹{selectedRoom?.price} <span className="text-sm font-normal">/ night</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={closeModal}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      className="flex-1"
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-[var(--success)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl text-white">✓</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[var(--primary-text)] mb-2">
                    Booking Confirmed!
                  </h2>
                  <p className="text-[var(--secondary-text)]">
                    Your room has been successfully booked
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-[var(--light-pink)] to-[var(--cream-bg)] rounded-lg p-6 space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Booking ID:</span>
                    <span className="font-semibold text-[var(--primary-text)]">{bookingDetails?.bookingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Guest Name:</span>
                    <span className="font-semibold text-[var(--primary-text)]">{bookingDetails?.guest}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Phone:</span>
                    <span className="font-semibold text-[var(--primary-text)]">{bookingDetails?.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Room:</span>
                    <span className="font-semibold text-[var(--primary-text)]">{bookingDetails?.room?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Check-in:</span>
                    <span className="font-semibold text-[var(--primary-text)]">
                      {new Date(bookingDetails?.checkIn).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Check-out:</span>
                    <span className="font-semibold text-[var(--primary-text)]">
                      {new Date(bookingDetails?.checkOut).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--secondary-text)]">Guests:</span>
                    <span className="font-semibold text-[var(--primary-text)]">{bookingDetails?.guests}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t-2 border-[var(--primary-red)]/20">
                    <span className="text-[var(--secondary-text)] font-semibold">Total Amount:</span>
                    <span className="text-2xl font-bold text-[var(--primary-red)]">₹{bookingDetails?.room?.price}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <a
                    href={hotelLocation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[var(--primary-red)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--dark-maroon)] transition-all shadow-md"
                  >
                    <span className="text-xl">📍</span>
                    Get Directions to Hotel
                  </a>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={closeModal}
                  >
                    Close
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
