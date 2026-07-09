import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import ProductCard from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const { products } = useFilter();
  const featuredProducts = products.slice(0, 3); // Get first 3 for featured

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
        overflow: 'hidden'
      }}>
        {/* Background Image with Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: -1,
        }}>
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Coffee beans roasting"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Glassmorphic/Dark overlay to ensure text readability */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, rgba(232, 226, 217, 0.4), var(--color-bg))',
          }}></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            textAlign: 'center',
            maxWidth: '800px',
            marginTop: '4rem'
          }}
        >
          <div style={{
            display: 'inline-block',
            padding: '0.25rem 1rem',
            background: 'var(--color-accent)',
            color: 'white',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--text-sm)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '1.5rem'
          }}>
            New Arrivals
          </div>
          <h1 style={{ 
            fontSize: 'clamp(3rem, 6vw, 5rem)', 
            marginBottom: '1rem',
            lineHeight: 1.1,
            textShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            Shop Premium <br /> Artisan Roasts
          </h1>
          <p style={{ 
            fontSize: 'var(--text-lg)', 
            marginBottom: '2.5rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto',
            fontWeight: 500,
            opacity: 0.9
          }}>
            From bright Ethiopian single-origins to deep French roasts. Discover your new daily ritual.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/shop">
              <button className="neu-control" style={{ 
                padding: '1rem 2.5rem', 
                fontSize: 'var(--text-lg)',
                fontWeight: 600,
                color: 'var(--color-text)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                Shop All Coffee <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Shop By Category */}
      <section style={{ maxWidth: '1200px', margin: '4rem auto', padding: '0 2rem' }}>
        <h2 style={{ fontSize: 'var(--text-2xl)', textAlign: 'center', marginBottom: '3rem' }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <Link to="/shop" className="neu-control" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=600&q=80) center/cover' }}></div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>Single Origin</h3>
              <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7 }}>Distinctive flavors from a single farm or region.</p>
            </div>
          </Link>

          <Link to="/shop" className="neu-control" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80) center/cover' }}></div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>Signature Blends</h3>
              <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7 }}>Expertly crafted combinations for a balanced cup.</p>
            </div>
          </Link>

          <Link to="/shop" className="neu-control" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=600&q=80) center/cover' }}></div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>Espresso</h3>
              <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7 }}>Dark, rich roasts perfect for your espresso machine.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* Featured Products */}
      <section style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '4rem 2rem' 
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end',
          marginBottom: '3rem' 
        }}>
          <div>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>Featured Roasts</h2>
            <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>Curated selections for the discerning palate.</p>
          </div>
          <Link to="/shop" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontWeight: 600, 
            color: 'var(--color-accent)' 
          }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Brand Story Teaser */}
      <section style={{ 
        maxWidth: '1200px', 
        margin: '4rem auto', 
        padding: '4rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="neu-control"
          style={{ padding: '1rem' }}
        >
          <img 
            src="https://images.unsplash.com/photo-1610889556528-9a770e32642f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Barista pouring coffee" 
            style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: 'var(--text-4xl)', marginBottom: '1.5rem' }}>Crafted with Intention.</h2>
          <p style={{ fontSize: 'var(--text-lg)', opacity: 0.9, marginBottom: '1.5rem', lineHeight: 1.6 }}>
            Every bean tells a story. From the high-altitude farms of Ethiopia to the volcanic soils of Guatemala, we source only the finest specialty coffees.
          </p>
          <p style={{ fontSize: 'var(--text-lg)', opacity: 0.9, marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Our roasting process honors the origin, bringing out the unique flavor profile and tactile warmth of each batch. We roast in small batches, ensuring you receive your coffee at peak freshness.
          </p>
          <button className="glass-panel" style={{ 
            padding: '1rem 2rem', 
            fontSize: 'var(--text-base)',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)'
          }}>
            Read Our Story
          </button>
        </motion.div>
      </section>
    </div>
  );
}
