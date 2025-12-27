# Implementation Plan

- [x] 1. Set up project foundation and data layer



  - Create TypeScript type definitions for all data models (Room, Table, MenuItem, Order, Booking, CartItem)
  - Create hardcoded data file with all rooms, tables, menu items, demo orders, and demo bookings based on the actual menu images
  - Set up Tailwind configuration with custom color palette (beige, dark green, gold, semantic colors)
  - Configure global styles and typography system
  - _Requirements: 10.1, 10.2, 10.3_



- [ ] 2. Create reusable UI components
  - Build Button component with primary, secondary, and disabled variants
  - Build Card component with consistent styling
  - Build Badge component for status indicators (available, booked, occupied, vacant, payment_pending)


  - Build Navigation component with logo and links to all pages
  - _Requirements: 1.2, 9.1, 9.2, 9.3, 9.4_

- [ ] 3. Implement landing page (/)
  - Create page layout with hero section
  - Add hotel name with elegant typography
  - Display hotel main image



  - Create three navigation cards (Hotel, Restaurant, Admin) with icons
  - Implement routing to other pages
  - Apply responsive design with mobile-first approach
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 4. Build hotel booking page (/hotel)

  - Create RoomCard component to display room details (id, name, price, status)
  - Implement room grid layout (responsive: 1/2/3 columns)
  - Display all rooms from hardcoded data
  - Show availability status badges with appropriate colors
  - Add "Book Now" button for available rooms only
  - Disable/hide button for booked rooms
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_



- [ ] 5. Implement room booking functionality
  - Create booking modal/form with guest name and date inputs
  - Handle booking button click to show modal
  - Display booking confirmation message on submit
  - Show booking details (room ID, guest name, date)

  - Ensure no backend persistence (local state only)
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 6. Create restaurant page foundation (/restaurant)
  - Build TableSelector component with table cards
  - Display all tables with IDs and status indicators
  - Implement table selection functionality
  - Highlight selected table
  - Show status colors (occupied: red, vacant: blue, payment_pending: orange)
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 7. Build restaurant menu display
  - Create MenuItem component with name, price, and add button
  - Organize menu by categories (Hot Drinks, Breakfast, Rice/Pulao, Salad, Parantha, Vegetables, Raita, Roti/Naan, Papad, Paneer Special, Mushroom Special)
  - Display all menu items from hardcoded data based on actual menu images
  - Implement category sections or tabs
  - Apply mobile-optimized layout
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 8. Implement shopping cart functionality
  - Create Cart component with item list and total calculation
  - Implement add-to-cart functionality from menu items
  - Handle quantity increment for duplicate items
  - Display cart contents (item names, quantities, prices)
  - Show empty cart state message
  - Calculate and display total price
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 9. Build order placement feature
  - Add "Place Order" button to cart
  - Disable button when cart is empty
  - Show order confirmation modal on submit
  - Display order summary (table ID, items, quantities, total)
  - Clear cart after order placement
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 10. Create admin dashboard page (/admin)
  - Build dashboard layout with sections for tables, orders, and bookings
  - Display all tables with status and bill amounts
  - Show current orders from demoOrders (table, item, quantity, total)
  - Display room bookings from demoBookings (room, guest, date, status)
  - Apply consistent styling with status indicators
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ] 11. Polish UI and ensure mobile responsiveness
  - Verify all touch targets are minimum 44px
  - Test responsive layouts at mobile, tablet, and desktop breakpoints
  - Apply consistent color scheme across all pages
  - Ensure large, touch-friendly buttons throughout
  - Add hover effects and transitions
  - Verify beige and dark green color theme consistency
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ] 12. Final testing and refinements
  - Test all navigation flows between pages
  - Verify all hardcoded data displays correctly
  - Test booking flow end-to-end
  - Test restaurant ordering flow end-to-end
  - Verify admin dashboard shows all data
  - Test page refresh resets to original data
  - Check accessibility (contrast, focus states, semantic HTML)
  - _Requirements: 10.4, 10.5_
