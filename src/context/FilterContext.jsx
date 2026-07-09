import { createContext, useContext, useState, useMemo } from 'react';
import productsData from '../data/products.json';

const FilterContext = createContext();

// Stable price range labels and filter logic
const PRICE_RANGES = [
  { label: 'Under $20', key: 'under20', test: (p) => p.price < 20 },
  { label: '$20 – $30',  key: '20to30',  test: (p) => p.price >= 20 && p.price <= 30 },
  { label: 'Over $30',  key: 'over30',  test: (p) => p.price > 30 },
];

export { PRICE_RANGES };

export function FilterProvider({ children }) {
  const [products] = useState(productsData);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    roastLevel: [],
    origin: [],
    priceRange: [], // keys from PRICE_RANGES
  });
  const [sortBy, setSortBy] = useState('popular');

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      const current = prev[type];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  const clearFilters = () => {
    setFilters({ roastLevel: [], origin: [], priceRange: [] });
    setSearch('');
    setSortBy('popular');
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.flavorProfile.some(f => f.toLowerCase().includes(q))
      );
    }

    if (filters.roastLevel.length > 0) {
      result = result.filter(p => filters.roastLevel.includes(p.roastLevel));
    }

    if (filters.origin.length > 0) {
      result = result.filter(p => filters.origin.some(o => p.origin.includes(o)));
    }

    if (filters.priceRange.length > 0) {
      const activeRanges = PRICE_RANGES.filter(r => filters.priceRange.includes(r.key));
      result = result.filter(p => activeRanges.some(r => r.test(p)));
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // Treat descending id order as "newest" for mock data
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'popular':
      default:
        // Keep original JSON order (stable)
        break;
    }

    return result;
  }, [products, search, filters, sortBy]);

  return (
    <FilterContext.Provider value={{
      products,
      filteredProducts,
      search,
      setSearch,
      filters,
      toggleFilter,
      clearFilters,
      sortBy,
      setSortBy,
      PRICE_RANGES,
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) throw new Error('useFilter must be used within a FilterProvider');
  return context;
}
