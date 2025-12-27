import { tables, demoOrders, demoBookings, rooms } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--cream-bg)] to-white py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--primary-text)] mb-4">
            Admin Dashboard
          </h1>
          <p className="text-lg text-[var(--secondary-text)]">
            Monitor tables, orders, and bookings
          </p>
        </div>

        {/* Table Status Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--primary-text)] mb-6">
            Table Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tables.map((table) => (
              <Card key={table.id}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">🪑</span>
                    <h3 className="text-2xl font-bold text-[var(--primary-text)]">
                      {table.id}
                    </h3>
                  </div>
                  <Badge variant={table.status}>
                    {table.status === 'occupied' && 'Occupied'}
                    {table.status === 'vacant' && 'Vacant'}
                    {table.status === 'payment_pending' && 'Payment Pending'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
                  <span className="text-[var(--secondary-text)]">Current Bill:</span>
                  <span className="text-2xl font-bold text-[var(--dark-green)]">
                    ₹{table.bill}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Current Orders Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--primary-text)] mb-6">
            Current Orders
          </h2>
          {demoOrders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {demoOrders.map((order, index) => (
                <Card key={index}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--primary-text)] mb-1">
                        Table {order.table}
                      </h3>
                      <p className="text-[var(--secondary-text)]">{order.item}</p>
                    </div>
                    <Badge variant="confirmed">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
                    <span className="text-[var(--secondary-text)]">
                      Quantity: {order.qty}
                    </span>
                    <span className="text-2xl font-bold text-[var(--dark-green)]">
                      ₹{order.total}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <div className="text-center py-8">
                <div className="text-5xl mb-3">📋</div>
                <p className="text-[var(--secondary-text)]">No active orders</p>
              </div>
            </Card>
          )}
        </section>

        {/* Room Bookings Section */}
        <section>
          <h2 className="text-3xl font-bold text-[var(--primary-text)] mb-6">
            Room Bookings
          </h2>
          {demoBookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {demoBookings.map((booking, index) => {
                const room = rooms.find(r => r.id === booking.room);
                return (
                  <Card key={index}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[var(--primary-text)] mb-1">
                          {room?.name} (#{booking.room})
                        </h3>
                        <p className="text-[var(--secondary-text)]">{booking.guest}</p>
                      </div>
                      <Badge variant={booking.status}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
                      <span className="text-[var(--secondary-text)]">
                        Check-in: {new Date(booking.date).toLocaleDateString('en-IN')}
                      </span>
                      <span className="text-2xl font-bold text-[var(--dark-green)]">
                        ₹{room?.price}
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <div className="text-center py-8">
                <div className="text-5xl mb-3">🛏️</div>
                <p className="text-[var(--secondary-text)]">No active bookings</p>
              </div>
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}
