import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p style={{ fontSize: '6rem', fontFamily: 'var(--font-heading)', fontWeight: 700, opacity: 0.15, lineHeight: 1, marginBottom: '1rem' }}>404</p>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>Page Not Found</h1>
        <p style={{ opacity: 0.7, marginBottom: '2rem' }}>The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" className="neu-control" style={{ display: 'inline-block', padding: '0.75rem 2rem', fontWeight: 600, textDecoration: 'none' }}>
          Back to Home
        </a>
      </motion.div>
    </div>
  );
}
