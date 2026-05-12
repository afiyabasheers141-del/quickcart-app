# QuickCart - Interactive Shopping Cart Application

A modern React-based shopping cart application built with Vite. This project demonstrates React fundamentals including state management, component composition, and event handling.

## Features

### Part 1: Product Listing
- Display a grid of available products
- Product cards with images (emoji), names, and prices
- Responsive design that works on desktop and mobile

### Part 2: Shopping Cart Functionality (Current)
- **Add to Cart**: Add products to the shopping cart with quantity management
- **Cart Icon with Badge**: Display cart icon with total item count in the header
- **Cart Sidebar**: Slide-out cart panel showing all items in the cart
- **Quantity Controls**: Increase/decrease item quantities
- **Remove Items**: Delete items from cart with one click
- **Total Price Calculation**: Automatic calculation and display of total cart value
- **Empty Cart State**: Graceful handling when cart is empty
- **Immutable State Updates**: Properly implemented state updates without mutations

## Technology Stack

- **React**: UI library for building interactive components
- **Vite**: Modern build tool and development server
- **CSS3**: Styling with flexbox and grid layouts
- **JavaScript (ES6+)**: Modern JavaScript features

## Project Structure

```
src/
├── App.jsx                 # Main app component with cart state management
├── App.css                 # Global styles
├── index.css              # Base styles and CSS variables
├── main.jsx               # React entry point
├── components/
│   ├── Header.jsx         # Header with QuickCart logo and cart button
│   ├── Header.css
│   ├── ProductList.jsx    # Product grid component
│   ├── ProductList.css
│   ├── ProductCard.jsx    # Individual product card component
│   ├── ProductCard.css
│   ├── CartSidebar.jsx    # Cart sidebar component
│   └── CartSidebar.css
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

```bash
# Navigate to the project directory
cd quickcart-app

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev

# The app will be available at http://localhost:5173 (or next available port)
```

### Building for Production

```bash
# Build the optimized production bundle
npm run build

# Preview the production build locally
npm run preview
```

## Key React Concepts Implemented

### 1. **State Management with useState**
- Cart state: Stores array of items in cart
- Cart visibility state: Toggles cart sidebar display
- Products state: Stores available products

### 2. **Component Composition**
- Parent-child component communication
- Props passing for data and callbacks
- Conditional rendering for cart sidebar

### 3. **Event Handling**
- Button click handlers for adding/removing items
- Quantity update handlers
- Cart open/close toggle

### 4. **Immutable State Updates**
- Using spread operator for array/object copies
- Using map() for updating specific items
- Using filter() for removing items

### 5. **List Rendering with Keys**
- Products grid uses map with unique `id` as key
- Cart items list uses proper key attributes for efficient rendering

## Features Demonstration

### Adding to Cart
1. Click "Add to Cart" button on any product
2. Cart badge updates with new item count
3. Duplicate items increment quantity automatically

### Opening Cart
1. Click the cart icon (🛍️) in the header
2. Cart sidebar slides in from the right
3. Shows all items with details and controls

### Managing Cart Items
- **Increase Quantity**: Click the "+" button
- **Decrease Quantity**: Click the "-" button
- **Remove Item**: Click the trash (🗑️) button

### Calculating Totals
- Total items count includes quantities
- Total price is calculated by: sum(price × quantity) for all items

## Responsive Design

Fully responsive with breakpoints at:
- Desktop: 1024px and above
- Tablet: 768px to 1023px
- Mobile: 480px to 767px

## Code Quality

- Clean, readable code following React best practices
- Proper component naming and file organization
- CSS variables for consistent styling
- No console errors
- Semantic HTML structure

## Browser Support

- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

---

**Version**: 2.0.0 (Part 2 - Cart Implementation)  
**Last Updated**: May 2026

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
