import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/"              element={<Home />} />
            <Route path="/shop"          element={<Catalog />} />
            <Route path="/checkout"      element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            {/* Stub pages for nav links — renders the 404 with a branded on-brand state */}
            <Route path="/about"         element={<NotFound />} />
            <Route path="/wholesale"     element={<NotFound />} />
            <Route path="*"             element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  )
}

export default App
