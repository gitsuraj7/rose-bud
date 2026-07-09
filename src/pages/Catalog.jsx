import { useFilter } from '../context/FilterContext';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const ROAST_LEVELS = ['Light', 'Light-Medium', 'Medium', 'Medium-Dark', 'Dark', 'Very Dark'];
const ORIGINS     = ['Ethiopia', 'Colombia', 'Indonesia', 'Guatemala', 'Kenya', 'Brazil', 'Costa Rica', 'Blend'];
const PRICE_RANGES = [
  { label: 'Under $20', key: 'under20' },
  { label: '$20 – $30', key: '20to30'  },
  { label: 'Over $30',  key: 'over30'  },
];

export default function Catalog() {
  const {
    filteredProducts,
    filters,
    toggleFilter,
    clearFilters,
    search,
    setSearch,
    sortBy,
    setSortBy,
  } = useFilter();

  const hasActiveFilters =
    filters.roastLevel.length > 0 ||
    filters.origin.length > 0 ||
    filters.priceRange.length > 0 ||
    search.trim().length > 0;

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '8rem 2rem 4rem' }}>
      
      {/* Page Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        borderBottom: '1px solid var(--color-shadow-dark)',
        paddingBottom: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '0.25rem' }}>All Coffee Roasts</h1>
          <p style={{ opacity: 0.7 }}>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, whiteSpace: 'nowrap' }}>Sort by:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="neu-control"
            style={{ padding: '0.5rem 1rem', outline: 'none', cursor: 'pointer' }}
          >
            <option value="popular">Best Selling</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }} className="catalog-layout">

        {/* ── Sidebar ── */}
        <aside style={{ width: '240px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '2rem' }} className="filter-sidebar">

          {/* Search */}
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Search</h3>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={16} style={{ position: 'absolute', left: '0.75rem', opacity: 0.5 }} />
              <input
                type="text"
                placeholder="Name, origin, or flavor…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="glass-panel"
                style={{
                  width: '100%',
                  padding: '0.6rem 0.75rem 0.6rem 2.25rem',
                  outline: 'none',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-sm)',
                  background: 'transparent',
                  fontSize: 'var(--text-sm)',
                }}
              />
            </div>
          </div>

          {/* Roast Level */}
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Roast Level</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {ROAST_LEVELS.map(level => (
                <label key={level} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={filters.roastLevel.includes(level)}
                    onChange={() => toggleFilter('roastLevel', level)}
                    style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: 'var(--text-sm)' }}>{level}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Origin */}
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Origin</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {ORIGINS.map(origin => (
                <label key={origin} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={filters.origin.includes(origin)}
                    onChange={() => toggleFilter('origin', origin)}
                    style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: 'var(--text-sm)' }}>{origin}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range — wired to state */}
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Price Range</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {PRICE_RANGES.map(range => (
                <label key={range.key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={filters.priceRange.includes(range.key)}
                    onChange={() => toggleFilter('priceRange', range.key)}
                    style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: 'var(--text-sm)' }}>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                color: 'var(--color-accent)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                textDecoration: 'underline',
                textAlign: 'left',
              }}
            >
              Clear all filters
            </button>
          )}
        </aside>

        {/* ── Product Grid ── */}
        <div style={{ flexGrow: 1, minWidth: 0 }}>
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                gap: '2rem',
              }}
            >
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <div style={{ padding: '4rem', textAlign: 'center', opacity: 0.7 }}>
              <p style={{ fontSize: 'var(--text-lg)', marginBottom: '1rem' }}>
                No products match your filters.
              </p>
              <button
                onClick={clearFilters}
                style={{
                  color: 'var(--color-accent)',
                  textDecoration: 'underline',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 'var(--text-base)',
                }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .catalog-layout { flex-direction: column !important; }
          .filter-sidebar { width: 100% !important; }
        }
      `}</style>
    </div>
  );
}
