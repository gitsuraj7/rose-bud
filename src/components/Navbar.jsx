import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '1rem 2rem',
          transition: 'all 0.3s ease',
          background: scrolled ? 'var(--glass-bg)' : 'transparent',
          backdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
          WebkitBackdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
          borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        }}
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              lineHeight: 1
            }}>
              <span style={{ 
                fontFamily: 'var(--font-heading)', 
                fontSize: '1.75rem', 
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-text)'
              }}>ROSE BUD</span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.65rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginTop: '0.2rem'
              }}>Coffee Roasters</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
            <Link to="/shop" style={{ fontWeight: 500, transition: 'color 0.2s' }}>Shop</Link>
            <Link to="/about" style={{ fontWeight: 500, transition: 'color 0.2s' }}>Our Story</Link>
            <Link to="/wholesale" style={{ fontWeight: 500, transition: 'color 0.2s' }}>Wholesale</Link>
          </nav>

          {/* Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="neu-control" style={{ padding: '0.5rem', display: 'flex' }} aria-label="Search">
              <Search size={20} />
            </button>
            <button 
              className="neu-control" 
              style={{ padding: '0.5rem', display: 'flex', position: 'relative' }}
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'var(--color-accent)',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="neu-control mobile-menu-btn" 
              style={{ padding: '0.5rem', display: 'none' }}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '400px',
              background: 'var(--color-bg)',
              zIndex: 100,
              padding: '2rem',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
              <button 
                className="neu-control" 
                style={{ padding: '0.5rem' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.25rem' }}>
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>Our Story</Link>
              <Link to="/wholesale" onClick={() => setMobileMenuOpen(false)}>Wholesale</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
