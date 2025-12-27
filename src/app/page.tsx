import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';

export default function Home() {
  const features = [
    {
      title: 'Hotel Booking',
      description: 'Comfortable rooms with modern amenities',
      icon: '🛏️',
      href: '/hotel',
      color: 'from-emerald-500 to-emerald-700',
    },
    {
      title: 'Restaurant Menu',
      description: 'Authentic flavors and delicious cuisine',
      icon: '🍽️',
      href: '/restaurant',
      color: 'from-amber-500 to-amber-700',
    },
    {
      title: 'Admin Dashboard',
      description: 'Manage bookings and orders',
      icon: '📊',
      href: '/admin',
      color: 'from-blue-500 to-blue-700',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--cream-bg)] to-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20 z-10" />
        <Image
          src="/image.png"
          alt="Milan Hotel & Restaurant"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
            Milan Hotel & Restaurant
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-2 drop-shadow-md">
            Reengus
          </p>
          <p className="text-lg md:text-xl text-white/90 drop-shadow-md">
            Experience Comfort & Authentic Flavors
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[var(--primary-text)]">
          Our Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href}>
              <Card hover className="h-full">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center text-4xl shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--primary-text)]">
                    {feature.title}
                  </h3>
                  <p className="text-[var(--secondary-text)] text-lg">
                    {feature.description}
                  </p>
                  <div className="pt-4">
                    <span className="inline-flex items-center text-[var(--primary-red)] font-semibold hover:text-[var(--dark-maroon)] transition-colors">
                      Explore →
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[var(--light-pink)] py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[var(--primary-text)]">
            Welcome to Milan Hotel & Restaurant
          </h2>
          <p className="text-lg md:text-xl text-[var(--secondary-text)] leading-relaxed mb-6">
            Located in the heart of Reengus, we offer a perfect blend of comfortable accommodation 
            and authentic North Indian cuisine. Our hotel provides modern amenities while our restaurant 
            serves delicious traditional dishes prepared with love and care.
          </p>
          <p className="text-lg text-[var(--secondary-text)]">
            Whether you're here for business or leisure, we ensure a memorable experience with our 
            warm hospitality and excellent service.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--dark-maroon)] text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Milan Hotel & Restaurant</h3>
          <p className="text-white/80 mb-2">Reengus, Rajasthan</p>
          <p className="text-white/80">Experience Comfort & Authentic Flavors</p>
          <div className="mt-6 text-sm text-white/60">
            © 2025 Milan Hotel & Restaurant. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
