import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star } from 'lucide-react';
import { useMemo } from 'react';

// Stable deterministic rating seeded from product id string
function seededRating(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) & 0xffffffff;
  }
  const normalized = Math.abs(hash) / 0xffffffff;
  return (4.5 + normalized * 0.5).toFixed(1);
}

function seededReviews(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 17 + id.charCodeAt(i)) & 0xffffffff;
  }
  return 24 + (Math.abs(hash) % 200);
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  // Stable values — computed once per product.id, never change on re-render
  const rating  = useMemo(() => seededRating(product.id),  [product.id]);
  const reviews = useMemo(() => seededReviews(product.id), [product.id]);
  const isBestSeller = useMemo(() => {
    let hash = 0;
    for (let c of product.id) hash = (hash * 7 + c.charCodeAt(0)) & 0xffffffff;
    return Math.abs(hash) % 3 === 0; // ~1 in 3 products
  }, [product.id]);

  return (
    <motion.div
      className="neu-control"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', paddingTop: '100%', overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={e  => (e.currentTarget.style.transform = 'scale(1)')}
        />
        {isBestSeller && (
          <div className="glass-panel" style={{
            position: 'absolute', top: '1rem', left: '1rem',
            padding: '0.25rem 0.75rem',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            Best Seller
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem' }}>
          <Star size={14} fill="var(--color-accent)" color="var(--color-accent)" />
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{rating}</span>
          <span style={{ fontSize: 'var(--text-xs)', opacity: 0.6 }}>({reviews})</span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, lineHeight: 1.2, marginBottom: '0.25rem' }}>
          {product.name}
        </h3>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontWeight: 600, marginBottom: '0.75rem' }}>
          {product.origin} · {product.roastLevel}
        </p>

        <p style={{ fontSize: 'var(--text-sm)', opacity: 0.7, flexGrow: 1, lineHeight: 1.5, marginBottom: '1.5rem' }}>
          Notes: {product.flavorProfile.join(', ')}
        </p>

        {/* Price + CTA */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="neu-control"
            style={{
              padding: '0.5rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 600,
              fontSize: 'var(--text-sm)',
            }}
          >
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
