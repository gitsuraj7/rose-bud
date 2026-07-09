# 🌹 Rose Bud — Premium Flower Boutique

Rose Bud is an elegant, premium online boutique store for ordering exquisite, handcrafted floral arrangements. Built with modern web standards, it offers a seamless shopping experience from browsing curated collections to custom filters, live cart drawer management, and checkout.

---

## ✨ Features

- **🌸 Interactive Catalog:** Filter and browse flower arrangements by category (e.g., Bouquets, Occasions, Premium), colors, and price ranges.
- **🛒 Dynamic Cart Drawer:** Slide-in cart with real-time updates using React Context. Add, remove, and adjust quantities of floral items on the fly.
- **✨ Animated Transitions:** Fluid transitions and premium animations powered by **Framer Motion**.
- **💳 Elegant Checkout:** Interactive form validation, custom delivery instructions, and order summary computation.
- **📱 Fully Responsive:** Carefully styled using clean Vanilla CSS variables and utility classes, optimized for mobile, tablet, and desktop views.

---

## 🛠️ Technology Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Formatting & Linter:** [Oxlint](https://oxc.rs/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18.x or higher is recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd rose-bud
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Development

Run the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### Production Build

Build the optimized production site:
```bash
npm run build
```
This builds static assets into the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

---

## 📂 Project Structure

```text
rose-bud/
├── public/          # Static assets (images, icons, favicon)
├── src/
│   ├── assets/      # Local images & styling resources
│   ├── components/  # Reusable UI components (Navbar, ProductCard, CartDrawer, etc.)
│   ├── context/     # Cart & Filter State Management (React Context)
│   ├── data/        # Mock product catalog data
│   ├── pages/       # Page components (Home, Catalog, Checkout, OrderSuccess, NotFound)
│   ├── styles/      # Global styling sheet & design system
│   ├── App.jsx      # Main Application Router setup
│   └── main.jsx     # Application Entry point
├── index.html       # Single Page Application Entry HTML
├── package.json     # Node.js dependencies & scripts
└── vite.config.js   # Vite configuration file
```
