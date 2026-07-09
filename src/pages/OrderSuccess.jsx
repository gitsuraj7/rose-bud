import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccess() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="neu-control"
        style={{ padding: '4rem', textAlign: 'center', maxWidth: '600px', borderRadius: 'var(--radius-xl)' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, delay: 0.2 }}
          style={{ display: 'inline-flex', marginBottom: '2rem', color: '#4BB543' }}
        >
          <CheckCircle size={80} />
        </motion.div>
        
        <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '1rem' }}>Order Confirmed!</h1>
        <p style={{ fontSize: 'var(--text-lg)', opacity: 0.8, marginBottom: '3rem', lineHeight: 1.6 }}>
          Thank you for your purchase. We've received your mock order and would normally begin roasting your coffee right away.
        </p>

        <Link to="/shop">
          <button className="glass-panel" style={{ 
            padding: '1rem 2.5rem', 
            fontSize: 'var(--text-lg)',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)'
          }}>
            Continue Shopping
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
