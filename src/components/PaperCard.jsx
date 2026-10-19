import { motion } from 'framer-motion';

// pin: 'clip' | 'pin' | 'tape' | null
export default function PaperCard({ children, rotate = 0, pin = 'clip', accent = 'coral', className = '' }) {
  return (
    <motion.div
      className={`paper-card paper-card--${accent} ${className}`}
      style={{ '--r': `${rotate}deg` }}
      whileHover={{ rotate: 0, y: -2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
    >
      {pin === 'clip' && <span className="paper-card__clip" aria-hidden>🖇</span>}
      {pin === 'pin' && <span className="paper-card__pin" aria-hidden>📌</span>}
      {pin === 'tape' && <span className="paper-card__tape" aria-hidden />}
      {children}
    </motion.div>
  );
}
