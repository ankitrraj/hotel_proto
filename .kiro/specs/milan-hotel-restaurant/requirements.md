# Requirements Document

## Introduction

This document outlines the requirements for a hardcoded demo web application for "Milan Hotel & Restaurant, Reengus". The application will showcase hotel room booking, restaurant QR menu ordering, and an admin dashboard for the owner. The system is designed as a demonstration with no backend, authentication, or payment processing - all data is hardcoded.

## Glossary

- **System**: The Milan Hotel & Restaurant web application
- **Guest**: A person viewing or interacting with the hotel or restaurant pages
- **Owner**: The business owner accessing the admin dashboard
- **Room**: A hotel accommodation unit with a unique ID, name, price, and availability status
- **Table**: A restaurant seating location identified by an ID with occupancy status and bill amount
- **Menu Item**: A food or beverage item with ID, name, category, and price
- **Order**: A collection of menu items with quantities for a specific table
- **Booking**: A room reservation with guest name, room ID, date, and confirmation status
- **Cart**: A temporary collection of menu items selected by a guest before placing an order

## Requirements

### Requirement 1

**User Story:** As a guest, I want to view the landing page, so that I can learn about Milan Hotel & Restaurant and navigate to different sections.

#### Acceptance Criteria

1. WHEN a guest visits the root URL THEN the System SHALL display a landing page with hotel name, description, and navigation options
2. WHEN the landing page loads THEN the System SHALL display navigation links to hotel booking, restaurant menu, and admin dashboard
3. WHEN a guest clicks a navigation link THEN the System SHALL route to the corresponding page
4. WHEN the landing page renders THEN the System SHALL display a mobile-first responsive design with beige and dark green color scheme
5. WHEN the landing page loads THEN the System SHALL display the hotel main image

### Requirement 2

**User Story:** As a guest, I want to view available hotel rooms, so that I can see room options with their names, prices, and availability status.

#### Acceptance Criteria

1. WHEN a guest navigates to "/hotel" THEN the System SHALL display all rooms from the hardcoded rooms data
2. WHEN displaying rooms THEN the System SHALL show room ID, name, price, and availability status for each room
3. WHEN a room status is "available" THEN the System SHALL display a booking button for that room
4. WHEN a room status is "booked" THEN the System SHALL indicate the room is unavailable
5. WHEN the hotel page renders THEN the System SHALL use large, touch-friendly buttons optimized for mobile devices

### Requirement 3

**User Story:** As a guest, I want to book an available hotel room, so that I can reserve accommodation.

#### Acceptance Criteria

1. WHEN a guest clicks a booking button for an available room THEN the System SHALL display a booking confirmation interface
2. WHEN a guest confirms a booking THEN the System SHALL display a success message with booking details
3. WHEN a booking is confirmed THEN the System SHALL show the room ID, guest name, and booking date
4. WHEN the booking interface renders THEN the System SHALL not persist data or communicate with a backend

### Requirement 4

**User Story:** As a guest, I want to select a restaurant table, so that I can browse the menu and place orders for that table.

#### Acceptance Criteria

1. WHEN a guest navigates to "/restaurant" THEN the System SHALL display all available tables with their IDs and status
2. WHEN displaying tables THEN the System SHALL show status as "occupied", "vacant", or "payment_pending"
3. WHEN a guest selects a table THEN the System SHALL enable menu browsing for that table
4. WHEN a table is selected THEN the System SHALL display the table ID prominently in the interface

### Requirement 5

**User Story:** As a guest, I want to browse the restaurant menu by category, so that I can view all available food and beverage items with prices.

#### Acceptance Criteria

1. WHEN a guest views the restaurant menu THEN the System SHALL display all menu categories from the hardcoded menu data
2. WHEN displaying menu items THEN the System SHALL organize items by categories including "Hot Drinks", "Breakfast", "Rice/Pulao", "Salad", "Parantha", "Vegetables", "Raita", "Roti/Naan", "Papad", "Paneer Special", and "Mushroom Special"
3. WHEN a menu item is displayed THEN the System SHALL show the item name and price
4. WHEN the menu renders THEN the System SHALL use the actual menu data from the provided menu images
5. WHEN displaying the menu THEN the System SHALL present items in a mobile-optimized, easy-to-read format

### Requirement 6

**User Story:** As a guest, I want to add menu items to a cart, so that I can build my order before placing it.

#### Acceptance Criteria

1. WHEN a guest views a menu item THEN the System SHALL display an add-to-cart button
2. WHEN a guest clicks add-to-cart THEN the System SHALL add the item to the cart with quantity 1
3. WHEN an item is already in the cart THEN the System SHALL increment the quantity when added again
4. WHEN the cart updates THEN the System SHALL display the current cart contents with item names, quantities, and total price
5. WHEN the cart is empty THEN the System SHALL display an appropriate empty state message

### Requirement 7

**User Story:** As a guest, I want to place an order from my cart, so that I can submit my food and beverage selections for the selected table.

#### Acceptance Criteria

1. WHEN a guest has items in the cart THEN the System SHALL display a place order button
2. WHEN a guest clicks place order THEN the System SHALL display a success confirmation message
3. WHEN an order is placed THEN the System SHALL show the table ID, ordered items, quantities, and total amount
4. WHEN an order is confirmed THEN the System SHALL clear the cart
5. WHEN the cart is empty THEN the System SHALL disable the place order button

### Requirement 8

**User Story:** As an owner, I want to view the admin dashboard, so that I can monitor restaurant table status, current orders, and room bookings.

#### Acceptance Criteria

1. WHEN the owner navigates to "/admin" THEN the System SHALL display the admin dashboard
2. WHEN the dashboard loads THEN the System SHALL display all tables with their current status and bill amounts
3. WHEN the dashboard loads THEN the System SHALL display all current orders from the hardcoded demoOrders data
4. WHEN the dashboard loads THEN the System SHALL display all room bookings from the hardcoded demoBookings data
5. WHEN displaying orders THEN the System SHALL show table ID, item name, quantity, and total for each order

### Requirement 9

**User Story:** As a guest, I want the application to be mobile-first and touch-friendly, so that I can easily use it on my smartphone.

#### Acceptance Criteria

1. WHEN any page renders THEN the System SHALL use a mobile-first responsive design approach
2. WHEN interactive elements are displayed THEN the System SHALL use large, touch-friendly buttons with minimum 44px touch targets
3. WHEN the application renders THEN the System SHALL use Tailwind CSS for styling
4. WHEN pages load THEN the System SHALL apply a consistent color scheme with beige and dark green tones
5. WHEN text is displayed THEN the System SHALL use readable font sizes optimized for mobile screens

### Requirement 10

**User Story:** As a developer, I want all data to be hardcoded in a centralized location, so that the demo application can function without a backend.

#### Acceptance Criteria

1. WHEN the application initializes THEN the System SHALL load all data from hardcoded data structures
2. WHEN data is needed THEN the System SHALL access rooms, tables, menu, demoOrders, and demoBookings from a centralized data file
3. WHEN the application runs THEN the System SHALL not make any API calls or database connections
4. WHEN data is modified in the UI THEN the System SHALL only update local component state without persistence
5. WHEN the application is refreshed THEN the System SHALL reset to the original hardcoded data
