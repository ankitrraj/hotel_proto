# Design Document

## Overview

The Milan Hotel & Restaurant web application is a Next.js-based demo showcasing hotel booking and restaurant ordering functionality. The application uses a mobile-first approach with a warm, elegant color palette inspired by traditional hospitality. All data is hardcoded, requiring no backend infrastructure.

## Architecture

### Technology Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State Management**: React hooks (useState, useContext)
- **Routing**: Next.js App Router file-based routing

### Project Structure
```
src/
├── app/
│   ├── layout.tsx           # Root layout with global styles
│   ├── page.tsx             # Landing page (/)
│   ├── hotel/
│   │   └── page.tsx         # Hotel booking page
│   ├── restaurant/
│   │   └── page.tsx         # Restaurant menu & ordering
│   └── admin/
│       └── page.tsx         # Admin dashboard
├── components/
│   ├── ui/
│   │   ├── Button.tsx       # Reusable button component
│   │   ├── Card.tsx         # Card container component
│   │   └── Badge.tsx        # Status badge component
│   ├── RoomCard.tsx         # Hotel room display card
│   ├── MenuItem.tsx         # Restaurant menu item
│   ├── TableSelector.tsx    # Table selection component
│   ├── Cart.tsx             # Shopping cart component
│   └── Navigation.tsx       # Main navigation component
├── lib/
│   └── data.ts              # Hardcoded data store
└── types/
    └── index.ts             # TypeScript type definitions
```

## Components and Interfaces

### Core Components

#### 1. Navigation Component
- Displays app logo and navigation links
- Sticky header for easy access
- Mobile hamburger menu for small screens
- Links to: Home, Hotel, Restaurant, Admin

#### 2. RoomCard Component
```typescript
interface RoomCardProps {
  room: {
    id: number;
    name: string;
    price: number;
    status: 'available' | 'booked';
  };
  onBook: (roomId: number) => void;
}
```
- Displays room information with image placeholder
- Shows availability status with color-coded badge
- Large "Book Now" button for available rooms
- Disabled state for booked rooms

#### 3. MenuItem Component
```typescript
interface MenuItemProps {
  item: {
    id: number;
    name: string;
    price: number;
  };
  onAdd: (item: MenuItem) => void;
}
```
- Displays item name and price
- Add to cart button with icon
- Hover effects for interactivity
- Category-based styling

#### 4. TableSelector Component
```typescript
interface TableSelectorProps {
  tables: Table[];
  selectedTable: string | null;
  onSelectTable: (tableId: string) => void;
}
```
- Grid of table cards
- Visual status indicators (occupied, vacant, payment pending)
- Selected state highlighting
- Touch-friendly tap targets

#### 5. Cart Component
```typescript
interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onPlaceOrder: () => void;
}
```
- Floating cart summary
- Item list with quantity controls
- Total calculation
- Place order button
- Empty state message

## Data Models

### Room
```typescript
interface Room {
  id: number;
  name: string;
  price: number;
  status: 'available' | 'booked';
}
```

### Table
```typescript
interface Table {
  id: string;
  status: 'occupied' | 'vacant' | 'payment_pending';
  bill: number;
}
```

### MenuItem
```typescript
interface MenuItem {
  id: number;
  name: string;
  price: number;
}

interface MenuCategory {
  [category: string]: MenuItem[];
}
```

### Order
```typescript
interface Order {
  table: string;
  item: string;
  qty: number;
  total: number;
}
```

### Booking
```typescript
interface Booking {
  room: number;
  guest: string;
  date: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}
```

### CartItem
```typescript
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
```

## Design System

### Color Palette

#### Primary Colors
- **Primary Beige**: `#F5E6D3` - Main background, warm and inviting
- **Dark Green**: `#2C5F2D` - Primary actions, headers, emphasis
- **Forest Green**: `#1A4314` - Hover states, darker accents
- **Light Beige**: `#FFF8F0` - Card backgrounds, lighter sections

#### Secondary Colors
- **Gold Accent**: `#D4AF37` - Premium features, highlights
- **Terracotta**: `#C65D3B` - Warning states, occupied status
- **Sage Green**: `#8BA888` - Available status, success states
- **Cream**: `#FFFEF7` - Input backgrounds, subtle highlights

#### Semantic Colors
- **Success**: `#4CAF50` - Confirmations, available status
- **Warning**: `#FF9800` - Payment pending, alerts
- **Error**: `#F44336` - Errors, unavailable status
- **Info**: `#2196F3` - Information, neutral status

#### Text Colors
- **Primary Text**: `#2C3E2E` - Main content
- **Secondary Text**: `#5A6C5B` - Supporting text
- **Light Text**: `#8B9D8C` - Disabled, placeholder text
- **White Text**: `#FFFFFF` - Text on dark backgrounds

### Typography

#### Font Families
- **Headings**: 'Inter', sans-serif - Clean, modern
- **Body**: 'Inter', sans-serif - Consistent, readable
- **Accent**: 'Playfair Display', serif - Elegant touches for hotel name

#### Font Sizes (Mobile-First)
- **Hero**: 2.5rem (40px) - Landing page title
- **H1**: 2rem (32px) - Page titles
- **H2**: 1.5rem (24px) - Section headers
- **H3**: 1.25rem (20px) - Card titles
- **Body**: 1rem (16px) - Main content
- **Small**: 0.875rem (14px) - Supporting text
- **Tiny**: 0.75rem (12px) - Labels, badges

### Spacing System
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

### Component Styling

#### Buttons
- **Primary Button**: Dark green background, white text, rounded-lg, shadow-md
- **Secondary Button**: Beige background, dark green text, border
- **Disabled Button**: Gray background, light text, no hover
- **Minimum Height**: 48px for touch targets
- **Padding**: px-6 py-3 (24px horizontal, 12px vertical)

#### Cards
- **Background**: Light beige (#FFF8F0)
- **Border**: 1px solid rgba(44, 95, 45, 0.1)
- **Border Radius**: 12px (rounded-xl)
- **Shadow**: shadow-lg on hover
- **Padding**: p-6 (24px)

#### Badges
- **Available**: Green background, white text
- **Booked/Occupied**: Red background, white text
- **Pending**: Orange background, white text
- **Vacant**: Blue background, white text
- **Border Radius**: rounded-full
- **Padding**: px-3 py-1

### Responsive Breakpoints
- **Mobile**: < 640px (default)
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Room display completeness
*For any* room in the hardcoded rooms array, when the hotel page renders, that room should be displayed with all its properties (id, name, price, status).
**Validates: Requirements 2.2**

### Property 2: Available room booking button visibility
*For any* room with status "available", the room card should display an enabled booking button.
**Validates: Requirements 2.3**

### Property 3: Booked room button disabled state
*For any* room with status "booked", the room card should not display a booking button or should display it in a disabled state.
**Validates: Requirements 2.4**

### Property 4: Table status display accuracy
*For any* table in the hardcoded tables array, when the restaurant page renders, the table should display with its correct status ("occupied", "vacant", or "payment_pending").
**Validates: Requirements 4.2**

### Property 5: Menu category organization
*For any* menu category in the hardcoded menu object, all items within that category should be grouped together and displayed under the category heading.
**Validates: Requirements 5.2**

### Property 6: Menu item price display
*For any* menu item displayed, the price should match exactly the price defined in the hardcoded menu data.
**Validates: Requirements 5.3**

### Property 7: Cart quantity increment
*For any* menu item already in the cart, when that item is added again, the quantity should increase by 1 while maintaining a single entry for that item.
**Validates: Requirements 6.3**

### Property 8: Cart total calculation
*For any* cart state, the displayed total should equal the sum of (item price × quantity) for all items in the cart.
**Validates: Requirements 6.4**

### Property 9: Empty cart order button state
*For any* cart state where the cart contains zero items, the place order button should be disabled.
**Validates: Requirements 7.5**

### Property 10: Order confirmation cart clearing
*For any* cart state, when an order is successfully placed, the cart should be emptied (contain zero items).
**Validates: Requirements 7.4**

### Property 11: Admin dashboard data completeness
*For any* data in demoOrders and demoBookings arrays, when the admin dashboard loads, all orders and bookings should be displayed.
**Validates: Requirements 8.3, 8.4**

### Property 12: Touch target minimum size
*For any* interactive button or clickable element, the minimum touch target size should be at least 44px × 44px.
**Validates: Requirements 9.2**

### Property 13: Data persistence absence
*For any* user interaction that modifies data (booking, ordering), when the page is refreshed, the data should reset to the original hardcoded values.
**Validates: Requirements 10.5**

## Error Handling

### User Input Validation
- **Empty Guest Name**: Display inline error message when booking without a name
- **Empty Cart**: Disable order button and show "Add items to cart" message
- **No Table Selected**: Disable menu browsing until table is selected

### UI Error States
- **Failed State Transitions**: Show toast notification with error message
- **Invalid Actions**: Disable buttons and show tooltip explaining why
- **Network Errors**: Not applicable (no backend)

### Graceful Degradation
- **Missing Images**: Show placeholder with hotel/food icon
- **Empty Data**: Display "No items available" message
- **Browser Compatibility**: Fallback styles for older browsers

## Testing Strategy

### Unit Testing
- Test individual components render correctly with props
- Test button click handlers trigger correct callbacks
- Test cart calculation logic
- Test data filtering and mapping functions
- Test component state updates

### Property-Based Testing
We will use **fast-check** library for property-based testing in TypeScript/JavaScript.

Each property-based test will:
- Run a minimum of 100 iterations
- Generate random valid inputs
- Verify the correctness property holds
- Be tagged with the property number from this design document

Example test structure:
```typescript
// Feature: milan-hotel-restaurant, Property 8: Cart total calculation
fc.assert(
  fc.property(
    fc.array(cartItemArbitrary),
    (cartItems) => {
      const calculatedTotal = calculateCartTotal(cartItems);
      const expectedTotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      return calculatedTotal === expectedTotal;
    }
  ),
  { numRuns: 100 }
);
```

### Integration Testing
- Test page navigation flows
- Test complete user journeys (browse → add to cart → order)
- Test admin dashboard data display
- Test responsive behavior at different breakpoints

### Visual Testing
- Test color contrast ratios meet WCAG AA standards
- Test touch target sizes on mobile devices
- Test layout consistency across pages
- Test responsive design at breakpoints

## Page Designs

### Landing Page (/)
**Layout:**
- Full-screen hero section with hotel image
- Hotel name in elegant serif font
- Tagline: "Experience Comfort & Authentic Flavors in Reengus"
- Three large navigation cards:
  - Hotel Booking (with bed icon)
  - Restaurant Menu (with food icon)
  - Admin Dashboard (with dashboard icon)
- Footer with contact information

**Color Scheme:**
- Background: Gradient from light beige to cream
- Cards: White with subtle shadow
- Text: Dark green for headings, primary text for body
- Accent: Gold borders on hover

### Hotel Page (/hotel)
**Layout:**
- Page title: "Our Rooms"
- Grid of room cards (1 column mobile, 2 columns tablet, 3 columns desktop)
- Each card shows:
  - Room image placeholder
  - Room name and ID
  - Price per night
  - Status badge
  - Book button (if available)

**Interactions:**
- Click "Book Now" → Modal with booking form
- Form fields: Guest name, check-in date, check-out date
- Submit → Success message with booking confirmation

**Color Scheme:**
- Background: Primary beige
- Cards: Light beige with dark green accents
- Available badge: Sage green
- Booked badge: Terracotta
- Buttons: Dark green with white text

### Restaurant Page (/restaurant)
**Layout:**
- Table selector at top (horizontal scroll on mobile)
- Selected table indicator
- Menu categories as accordion or tabs
- Menu items in grid (1 column mobile, 2 columns tablet)
- Floating cart button (bottom right)
- Cart drawer (slides from right)

**Interactions:**
- Select table → Enable menu browsing
- Click menu item → Add to cart with animation
- Open cart → View items, adjust quantities
- Place order → Success modal with order summary

**Color Scheme:**
- Background: Cream
- Table cards: Light beige with status-colored borders
- Menu items: White cards with gold accent on hover
- Cart: Dark green background with white text
- Add button: Forest green

### Admin Dashboard (/admin)
**Layout:**
- Dashboard title with date/time
- Three sections in tabs or accordion:
  1. Table Status (grid of table cards)
  2. Current Orders (list view)
  3. Room Bookings (list view)
- Each section shows relevant data with status indicators

**Color Scheme:**
- Background: Light beige
- Section cards: White
- Status indicators: Semantic colors (green, orange, red)
- Headers: Dark green
- Data rows: Alternating cream/white

## Accessibility

### WCAG Compliance
- Color contrast ratio minimum 4.5:1 for normal text
- Color contrast ratio minimum 3:1 for large text
- Focus indicators on all interactive elements
- Semantic HTML elements (nav, main, section, article)
- ARIA labels for icon-only buttons

### Keyboard Navigation
- Tab order follows logical flow
- Enter/Space activates buttons
- Escape closes modals and drawers
- Arrow keys navigate menu items

### Screen Reader Support
- Alt text for all images
- ARIA live regions for dynamic content
- Descriptive button labels
- Form labels properly associated

## Performance Considerations

### Optimization Strategies
- Next.js automatic code splitting
- Image optimization with next/image
- Lazy loading for below-fold content
- Minimal JavaScript bundle size
- CSS purging with Tailwind

### Loading States
- Skeleton screens for initial page load
- Smooth transitions between states
- Optimistic UI updates for instant feedback

## Future Enhancements (Out of Scope)

- Backend API integration
- User authentication
- Payment processing
- Real-time order updates
- Push notifications
- Multi-language support
- Analytics integration
